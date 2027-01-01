import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, expect } from 'vitest';
import {
    ELO_SCALE,
    DEFAULT_BASE_ELO,
    expectedScore,
    eloDiffFromScore,
    computeEloRatings
} from './EloRating.js';
import { summarizeTournamentResults } from './TournamentEngine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

describe('EloRating', () => {
    it('respects exact chess Elo logistic probability identities', () => {
        expect(ELO_SCALE).toBe(400);
        expect(expectedScore(1500, 1500)).toBeCloseTo(0.5, 10);
        expect(expectedScore(1600, 1500)).toBeCloseTo(1 / (1 + Math.pow(10, -0.25)), 10);
        expect(expectedScore(1700, 1500)).toBeCloseTo(1 / (1 + Math.pow(10, -0.5)), 10);
        expect(expectedScore(1900, 1500)).toBeCloseTo(10 / 11, 10);

        // Symmetry: E(A, B) + E(B, A) === 1
        expect(expectedScore(1820, 1540) + expectedScore(1540, 1820)).toBeCloseTo(1, 12);

        // Round-trip inverse
        for (const diff of [-350, -100, 0, 75, 200, 400]) {
            const p = expectedScore(1500 + diff, 1500);
            expect(eloDiffFromScore(p)).toBeCloseTo(diff, 10);
        }
        expect(() => eloDiffFromScore(0)).toThrow(RangeError);
        expect(() => eloDiffFromScore(1)).toThrow(RangeError);
    });

    it('recovers ground-truth Elo differences and first-player advantage from exact match probabilities', () => {
        const truth = { a: 1850, b: 1620, hard: 1500, d: 1310 };
        const trueAdv = 60;
        const ids = Object.keys(truth);
        const matches = [];

        // Large synthetic sample where each pair's fractional score equals exact logistic E(i, j, adv)
        for (const first of ids) {
            for (const second of ids) {
                if (first === second) continue;
                const p = expectedScore(truth[first], truth[second], trueAdv);
                for (let k = 0; k < 200; k++) {
                    matches.push({ first, second, score: p });
                }
            }
        }

        // Default MAP prior stays within ~1 Elo of ground truth on large samples
        const res = computeEloRatings(ids, matches, { anchorId: 'hard', anchorRating: 1500 });
        expect(res.anchorId).toBe('hard');
        expect(Math.abs(res.firstPlayerAdvantage - trueAdv)).toBeLessThan(1.5);
        for (const id of ids) {
            expect(Math.abs(res.ratingsById[id].elo - truth[id])).toBeLessThan(1.5);
            expect(res.ratingsById[id].eloError).toBeGreaterThan(0);
            expect(res.ratingsById[id].eloError).toBeLessThan(30);
        }

        // Unregularized MLE recovers ground truth to machine precision
        const mle = computeEloRatings(ids, matches, {
            anchorId: 'hard',
            anchorRating: 1500,
            priorStdElo: 0,
            firstAdvantagePriorStdElo: 0
        });
        expect(mle.firstPlayerAdvantage).toBeCloseTo(trueAdv, 4);
        for (const id of ids) {
            expect(mle.ratingsById[id].elo).toBeCloseTo(truth[id], 4);
        }

        // Verify fitted Elo differences predict exact pairwise win probabilities
        for (const first of ids) {
            for (const second of ids) {
                if (first === second) continue;
                const pred = expectedScore(
                    res.ratingsById[first].elo,
                    res.ratingsById[second].elo,
                    res.firstPlayerAdvantage
                );
                const actual = expectedScore(truth[first], truth[second], trueAdv);
                expect(pred).toBeCloseTo(actual, 2);
            }
        }
    });

    it('is strictly order-independent (shuffling match order produces identical ratings)', () => {
        const matches = [
            { first: 'hard', second: 'alpha', winner: 'alpha' },
            { first: 'alpha', second: 'hard', winner: 'alpha' },
            { first: 'hard', second: 'beta', winner: 'hard' },
            { first: 'beta', second: 'hard', winner: 'draw' },
            { first: 'alpha', second: 'beta', winner: 'alpha' },
            { first: 'beta', second: 'alpha', winner: 'beta' },
            { first: 'hard', second: 'alpha', winner: 'hard' },
            { first: 'beta', second: 'hard', winner: 'beta' }
        ];
        const reversed = [...matches].reverse();
        const rotated = [...matches.slice(3), ...matches.slice(0, 3)];

        const r1 = computeEloRatings(['hard', 'alpha', 'beta'], matches);
        const r2 = computeEloRatings(['hard', 'alpha', 'beta'], reversed);
        const r3 = computeEloRatings(['hard', 'alpha', 'beta'], rotated);

        for (const id of ['hard', 'alpha', 'beta']) {
            expect(r2.ratingsById[id].elo).toBeCloseTo(r1.ratingsById[id].elo, 9);
            expect(r3.ratingsById[id].elo).toBeCloseTo(r1.ratingsById[id].elo, 9);
            expect(r2.ratingsById[id].eloError).toBeCloseTo(r1.ratingsById[id].eloError, 9);
        }
        expect(r2.firstPlayerAdvantage).toBeCloseTo(r1.firstPlayerAdvantage, 9);
    });

    it('handles edge cases cleanly: 0 games, 100% sweeps, all draws, and missing anchor', () => {
        // 0 games
        const empty = computeEloRatings(['hard', 'medium'], []);
        expect(empty.ratingsById.hard.elo).toBeNull();
        expect(empty.ratingsById.medium.elo).toBeNull();

        // 100% sweep in a small tournament stays finite and respects probability ordering
        const sweep = computeEloRatings(['alpha', 'beta'], [
            { first: 'alpha', second: 'beta', winner: 'alpha' },
            { first: 'beta', second: 'alpha', winner: 'alpha' },
            { first: 'alpha', second: 'beta', winner: 'alpha' },
            { first: 'beta', second: 'alpha', winner: 'alpha' }
        ]);
        expect(sweep.anchorId).toBeNull();
        expect(Number.isFinite(sweep.ratingsById.alpha.elo)).toBe(true);
        expect(Number.isFinite(sweep.ratingsById.beta.elo)).toBe(true);
        expect(sweep.ratingsById.alpha.elo).toBeGreaterThan(DEFAULT_BASE_ELO);
        expect(sweep.ratingsById.beta.elo).toBeLessThan(DEFAULT_BASE_ELO);
        expect((sweep.ratingsById.alpha.elo + sweep.ratingsById.beta.elo) / 2).toBeCloseTo(DEFAULT_BASE_ELO, 6);
        expect(expectedScore(sweep.ratingsById.alpha.elo, sweep.ratingsById.beta.elo)).toBeGreaterThan(0.75);

        // All draws => equal ratings at 1500
        const draws = computeEloRatings(['alpha', 'beta'], [
            { first: 'alpha', second: 'beta', winner: 'draw' },
            { first: 'beta', second: 'alpha', winner: 'draw' }
        ]);
        expect(draws.ratingsById.alpha.elo).toBeCloseTo(1500, 6);
        expect(draws.ratingsById.beta.elo).toBeCloseTo(1500, 6);
        expect(draws.firstPlayerAdvantage).toBeCloseTo(0, 6);
    });

    it('matches published 1,100-game CSV standings with well-calibrated win probabilities', () => {
        const csvPath = path.resolve(__dirname, '../../public/results/land-203-neon.csv');
        const lines = fs.readFileSync(csvPath, 'utf8').trim().split('\n');
        const headers = lines[0].split(',');
        const matches = lines.slice(1).map(line => {
            const cols = line.split(',');
            const row = Object.fromEntries(headers.map((h, i) => [h, cols[i]]));
            return { first: row.first, second: row.second, winner: row.winner };
        });

        const res = computeEloRatings([], matches, { anchorId: 'Hard', anchorRating: 1500 });
        expect(res.ratingsById['Hard'].elo).toBeCloseTo(1500, 6);
        expect(Math.round(res.ratingsById['Astra 6.3'].elo)).toBe(2040);
        expect(Math.round(res.ratingsById['Astra 6.2'].elo)).toBe(2002);
        expect(Math.round(res.ratingsById['Mythos 5.2'].elo)).toBe(1643);
        expect(Math.round(res.ratingsById['Luna 6'].elo)).toBe(1280);
        expect(res.firstPlayerAdvantage).toBeGreaterThan(40);
        expect(res.firstPlayerAdvantage).toBeLessThan(75);

        // Calibration check: predicted score across all 1,100 matches matches empirical total & pair rates
        const pairObs = new Map();
        const pairPred = new Map();
        for (const m of matches) {
            const s = m.winner === m.first ? 1 : (m.winner === m.second ? 0 : 0.5);
            const p = expectedScore(
                res.ratingsById[m.first].elo,
                res.ratingsById[m.second].elo,
                res.firstPlayerAdvantage
            );
            const [a, b] = m.first < m.second ? [m.first, m.second] : [m.second, m.first];
            const key = `${a}|${b}`;
            const obsA = m.first === a ? s : 1 - s;
            const predA = m.first === a ? p : 1 - p;
            if (!pairObs.has(key)) { pairObs.set(key, []); pairPred.set(key, []); }
            pairObs.get(key).push(obsA);
            pairPred.get(key).push(predA);
        }
        let mae = 0;
        for (const key of pairObs.keys()) {
            const obs = pairObs.get(key).reduce((x, y) => x + y, 0) / pairObs.get(key).length;
            const pred = pairPred.get(key).reduce((x, y) => x + y, 0) / pairPred.get(key).length;
            mae += Math.abs(obs - pred);
        }
        mae /= pairObs.size;
        expect(mae).toBeLessThan(0.08);
    });

    it('integrates Elo ratings cleanly into summarizeTournamentResults', () => {
        const summary = summarizeTournamentResults(['hard', 'medium'], [
            {
                spec: { gameIndex: 0, pairIndex: 0, seed: '1', seatOrder: 'normal', strategies: ['hard', 'medium'] },
                metrics: {
                    winner: 0, ties: [], scores: [22, 10], turns: 30, endReason: 'majority', isTurnCapped: false,
                    moveTimesByPlayer: [{ totalMs: 20, count: 10 }, { totalMs: 5, count: 10 }],
                    illegalMovesByPlayer: [0, 0]
                }
            },
            {
                spec: { gameIndex: 1, pairIndex: 0, seed: '1', seatOrder: 'swapped', strategies: ['medium', 'hard'] },
                metrics: {
                    winner: 1, ties: [], scores: [11, 22], turns: 31, endReason: 'majority', isTurnCapped: false,
                    moveTimesByPlayer: [{ totalMs: 6, count: 10 }, { totalMs: 22, count: 10 }],
                    illegalMovesByPlayer: [0, 0]
                }
            }
        ]);

        expect(summary.elo.scale).toBe(400);
        expect(summary.elo.anchorId).toBe('hard');
        expect(summary.standings[0].id).toBe('hard');
        expect(summary.standings[0].elo).toBeCloseTo(1500, 6);
        expect(summary.standings[1].id).toBe('medium');
        expect(summary.standings[1].elo).toBeLessThan(1500);
        expect(summary.standings[1].eloError).toBeGreaterThan(0);
    });
});
