import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AudioController } from './AudioController.js';
import { MUSIC_TRACKS } from './tracks.js';

afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
});

function midi(file) {
    return readFileSync(new URL('../../music/' + file, import.meta.url));
}

describe('Land soundtrack', () => {
    it.each(MUSIC_TRACKS)('plays $title through its last release', ({ file }) => {
        vi.useFakeTimers();
        vi.setSystemTime(0);
        const audio = new AudioController();
        audio.midiData = midi(file);
        audio.parseMidi();
        expect(audio.totalTicks).toBeGreaterThan(0);
        expect(audio.notes[0].startTicks).toBe(0);
        expect(audio.notes.every(n => n.durationTicks > 0 && n.velocity > 0)).toBe(true);

        // Advance the scheduler against a simulated Web Audio clock.
        audio.audioContext = {
            get currentTime() { return Date.now() / 1000; },
            createGain: () => ({ gain: {}, connect() {}, disconnect() {} }),
        };
        const tone = vi.spyOn(audio, 'playTone').mockImplementation(() => {});
        audio.onEnded = vi.fn();
        audio.play();
        const duration = audio.totalTicks / audio.ticksPerQuarter * 60 / audio.currentTempo;
        const end = audio.songStartTime + duration;
        vi.advanceTimersByTime(Math.floor(end * 1000) - 1);
        expect(tone).toHaveBeenCalledTimes(audio.notes.length);
        expect(Math.max(...tone.mock.calls.map(([, t, d]) => t + d))).toBeCloseTo(end);
        expect(audio.onEnded).not.toHaveBeenCalled();
        vi.advanceTimersByTime(audio.lookahead + 1);
        expect(audio.onEnded).toHaveBeenCalledOnce();
        expect(audio.isPlaying).toBe(false);
    });

    it('ignores a late response after switching tracks or stopping', async () => {
        const audio = new AudioController();
        const [first, second] = MUSIC_TRACKS;
        let resolve;
        vi.stubGlobal('fetch', vi.fn(file => file === first.file
            ? new Promise(done => { resolve = done; })
            : Promise.resolve(new Response(midi(file)))));
        const pending = audio.load(first.file);
        expect(await audio.load(second.file)).toBe(true);
        const notes = audio.notes;
        resolve(new Response(midi(first.file)));
        expect(await pending).toBe(false);
        expect(audio.notes).toBe(notes);

        const cancelled = audio.load(first.file);
        audio.stop();
        resolve(new Response(midi(first.file)));
        expect(await cancelled).toBe(false);
        expect(audio.notes).toHaveLength(0);
    });
});
