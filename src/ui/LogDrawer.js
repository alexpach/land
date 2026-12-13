/**
 * Built-in Game Log Drawer with readable coordinates (P01, H14, V042)
 * and one-click JSON export (works both locally and in production).
 */

import { escapeHtml } from './escapeHtml.js';
import { formatTileCoord, formatVertexCoord } from '../game/GameEngine.js';

export class LogDrawer {
    constructor({ gameLogger, getContext }) {
        this.gameLogger = gameLogger;
        this.getContext = getContext;
        this.isOpen = new URLSearchParams(window.location.search).get('debug') === '1';
        this._createDOM();
    }

    _createDOM() {
        this.panel = document.createElement('div');
        this.panel.id = 'game-log-panel';
        this.panel.style.position = 'fixed';
        this.panel.style.bottom = 'calc(var(--control-height, 52px) + 16px + env(safe-area-inset-bottom))';
        this.panel.style.left = '12px';
        this.panel.style.width = 'min(460px, calc(100vw - 24px))';
        this.panel.style.height = 'min(220px, 54dvh)';
        this.panel.style.background = 'rgba(10, 12, 22, 0.88)';
        this.panel.style.border = '2px solid rgba(255,255,255,0.6)';
        this.panel.style.borderRadius = '6px';
        this.panel.style.boxShadow = '4px 4px 0px #000';
        this.panel.style.color = '#fff';
        this.panel.style.fontFamily = 'monospace';
        this.panel.style.fontSize = '12px';
        this.panel.style.zIndex = '3200';
        this.panel.style.display = 'none';
        this.panel.style.flexDirection = 'column';
        this.panel.style.pointerEvents = 'auto';

        // Header bar
        const header = document.createElement('div');
        header.style.display = 'flex';
        header.style.justifyContent = 'space-between';
        header.style.alignItems = 'center';
        header.style.padding = '6px 10px';
        header.style.background = 'rgba(255,255,255,0.08)';
        header.style.borderBottom = '1px solid rgba(255,255,255,0.2)';

        const title = document.createElement('span');
        title.innerText = 'GAME LOG';
        title.style.fontFamily = "'Press Start 2P', cursive";
        title.style.fontSize = '10px';
        title.style.color = '#ffcc00';
        header.appendChild(title);

        const actions = document.createElement('div');
        actions.style.display = 'flex';
        actions.style.gap = '6px';

        const downloadBtn = document.createElement('button');
        downloadBtn.innerText = 'JSON';
        downloadBtn.title = 'Download full game log as JSON';
        downloadBtn.style.background = '#205080';
        downloadBtn.style.color = '#fff';
        downloadBtn.style.border = '1px solid #fff';
        downloadBtn.style.padding = '3px 8px';
        downloadBtn.style.fontSize = '10px';
        downloadBtn.style.fontFamily = 'monospace';
        downloadBtn.style.cursor = 'pointer';
        downloadBtn.onclick = () => this.downloadJson();
        actions.appendChild(downloadBtn);

        const closeBtn = document.createElement('button');
        closeBtn.innerText = '×';
        closeBtn.title = 'Close log';
        closeBtn.style.background = '#444';
        closeBtn.style.color = '#fff';
        closeBtn.style.border = '1px solid #fff';
        closeBtn.style.padding = '2px 7px';
        closeBtn.style.fontSize = '12px';
        closeBtn.style.cursor = 'pointer';
        closeBtn.onclick = () => this.setOpen(false);
        actions.appendChild(closeBtn);

        header.appendChild(actions);
        this.panel.appendChild(header);

        // Scrollable event list
        this.list = document.createElement('div');
        this.list.style.flex = '1';
        this.list.style.overflowY = 'auto';
        this.list.style.padding = '6px 10px';
        this.list.style.lineHeight = '1.45';
        this.panel.appendChild(this.list);

        document.body.appendChild(this.panel);
    }

    setOpen(open) {
        this.isOpen = open;
        this.panel.style.display = this.isOpen ? 'flex' : 'none';
        if (this.isOpen) this.render();
    }

    toggle() {
        this.setOpen(!this.isOpen);
        return this.isOpen;
    }

    downloadJson() {
        const snapshot = {
            gameId: this.gameLogger.gameId,
            startedAt: this.gameLogger.startedAt,
            exportedAt: new Date().toISOString(),
            status: this.gameLogger.status,
            config: this.gameLogger.config,
            players: this.gameLogger.players,
            summary: this.gameLogger.summary,
            events: [...this.gameLogger.getHistory()].reverse().map(ev => ({
                ...ev,
                timestamp: ev.timestamp instanceof Date ? ev.timestamp.toISOString() : ev.timestamp
            }))
        };

        const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${this.gameLogger.gameId || 'land-game-log'}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    render() {
        if (!this.isOpen) {
            this.panel.style.display = 'none';
            return;
        }
        this.panel.style.display = 'flex';

        const ctx = this.getContext();
        const players = (ctx && ctx.players) || [];
        const connectivity = ctx ? ctx.connectivity : null;

        const history = this.gameLogger.getHistory();
        this.list.innerHTML = '';

        for (let i = 0; i < Math.min(history.length, 80); i++) {
            const event = history[i];
            const line = document.createElement('div');
            line.style.marginBottom = '2px';

            const time = event.timestamp instanceof Date
                ? event.timestamp.toLocaleTimeString([], { hour12: false })
                : '';

            let playerLabel = 'System';
            let playerColor = 'aaaaaa';
            let typeInfo = '';

            if (event.playerIndex !== null && players.length > 0) {
                const p = players.find(pl => pl.id === event.playerIndex);
                if (p) {
                    playerColor = p.color.getHexString();
                    playerLabel = `P${p.id + 1}`;
                    if (p.type === 'human' && p.name) playerLabel += ' ' + p.name;
                    if (p.type === 'ai') {
                        typeInfo = ` (AI-${p.difficulty || '?'})`;
                    }
                }
            }

            let coordStr = '';
            if (event.action === 'CAPTURE_LAND' && event.details && event.details.tileId !== undefined) {
                coordStr = `[${formatTileCoord(connectivity, event.details.tileId)}]`;
            } else if (['BOMB_TRIGGERED', 'NUKE_STRIKE', 'MYSTERY_BOX', 'SUBMARINE_CAPTURED', 'PERISCOPE', 'SILO_CAPTURED'].includes(event.action) && event.targetIndex !== null) {
                coordStr = `[${formatTileCoord(connectivity, event.targetIndex)}]`;
            } else if (event.targetIndex !== null) {
                coordStr = `[${formatVertexCoord(connectivity, event.targetIndex)}]`;
            }

            let detailStr = '';
            const d = event.details || {};
            if (d.message) detailStr += d.message;
            else if (d.result) detailStr += d.result;
            if (event.action === 'GAME_START' && d.mapSize) detailStr += `Map:${d.mapSize}`;
            if (d.destroyedPucks !== undefined) {
                const losses = d.losses?.map((n, i) => n ? 'P' + (i + 1) + ' −' + n : '').filter(Boolean);
                detailStr = d.destroyedPucks + (d.destroyedPucks === 1 ? ' puck' : ' pucks');
                if (losses?.length) detailStr += ' (' + losses.join(', ') + ')';
                detailStr += event.action === 'TORPEDO_STRIKE' ? ' • Land intact' : ' • ' + d.destroyedTiles + (d.destroyedTiles === 1 ? ' tile lost' : ' tiles lost');
                if (event.action === 'NUKE_STRIKE') detailStr += ' • Fallout';
            }
            if (event.action === 'GAME_OVER') {
                if (d.winner !== -1 && d.winner !== undefined) {
                    detailStr += `Winner:P${d.winner + 1} (${d.scores ? d.scores.join('-') : ''})`;
                } else if (d.ties && d.ties.length > 0) {
                    detailStr += `Tie (${d.scores ? d.scores.join('-') : ''})`;
                }
            }

            line.innerHTML =
                `<span style="color:#777">T${event.turn} ${time}</span> ` +
                `<span style="color:#${playerColor};font-weight:bold">${escapeHtml(playerLabel + typeInfo)}</span>: ` +
                `<span style="color:#eee">${event.action}</span> ` +
                `<span style="color:#ffcc00">${coordStr}</span> ` +
                `<span style="color:#9ad">${escapeHtml(detailStr)}</span>`;

            this.list.appendChild(line);
        }

        this.list.scrollTop = 0;
    }
}
