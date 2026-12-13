import manifest from '../../package.json' with { type: 'json' };

export const GAME_VERSION = manifest.version;
export const RULESET = 'coastal-torpedoes-v1';

export class GameLogger {
    constructor() {
        this.events = [];
        this.turnNumber = 1;
        this.gameId = null;
        this.startedAt = null;
        this.config = {};
        this.players = [];
        this.status = 'idle';
        this.summary = null;
        this._persistChain = Promise.resolve();
    }

    reset(config = {}, players = []) {
        const stamp = new Date().toISOString().replace(/[:.]/g, '-');
        const rand = Math.random().toString(36).slice(2, 8);
        this.gameId = `game_${stamp}_${rand}`;
        this.startedAt = new Date().toISOString();
        this.events = [];
        this.turnNumber = 1;
        this.config = { ...config, version: GAME_VERSION, ruleset: RULESET };
        this.players = players.map(p => ({
            id: p.id,
            name: p.name,
            type: p.type,
            difficulty: p.difficulty || null,
            color: p.color && typeof p.color.getHexString === 'function'
                ? `#${p.color.getHexString()}`
                : String(p.color || '')
        }));
        this.status = 'active';
        this.summary = null;
        this._persist({
            gameId: this.gameId,
            startedAt: this.startedAt,
            status: this.status,
            config: this.config,
            players: this.players,
            events: []
        });
    }

    log(player, action, targetIndex = null, details = {}) {
        if (!this.gameId) {
            this.reset();
        }

        const event = {
            id: this.events.length + 1,
            turn: this.turnNumber,
            timestamp: new Date(),
            playerIndex: player ? player.id : null,
            playerName: player ? player.name : 'System',
            action: action,
            targetIndex: targetIndex,
            details: details
        };

        // Newest-first for debug UI
        this.events.unshift(event);
        console.log(`[LOG] Turn ${this.turnNumber}: ${event.playerName} - ${action}`, details);

        const payload = {
            gameId: this.gameId,
            status: action === 'GAME_OVER' ? 'completed' : this.status,
            event: {
                ...event,
                timestamp: event.timestamp.toISOString()
            }
        };

        if (action === 'GAME_OVER') {
            this.status = 'completed';
            this.summary = this._buildSummary(details);
            payload.summary = this.summary;
        }

        this._persist(payload);
    }

    incrementTurn() {
        this.turnNumber++;
    }

    getHistory() {
        return this.events;
    }

    flush() {
        return this._persistChain;
    }

    _buildSummary(gameOverDetails = {}) {
        const chronological = [...this.events].reverse();
        const statsByPlayer = {};
        this.players.forEach(p => {
            statsByPlayer[p.id] = {
                name: p.name,
                type: p.type,
                difficulty: p.difficulty,
                places: 0,
                takeovers: 0,
                undos: 0,
                captures: 0,
                bombs: 0,
                nukes: 0,
                torpedoes: 0,
                submarinesCaught: 0,
                bonusMoves: 0,
                penaltyMoves: 0,
                passes: 0,
                noMoves: 0,
                turns: 0
            };
        });

        for (const ev of chronological) {
            const st = ev.playerIndex !== null ? statsByPlayer[ev.playerIndex] : null;
            if (!st) continue;
            if (ev.action === 'PLACE') st.places++;
            else if (ev.action === 'TAKEOVER') st.takeovers++;
            else if (ev.action === 'UNDO') st.undos++;
            else if (ev.action === 'CAPTURE_LAND') st.captures++;
            else if (ev.action === 'BOMB_TRIGGERED') st.bombs++;
            else if (ev.action === 'NUKE_STRIKE') st.nukes++;
            else if (ev.action === 'SUBMARINE_CAPTURED') st.submarinesCaught++;
            else if (ev.action === 'TORPEDO_STRIKE') st.torpedoes++;
            else if (ev.action === 'PASS') st.passes++;
            else if (ev.action === 'NO_MOVES') st.noMoves++;
            else if (ev.action === 'TURN_START') st.turns++;
            else if (ev.action === 'MYSTERY_BOX' && ev.details && ev.details.result === 'BONUS') {
                const match = String(ev.details.message || '').match(/\+(\d+)/);
                if (match) st.bonusMoves += parseInt(match[1], 10);
            } else if (ev.action === 'MYSTERY_BOX' && ev.details && ev.details.result === 'PENALTY') {
                const match = String(ev.details.message || '').match(/-(\d+)/);
                if (match) st.penaltyMoves += parseInt(match[1], 10);
            }
        }

        return {
            winner: gameOverDetails.winner ?? -1,
            reason: gameOverDetails.reason,
            ties: gameOverDetails.ties || [],
            scores: gameOverDetails.scores || [],
            winThreshold: gameOverDetails.winThreshold,
            fallout: gameOverDetails.fallout ?? [],
            totalTurns: this.turnNumber,
            totalEvents: this.events.length,
            statsByPlayer
        };
    }

    _persist(payload) {
        if (typeof fetch !== 'function') return;
        const isDev = typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.DEV;
        if (!isDev) return;

        const baseUrl = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
        const endpoint = `${baseUrl}api/game-logs`;

        this._persistChain = this._persistChain
            .then(() => fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            }))
            .catch(() => {
                // Ignore persistence errors (e.g. dev server offline)
            });
    }
}
