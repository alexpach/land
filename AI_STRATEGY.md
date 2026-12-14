# AI play in Land 2.0.3

Live matches and tournaments use the same strategy dispatcher. Each strategy receives a public snapshot and returns one choice. The game validates the choice, resolves captures and rewards, and calls the strategy again if moves remain. A launch uses the loaded silo or one torpedo and leaves the move budget unchanged.

## Decisions shared by the installed bots

The installed strategies can use suggestions from [SpecialStrategy.js](src/game/SpecialStrategy.js) or evaluate special moves themselves. Each bot has the same [move interface](HOWTO-BUILD-AI-PLAYER.md). A launch is a separate decision. Evaluate the position again after it resolves.

- Weigh the loss of friendly pucks against enemy pucks removed. Value enemy land and especially a loaded silo when choosing a tile. Keep a shot if the available targets are weak. Check whether a lower goal would immediately hand another player the win.
- Use the [shared present odds](src/game/Presents.js) for each unopened pentagon. A silo has a 35% chance, bonus moves 25%, a torpedo 15%, a penalty 15% and a bomb 10%. Weigh the bomb risk against nearby friendly and rival tiles. Only a silo transfers with land.
- Check the player's torpedo count after opening a present or catching a submarine. A present adds one shot without changing the submarine fleet. Save it if no target is worthwhile or the turn has just ended.
- Plan from the shore nearest your last placement. A new placement can change which body of water you can reach. Use `torpedoRoutes(ctx, ctx.playerId)` and score only the reachable shoreline pucks returned by `torpedoHits(ctx, routes, target)`. Count friendly losses as a cost. Inland pucks, open-water pucks and land are safe.
- Try to finish a visible submarine enclosure within the remaining moves. After a sighting expires, check reachable adjacent water. A sighting is historical evidence, not a guarantee.
- Look for loops that steal loaded silos. Exclude permanent fallout when counting captures and calculating the goal. Gray tiles remain in the physical graph for flood fill.
- A placement can close several regions at once. Apply the half-globe limit to each region separately. Use `simulateCaptures(...).capturedComponents` in order and stop after a component wins the game. Scoring only the faces touching a new puck can miss large captures.
- When very few corners remain or several rounds pass without a capture, look for an enclosure or extend a wall instead of repeating steals. On a sparse board, allow twice as many turns before intervening. When every corner around unclaimed playable tiles is occupied, check for a closing placement or steal, then pass if there is no productive follow-up. Interior damage gaps do not block a pass.

## Individual searches

Easy samples placements and sometimes finishes a nearby tile. Medium uses immediate captures, blocks and neighborhood scores. Hard checks multi-tile loops, steals and defensive replies, then compares candidate moves using rollouts.

Astra 6.3 is the default local AI. Tap a portrait in setup, choose **AI** and select the level for that seat. Each model name denotes a local policy. The game runs the code in the table without a remote model call.

Both Astra bots use [AstraSearch.js](src/game/AstraSearch.js) to find local loops and larger regions across the globe. They value possible enclosures by area, stolen land, moves needed and whether the region could win the game. They test candidate turns against the next player's reply and, in a duel, their own follow-up. Their simulations protect a rebuilt puck immediately if it touches friendly land. Each bot selects its own search settings and scoring method. Include the shared file when saving or comparing either policy.

With at least two moves left, both Astras check up to four blocking pucks per search position. They evaluate removing a blocker and replacing it on the same corner as a single plan. This keeps a capture in consideration even when the first move alone scores poorly. In play, each step still costs one move and the bot reevaluates after the first step.

| Strategy | How it evaluates choices |
| --- | --- |
| [Astra 6.3](src/game/bots/astra-6-3-high.js) | Checks for wins, silo transfers and dangerous rival loops. Searches for short bridges and weighs the rival's reply heavily when comparing large enclosures. |
| [Astra 6.2](src/game/bots/astra-6-2-high.js) | Considers a slightly wider set of turns than 6.3 and gives more weight to its own follow-up after a rival replies. |
| [Sol 6.2](src/game/bots/sol-6-2-high.js) | Checks for shots that open a same-turn capture. After a stalled opening, looks for uncontested walls. |
| [Terra 6.1](src/game/bots/terra-6-1-high.js) | Tests a small set of candidate turns against the fallout-adjusted goal. Discounts last-move steals that leave an empty corner. |
| [Luna 6](src/game/bots/luna-6-high.js) | Values loaded silos and short enclosures. Reserves defensive steals for bigger threats or an immediate rival win. |
| [Neon 4](src/game/bots/neon-4-high.js) | Checks whether claiming a tile protects a vulnerable blocker, weighs shots against immediate threats and looks for reachable submarine sightings. |
| [Neon Old](src/game/bots/neon-old.js) | The Neon 4 engine from 2.0.2. Checks forced captures and urgent blocks before sampling future play. |
| [Fable 5.2](src/game/bots/fable-5-2-high.js) | Searches turn sequences and looks farther along an opposing wall for a vulnerable puck that breaks an enclosure. |
| [Mythos 5.2](src/game/bots/mythos-5-2-high.js) | Evaluates next-turn threats and checks whether a vulnerable blocker can be protected before a large loop reopens. |
| [Sonnet 5.5](src/game/bots/sonnet-5-5-high.js) | Compares turns with opposing replies and discounts steals that serve no identified enclosure plan. |

## Fairness and testing

Each strategy receives copied ownership, player and sighting data, separate immutable board topology and the same validation rules. Seat random streams are separate from the game's rewards and submarine movement. Hidden positions and surfacing timers stay in [World.js](src/game/World.js). The decision budget is a performance target. Modules run as trusted JavaScript in the game process, so review new modules before installation.

The snapshot tells the acting bot how many moves remain. Several policies estimate a standard three-move reply and adjust for known penalties. Their forecasts can be less accurate with other turn settings. The engine always enforces the configured move count.

Run `npm test -- --run --exclude '.worktrees/**'`. Use `node scripts/test_bot.mjs astra-6-3-high shore-dev trial` to test one strategy against Hard. For a full comparison, follow [the tournament protocol](TOURNAMENT.md). Review only fresh games with the coastal ruleset. Record points, territory, turn limits, illegal choices and decision times. Changes in ranking describe performance against the field. Paired games against unchanged opponents measure progress across revisions.
