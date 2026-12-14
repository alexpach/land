# Land 2.0.3 tournaments

See the [release standings](TOURNAMENT-RESULTS.md) for the latest eleven-bot league and the earlier comparisons. The game links to the [published standings](https://alexpach.github.io/land/results/) from **AI Tournament**. Rankings from tournaments you run in the browser stay separate.

The later [Astra rematch](ASTRA-DUEL.md) compares the two revised strategies against each other and against their original opponents. Each Astra policy hash includes its shared planner when imported.

The [next Astra training round](ASTRA-TRAINING.md) tests ideas from Neon, Mythos and Fable, then compares both updated bots against the same three opponents and each other.

Use **AI Tournament** on the title screen for a local round robin. Select at least two installed strategies, a map, moves per turn, a base seed and the number of seed pairs. Each pair gives each player one start. For N entrants and K seed pairs, a single map produces N × (N − 1) × K games. Export the result JSON after play.

## Run from the project root

```sh
npm run sim -- --preset=bakeoff --map=Small --moves=3 --seed=practice --seed-pairs=2 --tag=practice-small
npm run sim -- --round-robin --players=hard,astra-6-3-high --map=Medium --moves=3 --seed=practice --seed-pairs=2 --tag=practice-medium
```

The preset includes the installed model bots and stock Hard. Check the printed entrants. Unavailable modules can be skipped by the CLI. For one module under development, follow [the bot guide](HOWTO-BUILD-AI-PLAYER.md). A custom series with `--games` rotates seats while changing the seed. Round robin holds the seed constant across each swap.

## Run the 1,100-game league

```sh
node scripts/benchmark_bots.mjs land-203-neon --league-1100
node scripts/review_league.mjs land-203-neon
```

The league includes Hard and all ten installed model bots. Neon 4 (`neon-4-high`) uses the new strategy. Neon Old (`neon-old`) preserves the previous Neon 4 strategy. Each of 55 matchups uses five fresh seeds on Small and five on Medium. Each seed is played from both seats. That gives each bot 20 games against each rival and 200 games overall. The league uses three moves per turn and a 100 ms decision target.

Run names determine the seeds. Use a fresh name for a new league. To reproduce this one, use the commands above in a clean checkout of [v2.0.3](https://github.com/alexpach/land/tree/v2.0.3). The runner saves frozen sources, the schedule, full JSON recordings and results under `logs/v2.0.3/land-203-neon/`.

## Run a 1,000-game league

For the original 2.0.2 strategies and logs, use [commit 0cd4654](https://github.com/alexpach/land/tree/0cd4654). On 2.0.3 the same option omits Neon Old and uses the current Neon 4.

```sh
node scripts/benchmark_bots.mjs land-202-two-move --league-1000
node scripts/review_league.mjs land-202-two-move
```

The run name determines the seeds and the initial pairing order. Use a new name for fresh games. To replay the published schedule, use the name above in a checkout without that run directory. The runner saves a frozen copy of the game, 1,000 JSON recordings, a manifest and the standings under `logs/v2.0.2/land-202-two-move/`.

For the earlier league, use `land-202-dec14` at [commit d708dd6](https://github.com/alexpach/land/tree/d708dd6). To check the effect of the two-move search, use the new schedule on that earlier commit in a separate checkout. Compare the 200 games involving Astra 6.3 by seed, map and seat. The other nine bots and the game engine are identical in both versions.

All ten entrants play once per round in 100 rounds alternating between Small and Medium. Each matchup uses a fresh seed and swaps seats for a second game. Every bot plays 100 games per map and starts 50 of them. The first 99 rounds give each pairing 22 games. The last round adds two games against one opponent per bot. All 1,000 games count toward the standings. Use the separate comparison mode below to evaluate changes against fixed opponents.

## Freeze and run a full comparison

From the root, run the first two commands when all initial submissions are ready. Review only the league games. After the revisions are complete, use a second, unused run name for the next two commands. Compare the results last.

```sh
node scripts/benchmark_bots.mjs round-one neon-4-high
node scripts/review_league.mjs round-one
node scripts/benchmark_bots.mjs round-two neon-4-high
node scripts/review_league.mjs round-two
node scripts/compare_bots.mjs round-one round-two
```

The [runner](scripts/benchmark_bots.mjs) freezes the engine and installed roster in a new folder under `logs/v2.0.3/`. It uses stock Hard and any listed extra IDs as fixed controls. The example keeps Neon unchanged. With eleven entrants and two controls, each round runs 440 league games and 288 validation games. The league uses two seed pairs per matchup on each map. Validation uses four different seed pairs per map against each control. Both use three moves per turn and the same 100 ms target. Multiple workers share the machine, so timings are indicative.

The run folder includes `manifest.json` with code hashes and exact log paths, full per-game recordings, `league.json` and `validation.json`. The two controls play more validation games than individual entrants. Compare the candidates' rates against the same controls, never the pooled control ranks. Keep the validation files closed until both versions are frozen. Check that the control code and schedule match. The runner reports any illegal decisions with a nonzero exit status.

The [review tool](scripts/review_league.mjs) reads only the league files. It checks the game count and ruleset and writes a per-strategy index in the run's `review/` directory. Each row links a game to the seat, opponent, score, first capture and actions. A steal without a replacement may be a useful block. Read the next turn before deciding whether to change that behavior.

The [comparison tool](scripts/compare_bots.mjs) checks all game logs against the two manifests, verifies that schedules, controls and shared code match, and prints point changes for the two groups separately. Its `changed` flag compares source hashes. A policy left unchanged can still move up or down the league table as its rivals change.

## Compare revisions

1. Freeze the code and roster for each round. Preserve each revision, the rule version, the actual seeds, player order, map, moves per turn and decision budget. Use a distinct run directory or manifest. Exclude pre-2.0.1 files and earlier 2.0.1 games played before the coastal targeting change.
2. Play both seat orders on Small and Medium. Give each entrant identical development conditions. Engine randomness is separate from each seat's decision stream. Even with matching seeds, different choices change which player receives a reward.
3. Use the first tournament to find decisions to improve. Inspect the full event logs, including lost territory, unproductive steals, missed captures, friendly losses and illegal fallbacks. Preserve hidden information boundaries.
4. Run the revised field on the same schedule. Score one point per win, half per draw and zero per loss. Sort by points, then mean territory, wins, fewer losses and strategy ID. Count turn caps separately. A game reaching the cap is scored by territory.
5. All players cannot gain points together in a fixed round robin. Also compare the frozen and revised policies against unchanged opponents on separate paired seeds. Keep validation games out of tuning. Report losses and ties alongside gains. A finite set of games can show direction without proving general superiority.

## Read the evidence

The CLI writes full JSON records under `logs/v2.0.3/` unless `--no-save` is supplied. Check `config.version` and `config.ruleset` for 2.0.3 and `coastal-torpedoes-v1`. Then inspect `config.seed`, `config.mapSize`, `config.maxMoves`, `players` and the label. The resolved seed for a text base such as practice begins at practice-1. Match each side by strategy ID, since seats swap. Review `summary.illegalMovesByPlayer` and `summary.isTurnCapped`. The UI's tournament summary and individual game logs serve different purposes. Keep exact match paths when evaluating a cohort.
