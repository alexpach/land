// Freeze one field, then play a balanced league and separate fixed-opponent games.
// Run from the repository root. A fresh directory prevents stale logs entering a run.
import assert from 'node:assert/strict';
import { availableParallelism } from 'node:os';
import { policyHash } from './policy_hash.mjs';
import { copyFileSync, cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { GAME_VERSION, RULESET } from '../src/game/GameLogger.js';
import { BAKEOFF_ENTRANTS } from '../src/game/StrategyRegistry.js';
import { fullLeague, thousandGameLeague } from './league_schedule.mjs';
import { buildRoundRobinSchedule, summarizeTournamentResults } from '../src/game/TournamentEngine.js';

function save(file, data) {
    writeFileSync(file, JSON.stringify(data, null, 2) + '\n', { flag: 'wx' });
}

async function play({ root, jobs, counter }) {
    // Use the frozen sources even if a new edit is made during a long run.
    const game = '../' + root + '/src/game';
    const { registerStrategyModule } = await import(game + '/StrategyRegistry.js');
    const { runSimulatedMatch } = await import(game + '/TournamentEngine.js');
    for (const { id } of BAKEOFF_ENTRANTS) {
        assert.ok(registerStrategyModule(id, await import(game + '/bots/' + id + '.js')), id);
    }
    for (;;) {
        const index = Atomics.add(counter, 0, 1);
        if (index >= jobs.length) break;
        const spec = jobs[index];
        const { metrics, record } = runSimulatedMatch(spec);
        assert.equal(record.config.ruleset, RULESET);
        assert.equal(record.config.version, GAME_VERSION);
        const file = root + '/' + spec.label + '.json';
        save(file, record);
        parentPort.postMessage({ index, file, metrics });
    }
}

function comparisonSchedule(entrants, controls) {
    const jobs = [];
    for (const group of ['league', 'validation']) {
        for (const mapSize of ['Small', 'Medium']) {
            const schedule = buildRoundRobinSchedule({ entrants, mapSize, movesPerTurn: 3,
                baseSeed: 'land-' + group + '-' + mapSize, seedPairsPerMatchup: group === 'league' ? 2 : 4 });
            for (const spec of schedule) {
                if (group === 'validation' && spec.strategies.filter(id => controls.includes(id)).length !== 1) continue;
                jobs.push({ ...spec, group, label: group + '-' + mapSize + '-' + spec.label });
            }
        }
    }
    return jobs;
}

async function benchmark() {
    const [, , label, ...extraControls] = process.argv;
    assert.match(label ?? '', /^[a-z0-9_-]+$/, 'Usage: node scripts/benchmark_bots.mjs <new-run-name> [--league-1100 | --league-1000 | fixed-bot-id ...]');
    const leagueOnly = extraControls.length === 1 && ['--league-1100', '--league-1000'].includes(extraControls[0]);
    const legacySize = leagueOnly && extraControls[0] === '--league-1000';
    const entrants = ['hard', ...BAKEOFF_ENTRANTS.map(e => e.id).filter(id => !legacySize || id !== 'neon-old')];
    const controls = leagueOnly ? [] : [...new Set(['hard', ...extraControls])];
    assert.ok(controls.every(id => entrants.includes(id)) && controls.length < entrants.length);
    const leagueSchedule = legacySize ? thousandGameLeague : fullLeague;
    const jobs = leagueOnly ? leagueSchedule(entrants, label) : comparisonSchedule(entrants, controls);
    const root = 'logs/v' + GAME_VERSION + '/' + label;
    mkdirSync('logs/v' + GAME_VERSION, { recursive: true });
    mkdirSync(root);
    copyFileSync('package.json', root + '/package.json');
    for (const dir of ['game', 'geometry']) cpSync('src/' + dir, root + '/src/' + dir, { recursive: true });
    const hashes = Object.fromEntries(entrants.slice(1).map(id => [id, policyHash(root, id)]));
    const workers = Math.min(10, Math.max(1, availableParallelism() - 2));
    const counter = new Int32Array(new SharedArrayBuffer(4));
    const games = [];
    let done = 0;
    let pendingLeague = jobs.filter(g => g.group === 'league').length;
    console.log(root, jobs.length, 'games,', workers, 'workers');
    await Promise.all(Array.from({ length: workers }, () => new Promise((resolve, reject) => {
        const worker = new Worker(new URL(import.meta.url), { workerData: { root, jobs, counter } });
        worker.on('message', ({ index, file, metrics }) => {
            games[index] = { spec: jobs[index], file, metrics };
            if (jobs[index].group === 'league' && --pendingLeague === 0) {
                const league = games.filter(g => g.spec.group === 'league');
                save(root + '/league.json', summarizeTournamentResults(entrants, league));
                console.log('League complete. Ready for review.');
            }
            if (++done % 50 === 0 || done === jobs.length) console.log(done + '/' + jobs.length);
        });
        worker.on('error', reject);
        worker.on('exit', code => code ? reject(new Error('Worker exit ' + code)) : resolve());
    })));
    assert.equal(done, jobs.length);
    const manifest = { version: GAME_VERSION, ruleset: RULESET, entrants, controls, hashes, games };
    save(root + '/manifest.json', manifest);
    if (!leagueOnly) {
        const validation = games.filter(g => g.spec.group === 'validation');
        save(root + '/validation.json', summarizeTournamentResults(entrants, validation));
    }
    if (games.some(g => g.metrics.illegalMovesByPlayer.some(Boolean))) process.exitCode = 1;
}

if (isMainThread) await benchmark();
else await play(workerData);
