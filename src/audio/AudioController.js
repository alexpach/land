export class AudioController {
    constructor() {
        this.audioContext = null;
        this.playbackEvents = null;
        this.previousSessionType = null;
        this.isPlaying = false;
        this.midiData = null;
        this.loadId = 0;
        this.currentNoteIndex = 0;
        this.baseTempo = 230; // Default BPM
        this.currentTempo = 230;
        this.ticksPerQuarter = 128; // Default, will be read from MIDI
        this.lookahead = 25.0; // ms
        this.scheduleAheadTime = 0.1; // sec
        this.timerID = null;
        this.notes = []; // Stores { note, velocity, startTicks, durationTicks }
        this.totalTicks = 0;
        this.masterGain = null;
        this.isMuted = false;
        this.songStartTime = 0;
        this.onEnded = null; // Callback for when song ends
    }

    async init() {
        // Ask Safari to route an explicitly selected soundtrack as media.
        const session = window.navigator?.audioSession;
        if (session && session.type !== 'playback') {
            try {
                const previous = session.type;
                session.type = 'playback';
                this.previousSessionType = previous;
            } catch { /* Web Audio also works without the optional session API. */ }
        }
        if (!this.audioContext || this.audioContext.state === 'closed') {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        const ctx = this.audioContext;
        if (!this.playbackEvents) {
            this.playbackEvents = new AbortController();
            const { signal } = this.playbackEvents;
            const recover = () => {
                if (!document.hidden && !this.isMuted && ['suspended', 'interrupted'].includes(ctx.state)) {
                    // Safari may require the next user tap after returning to the page.
                    ctx.resume().catch(() => {});
                }
            };
            document.addEventListener('visibilitychange', recover, { signal });
            window.addEventListener('pageshow', recover, { signal });
            window.addEventListener('pointerup', recover, { signal, capture: true });
        }
        // Start a silent frame inside the tap, before any MIDI download or board setup.
        const source = ctx.createBufferSource();
        source.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
        source.connect(ctx.destination);
        source.start();
        if (ctx.state !== 'running') await ctx.resume();
    }

    async startTrack(url) {
        const loading = this.load(url);
        const id = this.loadId;
        try {
            const [, loaded] = await Promise.all([this.init(), loading]);
            if (id !== this.loadId) return false;
            if (!loaded) {
                this.stop();
                return false;
            }
            this.play();
            return true;
        } catch (error) {
            if (id !== this.loadId) return false;
            this.stop();
            throw error;
        }
    }

    async load(url) {
        this.stop();
        this.midiData = null;
        this.notes = [];
        this.totalTicks = 0;
        if (!url) return false;
        const id = this.loadId;

        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`Fetch failed: ${response.status}`);
            const arrayBuffer = await response.arrayBuffer();
            if (id !== this.loadId) return false;
            this.midiData = new Uint8Array(arrayBuffer);
            this.parseMidi();
            if (!this.totalTicks) throw new Error('No playable notes');
            return true;
        } catch (e) {
            if (id !== this.loadId) return false;
            this.midiData = null;
            this.notes = [];
            this.totalTicks = 0;
            console.error('Could not load music', url, e);
            return false;
        }
    }

    parseMidi() {
        let p = 0;

        // Header Chunk
        const headerChunkType = this.readString(p, 4); p += 4;
        const headerLength = this.readInt32(p); p += 4;
        const format = this.readInt16(p); p += 2;
        const numTracks = this.readInt16(p); p += 2;
        this.ticksPerQuarter = this.readInt16(p); p += 2;
        if (headerChunkType !== 'MThd' || headerLength !== 6 || format > 1 ||
            !this.ticksPerQuarter || this.ticksPerQuarter >= 0x8000) {
            throw new Error('Unsupported MIDI header');
        }

        let bestTrackNotes = [];
        let maxNoteCount = -1;

        // Iterate through all tracks
        for (let i = 0; i < numTracks; i++) {
            // Find next track chunk
            while (p < this.midiData.length) {
                const chunkType = this.readString(p, 4); p += 4;
                const chunkLength = this.readInt32(p); p += 4;
                if (chunkLength < 0 || p + chunkLength > this.midiData.length) {
                    throw new Error('Invalid MIDI chunk length');
                }

                if (chunkType === 'MTrk') {
                    const trackNotes = this.parseTrack(p, chunkLength);

                    if (trackNotes.length > maxNoteCount) {
                        maxNoteCount = trackNotes.length;
                        bestTrackNotes = trackNotes;
                    }
                    p += chunkLength;
                    break; // Move to next track iteration
                } else {
                    p += chunkLength; // Skip unknown chunks
                }
            }
        }

        this.notes = bestTrackNotes;
        this.processNotes();
    }

    parseTrack(start, length) {
        let p = start;
        const end = start + length;
        let currentTicks = 0;
        let lastStatus = null;
        const trackNotes = [];

        while (p < end) {
            const { value: deltaTime, bytesRead } = this.readVarInt(p);
            p += bytesRead;
            currentTicks += deltaTime;

            let status = this.midiData[p];
            let isRunningStatus = false;

            if (status & 0x80) {
                // New Status Byte
                p++;
                // Only update running status for Voice Channel Messages (0x80 - 0xEF)
                // System Messages (0xF0 - 0xFF) do NOT affect running status in SMF usually, 
                // or at least they shouldn't be used as running status.
                if (status < 0xF0) {
                    lastStatus = status;
                }
            } else {
                // Running Status
                status = lastStatus;
                isRunningStatus = true;
            }

            if (!status) {
                // Should not happen if file is valid
                console.warn("Missing status byte and no running status");
                p++;
                continue;
            }

            const type = status & 0xF0;

            if (type === 0x90) { // Note On
                const note = this.midiData[p++];
                const velocity = this.midiData[p++];
                if (velocity > 0) {
                    trackNotes.push({
                        note: note,
                        velocity,
                        startTicks: currentTicks,
                        durationTicks: 0
                    });
                } else {
                    this.closeTrackNote(trackNotes, note, currentTicks);
                }
            } else if (type === 0x80) { // Note Off
                const note = this.midiData[p++];
                const velocity = this.midiData[p++];
                this.closeTrackNote(trackNotes, note, currentTicks);
            } else if (type === 0xF0) { // System Messages (Sysex, Meta)
                if (status === 0xFF) { // Meta Event
                    const metaType = this.midiData[p++];
                    const { value: len, bytesRead: lenBytes } = this.readVarInt(p);
                    p += lenBytes;
                    p += len; // Skip Meta Event Data
                } else if (status === 0xF0 || status === 0xF7) { // Sysex
                    const { value: len, bytesRead: lenBytes } = this.readVarInt(p);
                    p += lenBytes;
                    p += len; // Skip Sysex Data
                } else {
                    // Other System Common/Realtime (shouldn't be in SMF tracks usually, but skip if found)
                    // 0xF1, 0xF3: 1 byte data
                    // 0xF2: 2 bytes data
                    // 0xF6, 0xF8-0xFE: 0 bytes data
                    if (status === 0xF1 || status === 0xF3) p += 1;
                    else if (status === 0xF2) p += 2;
                }
            } else {
                // Control Change, Program Change, etc.
                if (type === 0xC0 || type === 0xD0) p += 1;
                else if (type === 0xB0 || type === 0xE0 || type === 0xA0) p += 2;
            }
        }
        return trackNotes;
    }

    closeTrackNote(trackNotes, note, endTicks) {
        for (let i = trackNotes.length - 1; i >= 0; i--) {
            if (trackNotes[i].note === note && trackNotes[i].durationTicks === 0) {
                trackNotes[i].durationTicks = endTicks - trackNotes[i].startTicks;
                break;
            }
        }
    }

    processNotes() {
        if (this.notes.length === 0) {
            this.totalTicks = 0;
            return;
        }

        // Normalize quiet MIDI exports without flattening the dynamics of each part.
        let minTick = this.notes[0].startTicks;
        this.maxVelocity = 1;
        this.notes.forEach(n => {
            if (n.startTicks < minTick) minTick = n.startTicks;
            this.maxVelocity = Math.max(this.maxVelocity, n.velocity);
        });

        // 2. Trim Silence
        this.notes.forEach(n => {
            n.startTicks -= minTick;
        });

        // 3. Calculate Total Ticks (Length)
        this.totalTicks = 0;
        this.notes.forEach(n => {
            const end = n.startTicks + n.durationTicks;
            if (end > this.totalTicks) this.totalTicks = end;
        });

        // Add a small buffer at the end (e.g., a quarter note) to let the last note ring out slightly?
        // Or just keep it tight. User complained about gap, so tight is better.
    }



    readString(offset, length) {
        let str = '';
        for (let i = 0; i < length; i++) {
            str += String.fromCharCode(this.midiData[offset + i]);
        }
        return str;
    }

    readInt32(offset) {
        return (this.midiData[offset] << 24) | (this.midiData[offset + 1] << 16) | (this.midiData[offset + 2] << 8) | this.midiData[offset + 3];
    }

    readInt16(offset) {
        return (this.midiData[offset] << 8) | this.midiData[offset + 1];
    }

    readVarInt(offset) {
        let value = 0;
        let bytesRead = 0;
        let byte;
        do {
            byte = this.midiData[offset + bytesRead];
            value = (value << 7) | (byte & 0x7F);
            bytesRead++;
        } while (byte & 0x80);
        return { value, bytesRead };
    }

    play(tempo = this.baseTempo) {
        if (this.isPlaying || !this.audioContext || !this.totalTicks) return;
        this.masterGain = this.audioContext.createGain();
        this.masterGain.gain.value = this.isMuted ? 0 : 1;
        this.masterGain.connect(this.audioContext.destination);
        this.isPlaying = true;
        this.currentNoteIndex = 0;
        this.currentTempo = tempo;
        this.songStartTime = undefined;
        this.scheduler();
    }

    stop() {
        this.loadId++;
        this.playbackEvents?.abort();
        this.playbackEvents = null;
        if (this.previousSessionType !== null) {
            const session = window.navigator.audioSession;
            try {
                if (session?.type === 'playback') session.type = this.previousSessionType;
            } catch { /* The browser owns session routing. */ }
            this.previousSessionType = null;
        }
        this.isPlaying = false;
        if (this.timerID) {
            clearTimeout(this.timerID);
            this.timerID = null;
        }
        if (this.masterGain) {
            // Scheduled tones from this song must stay silent after the next play.
            this.masterGain.disconnect();
            this.masterGain = null;
        }
    }

    scheduler() {
        if (this.songStartTime === undefined) {
            this.songStartTime = this.audioContext.currentTime + 0.1;
        }

        const secondsPerTick = 60 / this.currentTempo / this.ticksPerQuarter;

        while (this.currentNoteIndex < this.notes.length) {
            const note = this.notes[this.currentNoteIndex];
            const noteTime = this.songStartTime + (note.startTicks * secondsPerTick);

            if (noteTime < this.audioContext.currentTime + this.scheduleAheadTime) {
                this.playTone(note.note, noteTime, note.durationTicks * secondsPerTick, note.velocity);
                this.currentNoteIndex++;
            } else {
                break;
            }
        }

        // Loop Logic
        if (this.currentNoteIndex >= this.notes.length && this.notes.length > 0) {
            const loopDuration = this.totalTicks * secondsPerTick;
            const loopEndTime = this.songStartTime + loopDuration;

            if (this.onEnded) {
                // Scheduling the final note can precede its release by several seconds.
                if (this.audioContext.currentTime >= loopEndTime) {
                    this.stop();
                    this.onEnded();
                    return;
                }
            } else if (loopEndTime < this.audioContext.currentTime + this.scheduleAheadTime) {
                // Update Start Time for next loop
                this.songStartTime = loopEndTime;
                this.currentNoteIndex = 0;

                // Randomly change tempo (+/- 20 BPM)
                const change = Math.random() < 0.5 ? -20 : 20;
                this.currentTempo += change;

                this.currentTempo = Math.max(this.baseTempo - 40, Math.min(this.baseTempo + 40, this.currentTempo));
            }
        }

        if (this.isPlaying) {
            this.timerID = setTimeout(() => this.scheduler(), this.lookahead);
        }
    }

    playTone(midiNote, time, duration, velocity) {
        if (duration <= 0) return;
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();

        osc.type = 'square';
        osc.frequency.value = 440 * Math.pow(2, (midiNote - 69) / 12);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(time);
        osc.stop(time + duration);

        // A short attack and release soften clicks. Keep the bass behind the lead.
        const peak = 0.09 * velocity / this.maxVelocity;
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(peak, time + Math.min(0.004, duration / 4));
        gain.gain.exponentialRampToValueAtTime(peak * 0.1, time + duration * 0.95);
        gain.gain.linearRampToValueAtTime(0, time + duration);
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (!this.isMuted && this.isPlaying && this.audioContext.state !== 'running') {
            this.audioContext.resume().catch(() => {});
        }
        if (this.masterGain) {
            this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 1, this.audioContext.currentTime);
        }
        return this.isMuted;
    }
}
