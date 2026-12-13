// Give each author a compact index of their own league games. Do not expose validation games.
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { GAME_VERSION, RULESET } from '../src/game/GameLogger.js';

const label = process.argv[2];
assert.match(label ?? '', /^[a-z0-9_-]+$/, 'Usage: node scripts/review_league.mjs <run-name>');
const root = 'logs/v' + GAME_VERSION + '/' + label;
const read = file => JSON.parse(readFileSync(file, 'utf8'));
const { totals, standings } = read(root + '/league.json');
const byId = new Map(standings.map(row => [row.id, []]));
const files = readdirSync(root).filter(name => name.startsWith('league-') && name.endsWith('.json'));
assert.equal(files.length, totals.completedGames);

for (const name of files) {
    const file = root + '/' + name;
    const { config, summary, events, players } = read(file);
    assert.equal(config.version, GAME_VERSION);
    assert.equal(config.ruleset, RULESET);
    assert.equal(config.label + '.json', name);
    assert.equal(events.at(-1).action, 'GAME_OVER');
    for (const { id: seat, difficulty: id } of players) {
        const actions = events.filter(e => e.playerIndex === seat);
        const captures = actions.filter(e => e.action === 'CAPTURE_LAND');
        const steals = actions.filter(e => e.action === 'TAKEOVER');
        const placements = new Set(actions.filter(e => e.action === 'PLACE').map(e => e.turn + '/' + e.targetIndex));
        const shots = actions.filter(e => e.action === 'TORPEDO_STRIKE');
        for (const shot of shots) assert.ok(shot.details.water.length);
        byId.get(id).push({
            file, seat, opponent: players[1 - seat].difficulty, map: config.mapSize, seed: config.seed,
            result: summary.winner < 0 ? 'D' : summary.winner === seat ? 'W' : 'L',
            score: summary.scores[seat], against: summary.scores[1 - seat], reason: summary.reason,
            firstCapture: captures[0]?.turn ?? null, multiCaptures: summary.multiCapByPlayer[seat],
            captures: captures.length, steals: steals.length,
            stealsWithoutReplacement: steals.filter(e => !placements.has(e.turn + '/' + e.targetIndex)).length,
            torpedoes: shots.length, friendlyTorpedoLosses: shots.reduce((n, e) => n + e.details.losses[seat], 0),
            silos: summary.silosBuiltByPlayer[seat], launches: summary.nukesFiredByPlayer[seat],
            bombs: summary.statsByPlayer[seat].bombs, illegal: summary.illegalMovesByPlayer[seat]
        });
    }
}

mkdirSync(root + '/review', { recursive: true });
const rows = [];
for (const row of standings) {
    const games = byId.get(row.id);
    assert.equal(games.length, row.games);
    assert.equal(games.filter(m => m.result === 'W').length, row.wins);
    const sum = key => games.reduce((n, m) => n + m[key], 0);
    const mean = key => Number((sum(key) / games.length).toFixed(1));
    const stats = { id: row.id, wins: row.wins, draws: row.draws, losses: row.losses, points: row.points,
        captures: mean('captures'), multi: mean('multiCaptures'), steals: mean('steals'),
        unreplaced: mean('stealsWithoutReplacement'), launches: sum('launches'), shots: sum('torpedoes'),
        friendly: sum('friendlyTorpedoLosses'), illegal: sum('illegal'), caps: row.turnCappedGames };
    rows.push(stats);
    const report = { stats, units: 'Captures, multi, steals and unreplaced steals are per game. Other counts are totals. Unreplaced means no placement on that corner in the same turn. Defensive steals can still be valuable.', games };
    writeFileSync(root + '/review/' + row.id + '.json', JSON.stringify(report, null, 2) + '\n');
}
console.table(rows);
