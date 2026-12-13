/**
 * Dedicated Web Worker for running seeded round-robin AI tournaments off the
 * browser main thread so the UI stays 100% responsive even with 100ms/move bots.
 */

import './registerInstalledBots.js';
import { GAME_VERSION, RULESET } from './GameLogger.js';
import {
    buildRoundRobinSchedule,
    runSimulatedMatch,
    summarizeTournamentResults
} from './TournamentEngine.js';

self.onmessage = (event) => {
    const msg = event.data;
    if (!msg || msg.type !== 'start') return;

    const {
        entrants = [],
        mapSize = 'Small',
        movesPerTurn = 3,
        baseSeed = 2026,
        seedPairsPerMatchup = 2,
        budgetMs = 100
    } = msg.config || {};

    try {
        const schedule = buildRoundRobinSchedule({
            entrants,
            baseSeed,
            seedPairsPerMatchup,
            mapSize,
            movesPerTurn,
            budgetMs
        });

        const total = schedule.length;
        const completedEntries = [];

        for (let i = 0; i < schedule.length; i++) {
            const spec = schedule[i];
            self.postMessage({
                type: 'progress',
                phase: 'running',
                completed: i,
                total,
                currentSpec: spec,
                summary: summarizeTournamentResults(entrants, completedEntries)
            });

            const { metrics } = runSimulatedMatch({
                mapSize: spec.mapSize,
                movesPerTurn: spec.movesPerTurn,
                strategies: spec.strategies,
                seed: spec.seed,
                budgetMs: spec.budgetMs,
                label: spec.label,
                collectLog: false
            });

            completedEntries.push({ spec, metrics });

            self.postMessage({
                type: 'progress',
                phase: 'match_complete',
                completed: completedEntries.length,
                total,
                currentSpec: spec,
                summary: summarizeTournamentResults(entrants, completedEntries)
            });
        }

        const summary = summarizeTournamentResults(entrants, completedEntries);
        self.postMessage({
            type: 'done',
            result: {
                aborted: false,
                config: {
                    version: GAME_VERSION, ruleset: RULESET,
                    entrants: [...entrants],
                    mapSize,
                    movesPerTurn,
                    baseSeed: String(baseSeed),
                    seedPairsPerMatchup,
                    budgetMs,
                    scheduledGames: total
                },
                ...summary
            }
        });
    } catch (err) {
        self.postMessage({
            type: 'error',
            error: err instanceof Error ? err.message : String(err)
        });
    }
};
