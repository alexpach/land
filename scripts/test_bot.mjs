// Exercise one bot without importing any other entrants being edited in parallel.
import assert from 'node:assert/strict';
import { registerStrategyModule } from '../src/game/StrategyRegistry.js';
import { buildRoundRobinSchedule, summarizeTournamentResults } from '../src/game/TournamentEngine.js';
import { runTestGame } from './run_ai_tournament.mjs';

const [, , id, baseSeed = 'shore-dev', tag = 'development'] = process.argv;
assert.match(id ?? '', /^[a-z0-9-]+$/, 'Usage: node scripts/test_bot.mjs <id> [seed] [tag]');
const bot = await import(`../src/game/bots/${id}.js`);
assert.ok(registerStrategyModule(id, bot), 'Export a named chooseMove function');
const entrants = ['hard', id];
const results = [];
for (const mapSize of ['Small', 'Medium']) {
    for (const spec of buildRoundRobinSchedule({ entrants, mapSize, baseSeed, seedPairsPerMatchup: 1 })) {
        const { metrics, savedPath } = runTestGame({
            ...spec, label: `${tag}_${id}_${mapSize}_${spec.label}`
        });
        console.log(JSON.stringify({ mapSize, seed: spec.seed, seats: spec.strategies,
            scores: metrics.scores, winnerSeat: metrics.winner, reason: metrics.endReason,
            illegal: metrics.illegalMovesByPlayer, savedPath }));
        results.push({ spec, metrics });
    }
}
const { standings } = summarizeTournamentResults(entrants, results);
console.table(standings.map(({ id, wins, draws, losses, turnCappedGames, illegalMoves, meanMoveMs }) =>
    ({ id, wins, draws, losses, turnCappedGames, illegalMoves, meanMoveMs: meanMoveMs.toFixed(2) })));
assert.ok(standings.every(row => !row.illegalMoves), 'An illegal decision required an engine fallback');
