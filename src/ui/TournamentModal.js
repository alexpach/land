/**
 * In-Game Seeded Round-Robin AI Tournament Setup & Results Modal.
 * Matches The Game of Land's retro pixel-art aesthetic and runs simulations
 * off the main thread in a Web Worker (with async fallback) so the UI never blocks.
 */

import {
    BAKEOFF_ENTRANTS,
    DEFAULT_BOT_BUDGET_MS,
    getInstalledModelStrategies,
    getSelectableAIStrategies,
    getStrategyDisplayName
} from '../game/StrategyRegistry.js';
import {
    buildRoundRobinSchedule,
    runTournamentAsync
} from '../game/TournamentEngine.js';

import { escapeHtml } from './escapeHtml.js';

function formatEndReason(reason, isTurnCapped) {
    if (isTurnCapped || reason === 'turn_cap') {
        return '<span class="tourn-badge-cap">TURN CAP</span>';
    }
    const labels = {
        majority: 'Majority',
        board_full: 'Board Full',
        no_moves: 'No Moves',
        all_faces: 'All Tiles'
    };
    return escapeHtml(labels[reason] || reason || 'Done');
}

export class TournamentModal {
    constructor() {
        this.overlay = null;
        this.worker = null;
        this.abortController = null;
        this.isRunning = false;
        this.lastResult = null;
        this.selectedIds = new Set();
        this._ensureStyles();
    }

    _ensureStyles() {
        if (document.getElementById('tournament-modal-styles')) return;
        const style = document.createElement('style');
        style.id = 'tournament-modal-styles';
        style.textContent = `
            #tournament-overlay {
                position: fixed;
                inset: 0;
                background: rgba(0, 0, 0, 0.88);
                z-index: 4500;
                display: none;
                align-items: center;
                justify-content: center;
                padding: 16px;
                box-sizing: border-box;
                pointer-events: auto;
            }
            .tourn-panel {
                background: #141821;
                border: 2px solid #ffffff;
                box-shadow: 6px 6px 0px #000000;
                color: #ffffff;
                width: min(960px, 96vw);
                max-height: 92vh;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                font-family: monospace;
            }
            .tourn-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 14px 18px;
                border-bottom: 2px solid #333c4d;
                background: #0d1017;
            }
            .tourn-title {
                font-family: 'Press Start 2P', cursive;
                font-size: 14px;
                color: #ffcc00;
                text-shadow: 2px 2px 0 #000;
                margin: 0;
            }
            .tourn-body {
                padding: 16px 18px;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
                gap: 16px;
            }
            .tourn-section {
                background: #1c2230;
                border: 1px solid #3c465c;
                padding: 12px 14px;
            }
            .tourn-section-title {
                font-family: 'Press Start 2P', cursive;
                font-size: 10px;
                color: #ffcc00;
                margin: 0 0 10px 0;
                text-transform: uppercase;
            }
            .tourn-entrants-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
                gap: 8px;
            }
            .tourn-entrant-item {
                display: flex;
                align-items: center;
                gap: 8px;
                background: #10141d;
                border: 1px solid #48546e;
                padding: 8px 10px;
                cursor: pointer;
                font-size: 12px;
                user-select: none;
            }
            .tourn-entrant-item:hover {
                border-color: #ffffff;
            }
            .tourn-entrant-item input {
                accent-color: #ffcc00;
                width: 15px;
                height: 15px;
                margin: 0;
            }
            .tourn-kind-tag {
                margin-left: auto;
                font-size: 10px;
                padding: 2px 5px;
                border-radius: 3px;
                background: #28334a;
                color: #9bb4e0;
            }
            .tourn-kind-tag.model {
                background: #2a3d24;
                color: #88ff88;
            }
            .tourn-controls-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                gap: 10px;
                margin-top: 12px;
            }
            .tourn-field label {
                display: block;
                font-family: 'Press Start 2P', cursive;
                font-size: 8px;
                color: #b7c4dc;
                margin-bottom: 6px;
                text-align: left;
            }
            .tourn-field select,
            .tourn-field input {
                width: 100%;
                height: 36px;
                background: #0d1017;
                color: #ffffff;
                border: 2px solid #ffffff;
                padding: 4px 8px;
                font-family: monospace;
                font-size: 13px;
                box-sizing: border-box;
                border-radius: 0;
            }
            .tourn-meta-row {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                margin-top: 12px;
                font-size: 12px;
                color: #b7c4dc;
            }
            .tourn-actions {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
            }
            .tourn-btn {
                font-family: 'Press Start 2P', cursive;
                font-size: 10px;
                padding: 10px 14px;
                border: 2px solid #ffffff;
                background: #333c4d;
                color: #ffffff;
                cursor: pointer;
                box-shadow: 3px 3px 0 #000;
                text-transform: uppercase;
            }
            .tourn-btn:hover:not(:disabled) {
                background: #47556e;
            }
            .tourn-btn:disabled {
                opacity: 0.45;
                cursor: not-allowed;
            }
            .tourn-btn.primary {
                background: #d6222a;
            }
            .tourn-btn.primary:hover:not(:disabled) {
                background: #ff3b44;
            }
            .tourn-btn.danger {
                background: #8a2c00;
            }
            .tourn-progress-bar-wrap {
                width: 100%;
                height: 14px;
                background: #0b0e14;
                border: 1px solid #596784;
                margin-top: 8px;
                overflow: hidden;
            }
            .tourn-progress-bar-fill {
                height: 100%;
                width: 0%;
                background: #ffcc00;
                transition: width 0.12s linear;
            }
            .tourn-table-wrap {
                overflow-x: auto;
                max-height: 290px;
                overflow-y: auto;
            }
            .tourn-table {
                width: 100%;
                border-collapse: collapse;
                font-size: 12px;
            }
            .tourn-table th,
            .tourn-table td {
                padding: 6px 8px;
                border-bottom: 1px solid #2e374a;
                text-align: left;
                white-space: nowrap;
            }
            .tourn-table th {
                position: sticky;
                top: 0;
                background: #10141d;
                color: #ffcc00;
                font-size: 11px;
            }
            .tourn-table tr.is-turn-cap {
                background: rgba(255, 136, 0, 0.12);
            }
            .tourn-badge-cap {
                display: inline-block;
                padding: 2px 5px;
                background: #ff8800;
                color: #000000;
                font-weight: bold;
                font-size: 10px;
                border-radius: 2px;
            }
            .tourn-badge-illegal {
                display: inline-block;
                padding: 1px 4px;
                background: #ff3333;
                color: #ffffff;
                font-weight: bold;
                font-size: 10px;
                margin-left: 4px;
            }
            .tourn-elo-err {
                color: #8f9bb3;
                font-size: 10px;
                margin-left: 3px;
            }
            .tourn-elo-note {
                color: #8f9bb3;
                font-size: 11px;
                margin-top: 8px;
            }
            .tourn-empty {
                color: #8f9bb3;
                font-size: 12px;
                padding: 8px 0;
            }
        `;
        document.head.appendChild(style);
    }

    _initDefaultSelections() {
        const selectable = getSelectableAIStrategies();
        this.selectedIds.clear();
        for (const s of selectable) {
            if (s.kind === 'model' || s.id === 'hard') {
                this.selectedIds.add(s.id);
            }
        }
        // If only Hard is installed right now, also pre-check Medium so user can run a quick 2-entrant test immediately
        if (this.selectedIds.size < 2) {
            this.selectedIds.add('medium');
        }
    }

    _ensureOverlay() {
        if (this.overlay) return;

        this.overlay = document.createElement('div');
        this.overlay.id = 'tournament-overlay';
        this.overlay.innerHTML = `
            <div class="tourn-panel" role="dialog" aria-label="AI Tournament">
                <div class="tourn-header">
                    <h2 class="tourn-title">AI Round-Robin Tournament</h2>
                    <button id="tourn-close-btn" class="tourn-btn">Close</button>
                </div>
                <div class="tourn-body">
                    <div class="tourn-section">
                        <div class="tourn-section-title">Entrants &amp; Settings</div>
                        <div id="tourn-entrants" class="tourn-entrants-grid"></div>
                        <div id="tourn-roster-note" style="margin-top:8px; font-size:11px; color:#8f9bb3;"></div>
                        <div class="tourn-controls-grid">
                            <div class="tourn-field">
                                <label for="tourn-map-size">Map Size</label>
                                <select id="tourn-map-size">
                                    <option value="Small" selected>Small (42)</option>
                                    <option value="Medium">Medium (92)</option>
                                    <option value="Large">Large (162)</option>
                                    <option value="Extra-Large">Extra-Large (252)</option>
                                    <option value="XXL">XXL (362)</option>
                                </select>
                            </div>
                            <div class="tourn-field">
                                <label for="tourn-moves">Moves / Turn</label>
                                <input id="tourn-moves" type="number" min="1" max="9" value="3">
                            </div>
                            <div class="tourn-field">
                                <label for="tourn-seed">Base Seed</label>
                                <input id="tourn-seed" type="text" value="2026">
                            </div>
                            <div class="tourn-field">
                                <label for="tourn-seed-pairs">Seed Pairs / Matchup</label>
                                <input id="tourn-seed-pairs" type="number" min="1" max="20" value="2">
                            </div>
                        </div>
                        <div class="tourn-meta-row">
                            <div id="tourn-schedule-info"></div>
                            <div class="tourn-actions">
                                <button id="tourn-run-btn" class="tourn-btn primary">Run Tournament</button>
                                <button id="tourn-stop-btn" class="tourn-btn danger" disabled>Stop</button>
                                <button id="tourn-export-btn" class="tourn-btn" disabled>Export JSON</button>
                            </div>
                        </div>
                        <div id="tourn-status-text" style="margin-top:10px; font-size:12px; color:#d7e2f5;">Ready.</div>
                        <div class="tourn-progress-bar-wrap">
                            <div id="tourn-progress-fill" class="tourn-progress-bar-fill"></div>
                        </div>
                    </div>

                    <div class="tourn-section">
                        <div class="tourn-section-title">Your tournament rankings</div>
                        <p style="margin:0 0 10px; font-size:13px">
                            <a href="results/" target="_blank" rel="noopener" style="color:#8fe6ff">View published bot standings ↗</a>
                        </p>
                        <div id="tourn-rankings" class="tourn-table-wrap">
                            <div class="tourn-empty">Run a tournament to see standings.</div>
                        </div>
                    </div>

                    <div class="tourn-section">
                        <div class="tourn-section-title">Match Outcomes</div>
                        <div id="tourn-matches" class="tourn-table-wrap">
                            <div class="tourn-empty">No matches completed yet.</div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(this.overlay);

        this.overlay.querySelector('#tourn-close-btn').addEventListener('click', () => this.close());
        this.overlay.querySelector('#tourn-run-btn').addEventListener('click', () => this.startRun());
        this.overlay.querySelector('#tourn-stop-btn').addEventListener('click', () => this.stopRun());
        this.overlay.querySelector('#tourn-export-btn').addEventListener('click', () => this.exportJson());

        for (const id of ['tourn-map-size', 'tourn-moves', 'tourn-seed', 'tourn-seed-pairs']) {
            this.overlay.querySelector(`#${id}`).addEventListener('input', () => this._updateSchedulePreview());
        }
    }

    _renderEntrants() {
        const container = this.overlay.querySelector('#tourn-entrants');
        const note = this.overlay.querySelector('#tourn-roster-note');
        const selectable = getSelectableAIStrategies();
        const installedModels = getInstalledModelStrategies();

        // Keep selection valid against currently installed strategies
        const validSet = new Set(selectable.map(s => s.id));
        for (const id of [...this.selectedIds]) {
            if (!validSet.has(id)) this.selectedIds.delete(id);
        }
        if (this.selectedIds.size === 0) {
            this._initDefaultSelections();
        }

        container.innerHTML = '';
        for (const strat of selectable) {
            const label = document.createElement('label');
            label.className = 'tourn-entrant-item';

            const cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.value = strat.id;
            cb.checked = this.selectedIds.has(strat.id);
            cb.disabled = this.isRunning;
            cb.addEventListener('change', () => {
                if (cb.checked) this.selectedIds.add(strat.id);
                else this.selectedIds.delete(strat.id);
                this._updateSchedulePreview();
            });

            const nameSpan = document.createElement('span');
            nameSpan.textContent = strat.name;

            const tag = document.createElement('span');
            tag.className = `tourn-kind-tag ${strat.kind === 'model' ? 'model' : ''}`;
            tag.textContent = strat.kind === 'model' ? 'MODEL' : 'BUILT-IN';

            label.appendChild(cb);
            label.appendChild(nameSpan);
            label.appendChild(tag);
            container.appendChild(label);
        }

        note.textContent = `Installed model bots: ${installedModels.length} / ${BAKEOFF_ENTRANTS.length}. Unfinished bots stay hidden until installed.`;
        this._updateSchedulePreview();
    }

    _readConfig() {
        const entrants = getSelectableAIStrategies()
            .filter(s => this.selectedIds.has(s.id))
            .map(s => s.id);
        const mapSize = this.overlay.querySelector('#tourn-map-size').value || 'Small';
        const movesPerTurn = Math.max(1, Math.min(9, parseInt(this.overlay.querySelector('#tourn-moves').value, 10) || 3));
        const baseSeed = this.overlay.querySelector('#tourn-seed').value.trim() || '2026';
        const seedPairsPerMatchup = Math.max(1, Math.min(20, parseInt(this.overlay.querySelector('#tourn-seed-pairs').value, 10) || 2));
        return { entrants, mapSize, movesPerTurn, baseSeed, seedPairsPerMatchup, budgetMs: DEFAULT_BOT_BUDGET_MS };
    }

    _updateSchedulePreview() {
        const cfg = this._readConfig();
        const info = this.overlay.querySelector('#tourn-schedule-info');
        const runBtn = this.overlay.querySelector('#tourn-run-btn');
        const n = cfg.entrants.length;
        const pairs = (n * (n - 1)) / 2;
        const totalGames = pairs * 2 * cfg.seedPairsPerMatchup;

        if (n < 2) {
            info.textContent = 'Select at least 2 entrants to run a round robin.';
            runBtn.disabled = true;
        } else {
            info.textContent = `${n} entrants | ${pairs} matchup${pairs === 1 ? '' : 's'} | ${totalGames} games (${cfg.seedPairsPerMatchup} seed pair${cfg.seedPairsPerMatchup === 1 ? '' : 's'}, seat-swapped)`;
            runBtn.disabled = this.isRunning;
        }
    }

    _setRunningUI(running) {
        this.isRunning = running;
        this.overlay.querySelector('#tourn-run-btn').disabled = running || this.selectedIds.size < 2;
        this.overlay.querySelector('#tourn-stop-btn').disabled = !running;
        this.overlay.querySelector('#tourn-export-btn').disabled = running || !this.lastResult;
        for (const el of this.overlay.querySelectorAll('#tourn-entrants input, #tourn-map-size, #tourn-moves, #tourn-seed, #tourn-seed-pairs')) {
            el.disabled = running;
        }
    }

    _renderSummary(summary) {
        const rankingsEl = this.overlay.querySelector('#tourn-rankings');
        const matchesEl = this.overlay.querySelector('#tourn-matches');

        if (!summary || !summary.standings || summary.standings.length === 0) {
            rankingsEl.innerHTML = '<div class="tourn-empty">Run a tournament to see standings.</div>';
            matchesEl.innerHTML = '<div class="tourn-empty">No matches completed yet.</div>';
            return;
        }

        const standingRows = summary.standings.map((row, idx) => {
            const winPct = (row.winRate * 100).toFixed(1);
            const eloCell = typeof row.elo === 'number'
                ? `${Math.round(row.elo)}${typeof row.eloError === 'number' ? `<span class="tourn-elo-err">&plusmn;${Math.round(row.eloError)}</span>` : ''}`
                : '&mdash;';
            const capCell = row.turnCappedGames > 0
                ? `<span class="tourn-badge-cap">${row.turnCappedGames}</span>`
                : '0';
            const illegalTag = row.illegalMoves > 0
                ? `<span class="tourn-badge-illegal" title="Illegal moves returned">ERR:${row.illegalMoves}</span>`
                : '';
            return `
                <tr>
                    <td>${idx + 1}</td>
                    <td><strong>${escapeHtml(row.name)}</strong>${illegalTag}</td>
                    <td>${eloCell}</td>
                    <td>${row.wins}-${row.draws}-${row.losses}</td>
                    <td>${row.points.toFixed(1)}</td>
                    <td>${winPct}%</td>
                    <td>${row.meanTerritory.toFixed(2)}</td>
                    <td>${row.meanMoveMs.toFixed(2)} ms</td>
                    <td>${capCell}</td>
                </tr>
            `;
        }).join('');

        const eloMeta = summary.elo;
        let eloNote = '';
        if (eloMeta && summary.totals?.completedGames > 0) {
            const anchorLabel = eloMeta.anchorId
                ? `${getStrategyDisplayName(eloMeta.anchorId)} = ${eloMeta.anchorRating}`
                : `Field mean = ${eloMeta.anchorRating}`;
            const adv = eloMeta.firstPlayerAdvantage ?? 0;
            const advSign = adv >= 0 ? '+' : '';
            eloNote = `<div class="tourn-elo-note">Chess-scale Elo (${escapeHtml(anchorLabel)}; +100 &approx; 64%, +200 &approx; 76%, +400 &approx; 91% expected score; first-seat edge ${advSign}${adv.toFixed(1)} Elo; &plusmn; = 95% CI).</div>`;
        }

        rankingsEl.innerHTML = `
            <table class="tourn-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Entrant</th>
                        <th title="Chess-style Bradley-Terry Elo (400-pt logistic scale: +100 ≈ 64%, +200 ≈ 76%, +400 ≈ 91%)">Elo</th>
                        <th>W-D-L</th>
                        <th>Pts</th>
                        <th>Win%</th>
                        <th>Mean Territory</th>
                        <th>Mean Move</th>
                        <th>Turn Cap</th>
                    </tr>
                </thead>
                <tbody>${standingRows}</tbody>
            </table>
            ${eloNote}
        `;

        if (!summary.matches || summary.matches.length === 0) {
            matchesEl.innerHTML = '<div class="tourn-empty">Waiting for first match...</div>';
            return;
        }

        const matchRows = summary.matches.map((m, idx) => {
            const seatTag = m.seatOrder === 'swapped' ? 'B/A' : 'A/B';
            const outcome = m.isDraw ? 'Draw' : `${escapeHtml(m.winnerName)} wins`;
            const moveMsStr = `${m.meanMoveMsBySeat[0].toFixed(1)} / ${m.meanMoveMsBySeat[1].toFixed(1)} ms`;
            return `
                <tr class="${m.isTurnCapped ? 'is-turn-cap' : ''}">
                    <td>${idx + 1}</td>
                    <td>${escapeHtml(m.seat0Name)} vs ${escapeHtml(m.seat1Name)}</td>
                    <td>${escapeHtml(m.seed)} (${seatTag})</td>
                    <td>${m.scores[0]} - ${m.scores[1]}</td>
                    <td>${outcome}</td>
                    <td>${m.turns}</td>
                    <td>${formatEndReason(m.endReason, m.isTurnCapped)}</td>
                    <td>${moveMsStr}</td>
                </tr>
            `;
        }).join('');

        matchesEl.innerHTML = `
            <table class="tourn-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Seat 1 vs Seat 2</th>
                        <th>Seed (Seats)</th>
                        <th>Score</th>
                        <th>Outcome</th>
                        <th>Turns</th>
                        <th>End</th>
                        <th>Mean Move</th>
                    </tr>
                </thead>
                <tbody>${matchRows}</tbody>
            </table>
        `;
    }

    _updateProgress(completed, total, statusText, summary) {
        const fill = this.overlay.querySelector('#tourn-progress-fill');
        const text = this.overlay.querySelector('#tourn-status-text');
        const pct = total > 0 ? Math.min(100, (completed / total) * 100) : 0;
        fill.style.width = `${pct.toFixed(1)}%`;
        text.textContent = statusText;
        if (summary) this._renderSummary(summary);
    }

    startRun() {
        if (this.isRunning) return;
        const cfg = this._readConfig();
        if (cfg.entrants.length < 2) return;

        const schedule = buildRoundRobinSchedule(cfg);
        this.lastResult = null;
        this._setRunningUI(true);
        this._updateProgress(0, schedule.length, `Starting ${schedule.length} matches...`, null);

        // Prefer dedicated Web Worker so heavy 100ms/move bots never block the UI
        if (typeof Worker !== 'undefined') {
            try {
                const worker = new Worker(new URL('../game/tournamentWorker.js', import.meta.url), { type: 'module' });
                this.worker = worker;

                worker.onmessage = (event) => {
                    const msg = event.data;
                    if (!msg) return;
                    if (msg.type === 'progress') {
                        const spec = msg.currentSpec;
                        const label = spec
                            ? `Game ${Math.min(msg.completed + (msg.phase === 'running' ? 1 : 0), msg.total)} / ${msg.total}: ${getStrategyDisplayName(spec.strategies[0])} vs ${getStrategyDisplayName(spec.strategies[1])} (seed ${spec.seed}, ${spec.seatOrder})`
                            : `Completed ${msg.completed} / ${msg.total}`;
                        this._updateProgress(msg.completed, msg.total, label, msg.summary);
                    } else if (msg.type === 'done') {
                        this.lastResult = msg.result;
                        const caps = msg.result.totals?.turnCappedGames || 0;
                        const doneText = `Finished ${msg.result.totals.completedGames} games (${caps} turn-capped).`;
                        this._updateProgress(msg.result.config.scheduledGames, msg.result.config.scheduledGames, doneText, msg.result);
                        this._cleanupRun();
                    } else if (msg.type === 'error') {
                        this._updateProgress(0, schedule.length, `Tournament error: ${msg.error}`, null);
                        this._cleanupRun();
                    }
                };

                worker.onerror = () => {
                    this._cleanupWorkerOnly();
                    this._runMainThreadFallback(cfg);
                };

                worker.postMessage({ type: 'start', config: cfg });
                return;
            } catch {
                this._cleanupWorkerOnly();
            }
        }

        this._runMainThreadFallback(cfg);
    }

    async _runMainThreadFallback(cfg) {
        this.abortController = new AbortController();
        try {
            const result = await runTournamentAsync({
                ...cfg,
                signal: this.abortController.signal,
                onProgress: (p) => {
                    const spec = p.currentSpec;
                    const status = spec
                        ? `Game ${Math.min(p.completed + (p.phase === 'running' ? 1 : 0), p.total)} / ${p.total}: ${getStrategyDisplayName(spec.strategies[0])} vs ${getStrategyDisplayName(spec.strategies[1])} (seed ${spec.seed}, ${spec.seatOrder})`
                        : (p.phase === 'aborted'
                            ? `Stopped after ${p.completed} / ${p.total} games.`
                            : `Finished ${p.completed} games (${p.summary?.totals?.turnCappedGames || 0} turn-capped).`);
                    this._updateProgress(p.completed, p.total, status, p.summary);
                }
            });
            this.lastResult = result;
        } catch (err) {
            this._updateProgress(0, 1, `Tournament error: ${err instanceof Error ? err.message : String(err)}`, null);
        } finally {
            this._cleanupRun();
        }
    }

    stopRun() {
        if (!this.isRunning) return;
        if (this.worker) {
            this.worker.terminate();
            this.worker = null;
            this.overlay.querySelector('#tourn-status-text').textContent = 'Tournament stopped by user.';
            this._cleanupRun();
            return;
        }
        if (this.abortController) {
            this.abortController.abort();
        }
    }

    _cleanupWorkerOnly() {
        if (this.worker) {
            this.worker.terminate();
            this.worker = null;
        }
    }

    _cleanupRun() {
        this._cleanupWorkerOnly();
        this.abortController = null;
        this._setRunningUI(false);
    }

    exportJson() {
        if (!this.lastResult) return;
        const blob = new Blob([JSON.stringify(this.lastResult, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `land_tournament_${this.lastResult.config.mapSize.toLowerCase()}_seed${this.lastResult.config.baseSeed}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    open() {
        this._ensureOverlay();
        this._renderEntrants();
        this.overlay.style.display = 'flex';
    }

    close() {
        if (this.isRunning) {
            this.stopRun();
        }
        if (this.overlay) {
            this.overlay.style.display = 'none';
        }
    }
}
