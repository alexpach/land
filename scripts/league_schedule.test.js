import { expect, it } from 'vitest';
import { fullLeague, thousandGameLeague } from './league_schedule.mjs';
import { BAKEOFF_ENTRANTS } from '../src/game/StrategyRegistry.js';

it('plays every matchup on five fresh seeds per map with both starting orders', () => {
    const ids = ['hard', ...BAKEOFF_ENTRANTS.map(e => e.id)];
    expect(ids).toEqual(expect.arrayContaining(['neon-4-high', 'neon-old']));
    const games = fullLeague(ids, 'test');
    expect(games).toEqual(fullLeague(ids, 'test'));
    expect(games).toHaveLength(1100);
    expect(new Set(games.map(g => g.label)).size).toBe(1100);
    expect(new Set(games.map(g => g.seed)).size).toBe(550);
    for (const map of ['Small', 'Medium']) {
        for (const first of ids) {
            for (const second of ids) {
                if (first === second) continue;
                const seeds = (a, b) => games.filter(g => g.mapSize === map &&
                    g.strategies[0] === a && g.strategies[1] === b).map(g => g.seed);
                const starts = seeds(first, second);
                expect(starts).toHaveLength(5);
                expect(starts).toEqual(seeds(second, first));
            }
        }
    }
});

it('balances 1,000 games across entrants, starting seats, maps and opponents', () => {
    const ids = Array.from({ length: 10 }, (_, i) => 'bot' + i);
    const games = thousandGameLeague(ids, 'test');
    expect(games).toEqual(thousandGameLeague(ids, 'test'));
    expect(games).toHaveLength(1000);
    expect(new Set(games.map(g => g.label)).size).toBe(1000);
    expect(new Set(games.map(g => g.seed)).size).toBe(500);
    for (let i = 0; i < games.length; i += 2) {
        const [a, b] = games.slice(i, i + 2);
        expect(b.seed).toBe(a.seed);
        expect(b.mapSize).toBe(a.mapSize);
        expect(b.strategies).toEqual([...a.strategies].reverse());
    }
    for (const id of ids) {
        const starts = games.filter(g => g.strategies[0] === id);
        for (const map of ['Small', 'Medium']) {
            expect(starts.filter(g => g.mapSize === map)).toHaveLength(50);
        }
        const counts = ids.filter(other => other !== id).map(other =>
            starts.filter(g => g.strategies[1] === other).length);
        expect(counts.sort()).toEqual([11, 11, 11, 11, 11, 11, 11, 11, 12]);
    }
});
