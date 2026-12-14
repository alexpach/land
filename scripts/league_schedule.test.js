import { expect, it } from 'vitest';
import { thousandGameLeague } from './league_schedule.mjs';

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
