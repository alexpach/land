import { defineConfig } from 'vite';
import fs from 'fs';
import path from 'path';

import { version } from './package.json';

const LOGS_DIR = path.join(__dirname, 'logs', 'v' + version);

// A match open during a release keeps writing to its original recording.
// Only the first request carries config, subsequent events just carry the ID.
function recordingPath(gameId, gameVersion) {
    const root = path.dirname(LOGS_DIR);
    const filename = gameId + '.json';
    const current = path.join(LOGS_DIR, filename);
    if (gameVersion === version || fs.existsSync(current)) return current;
    if (typeof gameVersion === 'string' && /^\d+\.\d+\.\d+$/.test(gameVersion)) {
        const dir = path.join(root, 'v' + gameVersion);
        fs.mkdirSync(dir, { recursive: true });
        return path.join(dir, filename);
    }
    for (const dir of fs.readdirSync(root)) {
        if (!/^v\d+\.\d+\.\d+$/.test(dir)) continue;
        const previous = path.join(root, dir, filename);
        if (fs.existsSync(previous)) return previous;
    }
    return current;
}

function ensureLogsDir() {
    if (!fs.existsSync(LOGS_DIR)) {
        fs.mkdirSync(LOGS_DIR, { recursive: true });
    }
}

function sanitizeGameId(id) {
    return String(id || '').replace(/[^a-zA-Z0-9_-]/g, '');
}

function readJsonBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
            if (body.length > 5 * 1024 * 1024) {
                reject(new Error('Payload too large'));
            }
        });
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (e) {
                reject(e);
            }
        });
        req.on('error', reject);
    });
}

export default defineConfig({
    base: '/land/', // Repo name
    build: {
        // Share one cacheable file between the favicon and the rules button.
        assetsInlineLimit(file) {
            if (path.basename(file) === 'book_icon.png') return false;
        },
        rollupOptions: {
            input: { game: 'index.html', music: 'music/index.html' }
        }
    },
    plugins: [
        {
            name: 'serve-static-root',
            configureServer(server) {
                server.middlewares.use(async (req, res, next) => {
                    const urlPath = (req.url || '').split('?')[0];

                    // Local dev game-log persistence API
                    const apiMatch = urlPath.match(/^(?:\/land)?\/api\/game-logs(?:\/([^/]+))?$/);
                    if (apiMatch) {
                        ensureLogsDir();
                        const requestedId = apiMatch[1] ? sanitizeGameId(apiMatch[1]) : null;

                        if (req.method === 'GET' && !requestedId) {
                            const files = fs.readdirSync(LOGS_DIR)
                                .filter(f => f.endsWith('.json'))
                                .sort()
                                .reverse();
                            res.setHeader('Content-Type', 'application/json');
                            res.end(JSON.stringify({ games: files.map(f => f.replace(/\.json$/, '')) }));
                            return;
                        }

                        if (req.method === 'GET' && requestedId) {
                            const filePath = recordingPath(requestedId);
                            if (!fs.existsSync(filePath)) {
                                res.statusCode = 404;
                                res.setHeader('Content-Type', 'application/json');
                                res.end(JSON.stringify({ error: 'Not found' }));
                                return;
                            }
                            res.setHeader('Content-Type', 'application/json');
                            res.end(fs.readFileSync(filePath, 'utf-8'));
                            return;
                        }

                        if (req.method === 'POST' && !requestedId) {
                            try {
                                const payload = await readJsonBody(req);
                                const gameId = sanitizeGameId(payload.gameId);
                                if (!gameId) {
                                    res.statusCode = 400;
                                    res.setHeader('Content-Type', 'application/json');
                                    res.end(JSON.stringify({ error: 'Missing gameId' }));
                                    return;
                                }

                                const filePath = recordingPath(gameId, payload.config?.version);
                                let record = {
                                    gameId,
                                    startedAt: payload.startedAt || new Date().toISOString(),
                                    updatedAt: new Date().toISOString(),
                                    status: payload.status || 'active',
                                    config: payload.config || {},
                                    players: payload.players || [],
                                    summary: payload.summary || null,
                                    events: []
                                };

                                if (fs.existsSync(filePath)) {
                                    try {
                                        record = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
                                    } catch {
                                        // Overwrite corrupted file
                                    }
                                }

                                record.updatedAt = new Date().toISOString();
                                if (payload.config) record.config = payload.config;
                                if (payload.players) record.players = payload.players;
                                if (payload.status) record.status = payload.status;
                                if (payload.summary) record.summary = payload.summary;
                                if (Array.isArray(payload.events)) {
                                    record.events = payload.events;
                                } else if (payload.event) {
                                    record.events.push(payload.event);
                                }

                                fs.writeFileSync(filePath, JSON.stringify(record, null, 2));
                                res.setHeader('Content-Type', 'application/json');
                                res.end(JSON.stringify({ ok: true, gameId, eventCount: record.events.length }));
                            } catch (err) {
                                res.statusCode = 500;
                                res.setHeader('Content-Type', 'application/json');
                                res.end(JSON.stringify({ error: err.message }));
                            }
                            return;
                        }
                    }

                    if (urlPath.startsWith('/music/') || urlPath.startsWith('/images/') || urlPath.endsWith('CHANGES.md')) {
                        const filePath = path.join(__dirname, urlPath);
                        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
                            res.setHeader('Content-Type', getContentType(filePath));
                            fs.createReadStream(filePath).pipe(res);
                            return;
                        }
                    }
                    next();
                });
            }
        }
    ]
});

function getContentType(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    switch (ext) {
        case '.mid': return 'audio/midi';
        case '.png': return 'image/png';
        case '.jpg': return 'image/jpeg';
        case '.svg': return 'image/svg+xml';
        default: return 'application/octet-stream';
    }
}
