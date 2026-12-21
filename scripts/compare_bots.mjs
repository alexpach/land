// Compare completed benchmark runs. Match every game by schedule, never by its wall-clock ID.
import assert from 'node:assert/strict';
import { policyHash } from './policy_hash.mjs';
import { readFileSync } from 'node:fs';
import { GAME_VERSION, RULESET } from '../src/game/GameLogger.js';
import { summarizeTournamentResults } from '../src/game/TournamentEngine.js';

const [, , first, second] = process.argv;
const root = run => 'logs/v' + GAME_VERSION + '/' + run;
const read = file => JSON.parse(readFileSync(file, 'utf8'));
const [a, b] = [first, second].map(run => {
    assert.match(run ?? '', /^[a-z0-9_-]+$/, 'Usage: node scripts/compare_bots.mjs <before> <after>');
    const data = read(root(run) + '/manifest.json');
    assert.equal(data.version, GAME_VERSION);
    assert.equal(data.ruleset, RULESET);
    for (const [id, hash] of Object.entries(data.hashes)) {
        assert.equal(policyHash(root(run), id), hash, 'Snapshot changed: ' + id);
    }
    const labels = new Set();
    for (const { file, spec, metrics } of data.games) {
        assert.equal(file, root(run) + '/' + spec.label + '.json');
        assert.ok(!labels.has(spec.label));
        labels.add(spec.label);
        const record = read(file);
        assert.equal(record.status, 'completed');
        assert.equal(record.config.ruleset, RULESET);
        assert.equal(record.config.version, GAME_VERSION);
        assert.equal(record.config.seed, spec.seed);
        assert.equal(record.config.mapSize, spec.mapSize);
        assert.equal(record.config.maxMoves, spec.movesPerTurn);
        assert.equal(record.config.budgetMs, spec.budgetMs);
        assert.equal(record.config.label, spec.label);
        assert.deepEqual(record.players.map(p => p.difficulty), spec.strategies);
        assert.equal(record.summary.winner, metrics.winner);
        assert.deepEqual(record.summary.scores, metrics.scores);
        assert.deepEqual(record.summary.illegalMovesByPlayer, metrics.illegalMovesByPlayer);
        assert.equal(record.summary.reason, metrics.endReason);
        assert.equal(record.events.at(-1).action, 'GAME_OVER');
        assert.equal(record.events.length, record.summary.totalEvents);
        assert.ok(!metrics.illegalMovesByPlayer.some(Boolean), 'Inspect illegal decisions in ' + file);
    }
    return data;
});
assert.notEqual(first, second);
assert.deepEqual(a.entrants, b.entrants);
assert.deepEqual(a.controls, b.controls);
assert.deepEqual(a.games.map(g => g.spec), b.games.map(g => g.spec));
for (const id of a.controls) assert.equal(a.hashes[id], b.hashes[id], 'Control changed: ' + id);
for (const file of ['AIEngine', 'EloRating', 'GameEngine', 'GameLogger', 'StrategyRegistry', 'TournamentEngine',
    'Presents', 'Random', 'SpecialStrategy', 'World', '../geometry/GoldbergGeometry']) {
    const source = run => readFileSync(root(run) + '/src/game/' + file + '.js', 'utf8');
    assert.equal(source(first), source(second), 'Shared code changed: ' + file);
}

const rates = {};
for (const group of ['league', 'validation']) {
    const [before, after] = [a, b].map(data =>
        summarizeTournamentResults(data.entrants, data.games.filter(g => g.spec.group === group)));
    const rows = after.standings.filter(row => group === 'league' || !a.controls.includes(row.id));
    const changes = rows.map(row => {
        const old = before.standings.find(r => r.id === row.id);
        assert.equal(old.games, row.games);
        return { id: row.id, changed: a.hashes[row.id] !== b.hashes[row.id], games: row.games,
            before: old.points, after: row.points, delta: row.points - old.points,
            eloBefore: old.elo != null ? Math.round(old.elo) : null,
            eloAfter: row.elo != null ? Math.round(row.elo) : null,
            eloDelta: old.elo != null && row.elo != null ? Math.round(row.elo - old.elo) : null,
            wins: row.wins, draws: row.draws, losses: row.losses };
    });
    rates[group] = { before: before.totals, after: after.totals, changes };
}
console.log(JSON.stringify(rates, null, 2));
