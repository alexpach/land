# Build and test a Land 2.0.3 bot

Implement one browser-compatible JavaScript module at `src/game/bots/<strategy-id>.js`. Use the strategy ID and display name assigned in your brief. The same module runs in live games, browser tournaments and the headless simulator. For an existing ID, improve the assigned module in place. The project already has dependencies when several models are working in the same checkout. Only edit your own module. Do not stage or commit shared work.

## Learn the game and the baseline

Read [GAMERULES.md](GAMERULES.md), then trace a turn in [GameEngine.js](src/game/GameEngine.js) and [TournamentEngine.js](src/game/TournamentEngine.js). Read [AI_STRATEGY.md](AI_STRATEGY.md) for the built-in bots' design and [AIEngine.js](src/game/AIEngine.js) for their current implementation. If a description differs from the current code, use the engine behavior in your simulations.

- **Place or steal.** An empty vertex takes one move to occupy. Stealing a vulnerable opponent puck removes it and leaves the vertex empty. Placing your own puck there costs a second move. A puck is protected if it touches a tile owned by its owner.
- **Enclose territory.** Edges joining adjacent friendly pucks become walls. Closed regions strictly smaller than half the globe can capture multiple tiles at once, including enemy land and pucks. The engine processes enclosed components smallest first and stops after a component secures the win. The winning threshold is `Math.floor((totalTiles - fallout.size) / playerCount) + 1`. Skip fallout in captures but retain those faces in the flood fill.
- **Assess presents and silos.** Each unopened present independently awards a silo (35%), 1 to 3 extra moves (25%), one torpedo (15%), a loss of 1 or 2 moves (15%) or a local bomb (10%). Import `PRESENT_ODDS` or sample `rollMysteryBoxReward({ rng: context.rng })` from [Presents.js](src/game/Presents.js) for simulations. A stored torpedo stays with the player. Loaded silos transfer with land. A launch clears all corners of one tile, leaves neighboring land intact and makes the target permanently neutral. Recheck the goal immediately.
- **Track water.** One sub per player starts hidden. Each moves one free water edge per player turn if possible, avoiding other subs, land, presents and fallout. Sightings last one turn every 3 to 5 turns. Surrounding a sub permanently removes it and awards one torpedo. A present torpedo adds to the same inventory without affecting submarines.
- **Check the coast.** Import `torpedoRoutes` and `torpedoHits` from [World.js](src/game/World.js). The keys of `routes = torpedoRoutes(context, context.playerId)` are occupied corners touching claimed land and water reachable from the shore nearest your last placement. Only edge-connected blue tiles carry a shot. Recompute after each placement. Score `torpedoHits(context, routes, target)` for the target and reachable shore neighbors one edge away, including friendly losses. Territory stays intact.
- **Handle endgames and other settings.** Use `canPass` from GameEngine to test for a closed board. Once all corners of unclaimed playable tiles are occupied, a bot may pass with `-1` even if gaps remain inside claimed territory or on fallout. Check for productive steals first. Explore what those steals can accomplish before spending a move. The standard benchmark uses two players, three moves per turn, and Small and Medium maps. Live play also supports more players, other board sizes, and different turn budgets.

## Implement the move interface

Export a synchronous `chooseMove(context)`. Return one of the following actions. The [dispatcher](src/game/StrategyRegistry.js) validates it against the original board. After resolution the bot is called again if the game and its turn continue.

| Return | Effect |
| --- | --- |
| Integer vertex index | Place on an empty corner or remove a vulnerable enemy puck for one move. |
| `-1` | Pass when every corner of unclaimed playable land is occupied. |
| `{ type: 'nuke', source, target }` | Use your loaded silo at face index `source` on any valid face index `target`. |
| `{ type: 'torpedo', target }` | Spend one earned torpedo on a reachable shoreline puck by vertex index. |

Both launches are free before the final move of your turn. Use [World.js](src/game/World.js) to check resolution. Several installed bots call [specialMove](src/game/SpecialStrategy.js) as an optional shared policy. A custom strategy can choose any legal action directly. Each strategy receives a public snapshot. Hidden submarines, future sighting times and the engine random stream stay private. Topology coordinates are plain xyz objects. An unopened present can have instance ID zero, so check map membership and compare its value explicitly with false. Use the public rules and context only. Never infer an opponent from seat metadata or special-case a seed, board fixture or named player.

| Context field | How to use it |
| --- | --- |
| `connectivity` | Board topology. Treat it as read-only and key any topology cache by this object. |
| `vertexOwners`, `faceOwners` | Maps from vertex or face index to player ID. Absence means empty or unclaimed. |
| `mysteryBoxData` | Map of pentagon indices to their current box state, or `null` when unavailable. An explicit `false` marks an opened box. |
| `playerId`, `scores`, `players` | The acting player, current territory scores and player metadata, including each player's `lastPuckIndex`, `torpedoes` and `nextTurnPenalty`. |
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

On a fresh checkout run `npm ci` once. Run all commands from the project root. Replace the example ID with yours. The [single-bot runner](scripts/test_bot.mjs) loads only your entry and stock Hard. Each invocation saves four full games, with the same seed in both seats on Small and Medium, three moves per turn and a 100 ms decision target.

```sh
node scripts/test_bot.mjs astra-6-3-high shore-dev before
node scripts/test_bot.mjs astra-6-3-high shore-dev after
node scripts/test_bot.mjs astra-6-3-high shore-check validation
npm test -- --run --exclude '.worktrees/**'
```

Run the first command before editing and the second after the change. Use the validation seed only after choosing the candidate. For simultaneous changes, the coordinator runs the full suite once all modules are ready. Run `node --check src/game/bots/<id>.js` with your own filename and check the individual match results in the meantime. The runner exits unsuccessfully for any illegal decision. A fallback can hide a bot error in a game it wins.

Use only the files printed by these runs or the current tournament review index. Check for `config.version` of `2.0.3` and `config.ruleset` of `coastal-torpedoes-v1`. Earlier 2.0.1 builds allowed inland targets. A current torpedo event includes its path in `details.water`. Do not mix previous runs, archived logs or live matches into this evaluation. See [tournament instructions](TOURNAMENT.md) for paired comparisons.

1. **Start with the summary.** Use `config`, `players`, and `summary` to identify the map, seed, seats, scores, turn count, and termination reason. The runner scores `turn_cap` games by final territory. Track them separately so a long steal loop shows up in your results.
2. **Find the first consequential decision.** Read the saved `events` in ascending `id` order. Look at `PLACE`, `TAKEOVER`, `CAPTURE_LAND`, `MYSTERY_BOX`, `BOMB_TRIGGERED`, `PERISCOPE`, `SUBMARINE_CAPTURED`, `SILO_CAPTURED`, `NUKE_STRIKE`, `TORPEDO_STRIKE` and `GAME_OVER` together. Use `turn`, `playerIndex`, `targetIndex`, and `details` to explain the position. Check who gained protected land, whether a steal had a follow-up, and which move opened or closed a multi-tile region.
3. **Reproduce and test the fix.** Rerun the same seed and seats, or build a focused fixture around that position. Normalize out game IDs, timestamps, and decision times when checking determinism. Test the same position twice with fresh RNG instances seeded identically, and compare the decisions and input state.
4. **Measure the change.** Compare the old and new versions on the same paired seeds. Check wins, draws, territory, move times, illegal moves, and turn caps. Validate on fresh paired seeds before choosing a submission. Test at least one multiplayer or nonstandard move-budget setup for legality.

## Submit a bot

- Leave only the assigned module changed. Keep logs and temporary experiments out of the submission. A new, unregistered ID needs a corresponding entry in `BAKEOFF_ENTRANTS` in [StrategyRegistry.js](src/game/StrategyRegistry.js) before it appears in the game and CLI. The coordinator handles registration.
- Report the strategy ID, what changed, the concrete decision that motivated it, seeds, seats, wins, draws, losses, illegal choices, caps and mean decision time. Mention any unsupported settings. Keep a simpler version if the proposed change regresses in testing.
- Wait for the first tournament to finish before using those results to revise the policy. During revision, inspect only your supplied first-round games. Compare the same seats and seeds again, then test on separate games against fixed opponents.
