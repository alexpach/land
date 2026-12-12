# How to build an AI player for The Game of Land

Implement one browser-compatible JavaScript module at `src/game/bots/<strategy-id>.js`. Use the strategy ID and display name assigned in your brief. The same module runs in live games, browser tournaments, and the headless simulator.

## Learn the game and the baseline

Read [GAMERULES.md](GAMERULES.md), then trace a turn in [GameEngine.js](src/game/GameEngine.js) and [TournamentEngine.js](src/game/TournamentEngine.js). Read [AI_STRATEGY.md](AI_STRATEGY.md) for the built-in bots' design and [AIEngine.js](src/game/AIEngine.js) for their current implementation. If a description differs from the current code, use the engine behavior in your simulations.

- **Place or steal.** An empty vertex takes one move to occupy. Stealing a vulnerable opponent puck removes it and leaves the vertex empty. Placing your own puck there costs a second move. A puck is protected if it touches a tile owned by its owner.
- **Enclose territory.** Edges joining adjacent friendly pucks become walls. Closed regions strictly smaller than half the globe can capture multiple tiles at once, including enemy land and pucks. The engine processes enclosed components smallest first and stops after a component secures the win. The winning threshold is `Math.floor((totalTiles - fallout.size) / playerCount) + 1`. Skip fallout in captures but retain those faces in the flood fill.
- **Assess presents and silos.** A present can add moves (36%), deduct moves (16%), detonate a local bomb (16%) or build a silo (32%). Loaded silos transfer with land. A launch clears all corners of one tile, leaves neighboring land intact and makes the target permanently neutral. Recheck the goal immediately.
- **Track water.** One sub per player starts hidden. Each moves one free water edge per player turn if possible, avoiding other subs, land, presents and fallout. Sightings last one turn every 3 to 5 turns. Surrounding a sub permanently removes it and awards one torpedo. A torpedo clears the target puck and occupied one-edge neighbors, including friendly pucks, without changing territory.
- **Handle endgames and other settings.** Use `canPass` from GameEngine to test for a closed board. Once all corners of unclaimed playable tiles are occupied, a bot may pass with `-1` even if gaps remain inside claimed territory or on fallout. Check for productive steals first. Explore what those steals can accomplish before spending a move. The standard benchmark uses two players, three moves per turn, and Small and Medium maps. Live play also supports more players, other board sizes, and different turn budgets.

## Implement the move interface

Export a synchronous `chooseMove(context)`. Return one of the following actions. The [dispatcher](src/game/StrategyRegistry.js) validates it against the original board. After resolution the bot is called again if the game and its turn continue.

| Return | Effect |
| --- | --- |
| Integer vertex index | Place on an empty corner or remove a vulnerable enemy puck for one move. |
| `-1` | Pass when every corner of unclaimed playable land is occupied. |
| `{ type: 'nuke', source, target }` | Use your loaded silo at face index `source` on any valid face index `target`. |
| `{ type: 'torpedo', target }` | Spend one earned torpedo on an occupied vertex index. |

Both launches are free before the final move of your turn. Use [World.js](src/game/World.js) to check resolution. The installed bots call [specialMove](src/game/SpecialStrategy.js) as an optional shared policy. A custom strategy can choose any legal action directly. Each strategy receives an isolated snapshot, never hidden submarine locations, future surfacing timers or the engine's random stream.

| Context field | How to use it |
| --- | --- |
| `connectivity` | Board topology. Treat it as read-only and key any topology cache by this object. |
| `vertexOwners`, `faceOwners` | Maps from vertex or face index to player ID. Absence means empty or unclaimed. |
| `mysteryBoxData` | Map of pentagon indices to their current box state, or `null` when unavailable. An explicit `false` marks an opened box. |
| `playerId`, `scores`, `players` | The acting player, current territory scores and player metadata, including each player's `torpedoes` and `nextTurnPenalty`. |
| `silos`, `fallout` | Sets of loaded and permanently neutral face indices. Check `faceOwners` for each silo's current owner. |
| `turn`, `turnsSinceCapture` | Public turn counts, advancing after each individual player's turn. |
| `sightings` | Public history of `{face, turn}` entries. A sighting from an earlier turn is only a clue. |
| `movesRemaining` | Actions left on this turn. Use it to decide whether a multi-move plan can finish. |
| `difficulty` | The registered strategy ID. |
| `rng` | Use this function for tie-breaking and sampling so seeded games can be reproduced. |
| `budgetMs` | The target decision budget, normally 100 ms. Use deterministic limits on search width, depth or rollout count. Benchmark actual time. |

Treat all inputs as read-only and make copies for search. Reuse `buildBoardGraph`, `simulateCaptures`, `getPlayerValidMoves`, and the protection helpers as appropriate. Build a legal fallback from the actual board before evaluating tactics. Check winning captures and dangerous replies, then test whether your longer-term priorities improve territory and win rate.

Keep the policy self-contained. Use browser-safe project code without external dependencies, network calls, runtime file reads, or persistent cross-game state. Work independently of other entrants. Use your own logs and the stock opponents for development. Keep the game rules, built-in bots, UI, and shared benchmark unchanged.

## Benchmark and review logs

Install the project dependencies with `npm ci` and run `npm test -- --run`. Run repeatable Small and Medium matchups against stock Hard at three moves per turn. Each seed should be played in both seat orders. Use a different seed for final validation and record which seeds you used for tuning.

The sample below registers your module in the Node process without a registry edit. It saves four individual match logs in `logs/v2.0.0/` with the strategy ID in their filenames. Change `LAND_BOT_ID` to your assigned ID. For a registered and installed bot, the equivalent CLI entry point is `npm run sim -- --round-robin --players=hard,<strategy-id> --map=Small --moves=3 --seed=42 --seed-pairs=2 --tag=bot-review`.

```sh
LAND_BOT_ID=your-strategy-id node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import { registerStrategyModule } from './src/game/StrategyRegistry.js';
import { buildRoundRobinSchedule } from './src/game/TournamentEngine.js';
import { runTestGame } from './scripts/run_ai_tournament.mjs';

const id = process.env.LAND_BOT_ID;
assert.ok(/^[a-z0-9-]+$/.test(id ?? ''), 'Set LAND_BOT_ID to your strategy ID');
const bot = await import(new URL(`./src/game/bots/${id}.js`, import.meta.url));
assert.ok(registerStrategyModule(id, bot), 'Export a named chooseMove function');

const schedule = buildRoundRobinSchedule({
    entrants: ['hard', id], baseSeed: 'development-42', seedPairsPerMatchup: 1
});
for (const mapSize of ['Small', 'Medium']) {
    for (const match of schedule) {
        const { metrics, savedPath } = runTestGame({
            ...match, mapSize, label: `${id}_${mapSize}_${match.label}`
        });
        console.log(JSON.stringify({
            mapSize, seed: match.seed, seats: match.strategies, scores: metrics.scores,
            winnerSeat: metrics.winner, reason: metrics.endReason,
            illegalMoves: metrics.illegalMovesByPlayer, timing: metrics.moveTimesByPlayer,
            savedPath
        }));
    }
}
JS
```

1. **Start with the summary.** Use `config`, `players`, and `summary` to identify the map, seed, seats, scores, turn count, and termination reason. The runner scores `turn_cap` games by final territory. Track them separately so a long steal loop shows up in your results.
2. **Find the first consequential decision.** Read the saved `events` in ascending `id` order. Look at `PLACE`, `TAKEOVER`, `CAPTURE_LAND`, rewards, `PERISCOPE`, `SUBMARINE_CAPTURED`, `SILO_CAPTURED`, `NUKE_STRIKE`, `TORPEDO_STRIKE` and `GAME_OVER` together. Use `turn`, `playerIndex`, `targetIndex`, and `details` to explain the position. Check who gained protected land, whether a steal had a follow-up, and which move opened or closed a multi-tile region.
3. **Reproduce and test the fix.** Rerun the same seed and seats, or build a focused fixture around that position. Normalize out game IDs, timestamps, and decision times when checking determinism. Test the same position twice with fresh RNG instances seeded identically, and compare the decisions and input state.
4. **Measure the change.** Compare the old and new versions on the same paired seeds. Check wins, draws, territory, move times, illegal moves, and turn caps. Validate on fresh paired seeds before choosing a submission. Test at least one multiplayer or nonstandard move-budget setup for legality.

## Submit a bot

- Commit only the assigned bot module on your working branch. Keep generated logs and temporary harnesses out of the submission. The game integration thread will register and install your module.
- Report your model and effort, strategy ID, module path, commit SHA, and a short description of the policy.
- Report exact commands, tested seeds and settings, wins, draws, losses, turn caps, illegal-move count, and observed mean and maximum decision time where measured. Mention any settings you did not test or limitations you observed.
- Submit the strongest verified version you have. A loss to Hard is a valid benchmark result. Save concrete examples from the logs if they explain where your bot struggles.
