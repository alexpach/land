import assert from 'node:assert/strict';
import { createSeededRng } from '../src/game/Random.js';
import { DEFAULT_BOT_BUDGET_MS } from '../src/game/StrategyRegistry.js';
import { buildRoundRobinSchedule } from '../src/game/TournamentEngine.js';

// Each opponent pair gets five distinct seeds per map, played from both seats.
export function fullLeague(entrants, baseSeed) {
    assert.equal(entrants.length, 11, 'The 1,100-game league requires eleven entrants');
    assert.equal(new Set(entrants).size, entrants.length);
    return ['Small', 'Medium'].flatMap(mapSize => {
        const schedule = buildRoundRobinSchedule({ entrants, mapSize, baseSeed, seedPairsPerMatchup: 5 });
        return schedule.map(game => {
            const seed = [baseSeed, mapSize, game.matchupIndex + 1, game.pairIndex + 1].join('-');
            return { ...game, group: 'league', seed, label: 'league-' + seed + '-' + game.seatOrder };
        });
    });
}

// Each round pairs all ten bots once. Rotate nine seats around one fixed seat
// so each block of nine rounds covers every possible matchup.
export function thousandGameLeague(entrants, baseSeed) {
    assert.equal(entrants.length, 10, 'The 1,000-game league requires ten entrants');
    assert.equal(new Set(entrants).size, 10);
    const seats = [...entrants];
    const rng = createSeededRng(baseSeed);
    for (let i = seats.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [seats[i], seats[j]] = [seats[j], seats[i]];
    }
    const jobs = [];
    for (let round = 0; round < 100; round++) {
        const mapSize = round % 2 ? 'Medium' : 'Small';
        for (let i = 0; i < 5; i++) {
            const pair = [seats[i], seats[9 - i]];
            const seed = baseSeed + '-' + (5 * round + i + 1);
            for (const seatOrder of ['normal', 'swapped']) {
                const strategies = seatOrder === 'normal' ? pair : [...pair].reverse();
                jobs.push({ group: 'league', mapSize, movesPerTurn: 3, budgetMs: DEFAULT_BOT_BUDGET_MS,
                    seed, strategies, seatOrder, label: 'league-' + mapSize + '-' + seed + '-' + seatOrder });
            }
        }
        seats.splice(1, 0, seats.pop());
    }
    return jobs;
}
