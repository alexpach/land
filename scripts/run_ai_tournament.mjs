/**
 * Headless AI Test-Game Runner & Seeded Bakeoff CLI for The Game of Land.
 * Delegates match simulation, seeded PRNG, round-robin scheduling, and result
 * tallying to `src/game/TournamentEngine.js` and `src/game/StrategyRegistry.js`
 * so Node CLI and browser tournaments execute identical rules.
 *
 * Usage:
 *   npm run sim                                             # Run 10-game default suite & save logs
 *   npm run sim -- --players=hard,medium --games=10         # Custom matchup
 *   npm run sim -- --preset=bakeoff --seed=2026 --seed-pairs=2 --no-save
 *   npm run sim -- --round-robin --players=hard,sol-6-2-high,terra-6-1-high --seed=42
 */

import fs from 'fs';
import { GAME_VERSION } from '../src/game/GameLogger.js';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import {
    BAKEOFF_ENTRANTS,
    DEFAULT_BOT_BUDGET_MS,
    getDefaultTournamentEntrants,
    getStrategyDisplayName,
    isStrategyInstalled,
    registerStrategyModule
} from '../src/game/StrategyRegistry.js';
import {
    buildRoundRobinSchedule,
    runSimulatedMatch,
    summarizeTournamentResults
} from '../src/game/TournamentEngine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOGS_DIR = path.resolve(__dirname, '../logs', 'v' + GAME_VERSION);
const BOTS_DIR = path.resolve(__dirname, '../src/game/bots');

/**
 * Dynamically load and register any installed entrant modules under `src/game/bots/`.
 * Unfinished/missing files are skipped cleanly without error.
 */
export async function loadInstalledBotsInNode() {
    const loaded = [];
    for (const entrant of BAKEOFF_ENTRANTS) {
        const filePath = path.join(BOTS_DIR, `${entrant.id}.js`);
        if (!fs.existsSync(filePath)) continue;
        try {
            const mod = await import(pathToFileURL(filePath).href);
            if (registerStrategyModule(entrant.id, mod)) {
                loaded.push(entrant.id);
            }
        } catch (err) {
            console.warn(`Warning: failed to load bot "${entrant.id}" from ${filePath}: ${err.message}`);
        }
    }
    return loaded;
}

/**
 * Run a single full AI match using exact production rules and optionally save
 * its JSON log to the version directory in `logs/`.
 */
export function runTestGame({
    mapSize = 'Small',
    movesPerTurn = 3,
    difficulties = ['hard', 'medium'],
    strategies = null,
    seed = null,
    budgetMs = DEFAULT_BOT_BUDGET_MS,
    label = '',
    saveLog = true
} = {}) {
    const resolvedStrategies = Array.isArray(strategies) && strategies.length > 0
        ? strategies
        : difficulties;

    const { record, metrics } = runSimulatedMatch({
        mapSize,
        movesPerTurn,
        strategies: resolvedStrategies,
        seed,
        budgetMs,
        label,
        collectLog: true
    });

    let savedPath = null;
    if (saveLog && record) {
        if (!fs.existsSync(LOGS_DIR)) fs.mkdirSync(LOGS_DIR, { recursive: true });
        const safeLabel = label ? `_${label.replace(/[^a-zA-Z0-9_-]/g, '')}` : '';
        savedPath = path.join(LOGS_DIR, `${record.gameId}${safeLabel}.json`);
        fs.writeFileSync(savedPath, JSON.stringify(record, null, 2));
    }

    return { record, savedPath, metrics };
}

function parseArgs(argv) {
    const opts = {
        preset: 'suite',
        roundRobin: false,
        players: null,
        map: 'Small',
        moves: 3,
        games: 10,
        seed: null,
        seedPairs: 2,
        budgetMs: DEFAULT_BOT_BUDGET_MS,
        includeHard: true,
        save: true,
        tag: ''
    };
    for (const arg of argv) {
        if (arg === '--no-save') opts.save = false;
        else if (arg === '--round-robin') opts.roundRobin = true;
        else if (arg === '--no-hard') opts.includeHard = false;
        else if (arg === '--include-hard') opts.includeHard = true;
        else if (arg.startsWith('--preset=')) opts.preset = arg.split('=')[1];
        else if (arg.startsWith('--players=')) {
            opts.players = arg.split('=')[1].split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
            if (opts.preset === 'suite') opts.preset = 'custom';
        } else if (arg.startsWith('--map=')) opts.map = arg.split('=')[1];
        else if (arg.startsWith('--moves=')) opts.moves = parseInt(arg.split('=')[1], 10) || 3;
        else if (arg.startsWith('--games=')) opts.games = parseInt(arg.split('=')[1], 10) || 10;
        else if (arg.startsWith('--seed=')) opts.seed = arg.split('=')[1];
        else if (arg.startsWith('--seed-pairs=')) opts.seedPairs = Math.max(1, parseInt(arg.split('=')[1], 10) || 2);
        else if (arg.startsWith('--budget-ms=')) opts.budgetMs = Math.max(10, parseInt(arg.split('=')[1], 10) || DEFAULT_BOT_BUDGET_MS);
        else if (arg.startsWith('--tag=')) opts.tag = arg.split('=')[1];
    }
    if (opts.preset === 'bakeoff') opts.roundRobin = true;
    return opts;
}

function buildDefault10GameSuite() {
    return [
        { label: '01_easy_vs_med', mapSize: 'Small', movesPerTurn: 3, strategies: ['easy', 'medium'] },
        { label: '02_med_vs_easy', mapSize: 'Small', movesPerTurn: 3, strategies: ['medium', 'easy'] },
        { label: '03_easy_vs_hard', mapSize: 'Small', movesPerTurn: 3, strategies: ['easy', 'hard'] },
        { label: '04_hard_vs_easy', mapSize: 'Small', movesPerTurn: 3, strategies: ['hard', 'easy'] },
        { label: '05_med_vs_hard', mapSize: 'Small', movesPerTurn: 3, strategies: ['medium', 'hard'] },
        { label: '06_hard_vs_med', mapSize: 'Small', movesPerTurn: 3, strategies: ['hard', 'medium'] },
        { label: '07_3p_E_M_H', mapSize: 'Small', movesPerTurn: 3, strategies: ['easy', 'medium', 'hard'] },
        { label: '08_3p_H_M_E', mapSize: 'Small', movesPerTurn: 3, strategies: ['hard', 'medium', 'easy'] },
        { label: '09_hard_vs_hard_S', mapSize: 'Small', movesPerTurn: 3, strategies: ['hard', 'hard'] },
        { label: '10_hard_vs_hard_M', mapSize: 'Medium', movesPerTurn: 3, strategies: ['hard', 'hard'] }
    ];
}

function runRoundRobinCli(opts) {
    const rawEntrants = opts.players && opts.players.length > 0
        ? opts.players
        : getDefaultTournamentEntrants({ includeHardBaseline: opts.includeHard });

    const entrants = rawEntrants.filter(id => {
        if (!isStrategyInstalled(id)) {
            console.warn(`Skipping uninstalled strategy: ${id}`);
            return false;
        }
        return true;
    });

    if (entrants.length < 2) {
        console.error('Round-robin tournament requires at least 2 installed entrants.');
        process.exitCode = 1;
        return;
    }

    const baseSeed = opts.seed ?? '2026';
    const schedule = buildRoundRobinSchedule({
        entrants,
        baseSeed,
        seedPairsPerMatchup: opts.seedPairs,
        mapSize: opts.map,
        movesPerTurn: opts.moves,
        budgetMs: opts.budgetMs
    });

    console.log(
        `\nRunning seeded round-robin (${entrants.length} entrants, ${schedule.length} games, ` +
        `map=${opts.map}, moves=${opts.moves}, baseSeed=${baseSeed}, seedPairs=${opts.seedPairs}, saveLogs=${opts.save})...\n`
    );

    const completed = [];
    for (let i = 0; i < schedule.length; i++) {
        const spec = schedule[i];
        const { record, savedPath, metrics } = runTestGame({
            mapSize: spec.mapSize,
            movesPerTurn: spec.movesPerTurn,
            strategies: spec.strategies,
            seed: spec.seed,
            budgetMs: spec.budgetMs,
            label: `${opts.tag || 'bakeoff'}_${spec.label}`,
            saveLog: opts.save
        });
        completed.push({ spec, metrics, record });

        const s0 = getStrategyDisplayName(spec.strategies[0]);
        const s1 = getStrategyDisplayName(spec.strategies[1]);
        const outcome = metrics.winner === -1 ? 'DRAW' : `${getStrategyDisplayName(spec.strategies[metrics.winner])} wins`;
        const capTag = metrics.isTurnCapped ? ' [TURN_CAP]' : '';
        const mt0 = metrics.moveTimesByPlayer[0];
        const mt1 = metrics.moveTimesByPlayer[1];
        const ms0 = mt0.count ? (mt0.totalMs / mt0.count).toFixed(1) : '0.0';
        const ms1 = mt1.count ? (mt1.totalMs / mt1.count).toFixed(1) : '0.0';
        console.log(
            `#${String(i + 1).padStart(2, '0')} [seed=${spec.seed} ${spec.seatOrder === 'swapped' ? 'B/A' : 'A/B'}] ` +
            `${s0} vs ${s1} => ${metrics.scores[0]}-${metrics.scores[1]} | ${outcome} | ` +
            `T=${metrics.turns} (${metrics.endReason})${capTag} | avgMs=${ms0}/${ms1}`
        );
        if (savedPath) {
            console.log(`    log: ${path.relative(process.cwd(), savedPath)}`);
        }
    }

    const summary = summarizeTournamentResults(entrants, completed);
    console.log('\n=== TOURNAMENT RANKINGS ===');
    summary.standings.forEach((row, idx) => {
        const eloStr = typeof row.elo === 'number'
            ? `${String(Math.round(row.elo)).padStart(4)} (±${String(Math.round(row.eloError ?? 0)).padStart(3)})`
            : '   -       ';
        console.log(
            `  #${idx + 1} ${row.name.padEnd(18)} | Elo=${eloStr} | W-D-L=${row.wins}-${row.draws}-${row.losses} ` +
            `| pts=${row.points.toFixed(1)} (${(row.winRate * 100).toFixed(1)}%) ` +
            `| meanLand=${row.meanTerritory.toFixed(2)} | meanMove=${row.meanMoveMs.toFixed(2)}ms ` +
            `| turnCap=${row.turnCappedGames}${row.illegalMoves > 0 ? ` | illegal=${row.illegalMoves}` : ''}`
        );
    });
    const anchorInfo = summary.elo?.anchorId
        ? `${getStrategyDisplayName(summary.elo.anchorId)}=${summary.elo.anchorRating}`
        : `mean=${summary.elo?.anchorRating ?? 1500}`;
    const advVal = summary.elo?.firstPlayerAdvantage ?? 0;
    const advInfo = `${advVal >= 0 ? '+' : ''}${advVal.toFixed(1)} Elo`;
    console.log(
        `\nTotal games: ${summary.totals.completedGames} | Draws: ${summary.totals.draws} | Turn-capped: ${summary.totals.turnCappedGames} | Elo anchor: ${anchorInfo} | First-seat edge: ${advInfo}\n`
    );
}

// CLI execution
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
    await loadInstalledBotsInNode();
    const opts = parseArgs(process.argv.slice(2));

    if (opts.roundRobin) {
        runRoundRobinCli(opts);
    } else {
        const schedule = opts.preset === 'suite'
            ? buildDefault10GameSuite()
            : Array.from({ length: opts.games }, (_, i) => {
                const rot = i % opts.players.length;
                const rotated = [...opts.players.slice(rot), ...opts.players.slice(0, rot)];
                return {
                    label: `${opts.tag || 'custom'}_${String(i + 1).padStart(2, '0')}`,
                    mapSize: opts.map,
                    movesPerTurn: opts.moves,
                    strategies: rotated,
                    seed: opts.seed !== null ? `${opts.seed}_${i}` : null
                };
            });

        const overallByDiff = {};
        const ensureDiff = (d) => {
            if (!overallByDiff[d]) {
                overallByDiff[d] = {
                    games: 0, wins: 0, ties: 0, scoreSum: 0, captures: 0, takeovers: 0,
                    silosBuilt: 0, nukesFired: 0, torpedoes: 0, bombs: 0, multiCaps: 0,
                    moveMs: 0, moveCount: 0, turnCapped: 0
                };
            }
            return overallByDiff[d];
        };

        console.log(`\nRunning ${schedule.length} test game(s) [saveLogs=${opts.save}]...\n`);

        for (let i = 0; i < schedule.length; i++) {
            const spec = schedule[i];
            const { record, savedPath, metrics } = runTestGame({ ...spec, budgetMs: opts.budgetMs, saveLog: opts.save });
            const winnerStr = metrics.winner !== -1
                ? `${record.players[metrics.winner].name}`
                : `TIE(${metrics.ties.map(id => record.players[id].name).join(' & ')})`;

            const pSummary = record.players.map((p, idx) => `${p.difficulty}:${metrics.scores[idx]}`).join(' | ');
            const nukesInfo = `nukes=${metrics.nukesFiredByPlayer.reduce((a, b) => a + b, 0)}/${metrics.silosBuiltByPlayer.reduce((a, b) => a + b, 0)}`;
            const stVals = Object.values(record.summary.statsByPlayer);
            const torpTotal = stVals.reduce((a, s) => a + (s.torpedoes || 0), 0);
            const bombTotal = stVals.reduce((a, s) => a + (s.bombs || 0), 0);
            const tkTotal = stVals.reduce((a, s) => a + (s.takeovers || 0), 0);

            console.log(
                `#${String(i + 1).padStart(2, '0')} [${spec.mapSize.padEnd(6)}] ${spec.strategies.join(' vs ').padEnd(20)} ` +
                `=> ${pSummary.padEnd(28)} | Win: ${winnerStr.padEnd(15)} | T=${String(metrics.turns).padStart(2)} ` +
                `1stCap=T${metrics.firstCaptureTurn ?? '-'} maxMulti=${metrics.maxMultiCapture} tk=${tkTotal} ${nukesInfo} torp=${torpTotal} bomb=${bombTotal} (${metrics.endReason})`
            );
            if (savedPath) {
                console.log(`    log: ${path.relative(process.cwd(), savedPath)}`);
            }

            record.players.forEach((p, idx) => {
                const agg = ensureDiff(p.difficulty);
                const st = record.summary.statsByPlayer[idx] || {};
                agg.games++;
                agg.scoreSum += metrics.scores[idx];
                agg.captures += st.captures || 0;
                agg.takeovers += st.takeovers || 0;
                agg.bombs += st.bombs || 0;
                agg.torpedoes += st.torpedoes || 0;
                agg.silosBuilt += metrics.silosBuiltByPlayer[idx] || 0;
                agg.nukesFired += metrics.nukesFiredByPlayer[idx] || 0;
                agg.multiCaps += metrics.multiCapByPlayer[idx] || 0;
                if (metrics.isTurnCapped) agg.turnCapped++;
                if (metrics.winner === idx) agg.wins++;
                else if (metrics.winner === -1 && metrics.ties.includes(idx)) agg.ties++;
            });
            for (const [d, mt] of Object.entries(metrics.moveTimesByDiff)) {
                const agg = ensureDiff(d);
                agg.moveMs += mt.totalMs;
                agg.moveCount += mt.count;
            }
        }

        console.log('\n=== AGGREGATE PERFORMANCE BY STRATEGY ===');
        for (const [d, agg] of Object.entries(overallByDiff)) {
            const winPct = ((agg.wins / agg.games) * 100).toFixed(0);
            const avgScore = (agg.scoreSum / agg.games).toFixed(1);
            const avgMs = agg.moveCount ? (agg.moveMs / agg.moveCount).toFixed(2) : '0';
            console.log(
                `  ${d.toUpperCase().padEnd(16)} | entries=${agg.games} | W=${agg.wins} (${winPct}%) T=${agg.ties} | ` +
                `avgScore=${avgScore} | caps=${agg.captures} multiCaps=${agg.multiCaps} tk=${agg.takeovers} ` +
                `nukes=${agg.nukesFired}/${agg.silosBuilt} torp=${agg.torpedoes} bomb=${agg.bombs} | avgMove=${avgMs}ms`
            );
        }
        console.log('');
    }
}
