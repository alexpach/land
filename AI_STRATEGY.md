# AI play in Land 2.0

Live matches and tournaments use the same strategy dispatcher. Each strategy receives a public snapshot and returns one choice. The game validates the choice, resolves captures and rewards, and calls the strategy again if moves remain. A launch uses the loaded silo or one torpedo and leaves the move budget unchanged.

## Decisions shared by the installed bots

The installed strategies use the optional policy in [SpecialStrategy.js](src/game/SpecialStrategy.js). Custom bots may choose their own policy through the same [move interface](HOWTO-BUILD-AI-PLAYER.md).

- Weigh the loss of friendly pucks against enemy pucks removed. Value enemy land and especially a loaded silo when choosing a tile. Keep a shot if the available targets are weak. Check whether a lower goal would immediately hand another player the win.
- Score torpedoes using the occupied corner and its direct neighbors. Never credit a torpedo with destroying land.
- Try to finish a visible submarine enclosure within the remaining moves. After a sighting expires, check reachable adjacent water. A sighting is historical evidence, not a guarantee.
- Look for loops that steal loaded silos. Exclude permanent fallout when counting captures and calculating the goal. Gray tiles remain in the physical graph for flood fill.
- When very few corners remain, or a crowded board has stalled for several rounds, favor a completion over repeated steals. When every corner around unclaimed playable tiles is occupied, check for a closing placement or steal, then pass if there is no productive follow-up. Interior damage gaps do not block a pass.

## Individual searches

Easy samples placements and sometimes finishes a nearby tile. Medium uses immediate captures, blocks and neighborhood scores. Hard checks multi-tile loops, steals and defensive replies, then compares candidate moves using rollouts.

[Astra 6.3](src/game/bots/astra-6-3-high.js) is the default local AI. It compares single and adjacent tile enclosures within its remaining moves, including the cost of removing and replacing rival pucks. It checks for winning captures and silo transfers before spending a shot, values current periscope sightings, and uses Hard's rollout search when no immediate plan or special action takes priority. Astra 6.2 High remains a separate choice. Select a player, choose **AI**, then use **AI Level** to change the strategy for that seat.

## Fairness and testing

Each strategy receives copied ownership, player and sighting data, separate immutable board topology and the same validation rules. Seat random streams are separate from the game's rewards and submarine movement. Hidden positions and surfacing timers stay in [World.js](src/game/World.js). The decision budget is a performance target. Modules run as trusted JavaScript in the game process, so review new modules before installation.

Run `npm test -- --run` and use `npm run sim -- --players=hard,medium --games=2 --seed=42` for recorded matches. Review public sightings, captures, launches, score changes and any illegal choices in `logs/v2.0.0/`. Separate turn-limit results from games that reached a normal ending.
