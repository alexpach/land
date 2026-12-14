# Changelog

## [2.0.3] - 2026-12-14
- Choose Neon 4 for the new engine or Neon Old for the previous one. Saved Neon 4 seats use the new engine.
- Neon 4 checks whether it can protect a blocking puck by claiming nearby land. It also considers submarine sightings and shots that open a capture.
- Both engines competed in the 1,100-game league. Open AI Tournament to see the standings and download every score.

## [2.0.2] - 2026-12-13
- The title globe stays centered on the setup panel when you rotate an iPhone or fold and unfold an iPhone Duo.
- Player cards and the Add Human and Add AI buttons share a responsive grid. The music note stays beside its label.
- AI players use their model name and version throughout the game, including tournament standings. Saved lineups still work.
- On iPhone, selected music starts during the first tap and can resume after Safari interrupts playback.
- Astra 6.3 now checks the same two-move captures as Astra 6.2. It can remove a blocking puck and replace it to close a loop.
- Open AI Tournament to see the latest published league standings and how the change affected Astra 6.3.

## [2.0.1] - 2026-12-13
- Presents now award a silo 35% of the time, bonus moves 25%, a torpedo 15%, a penalty 15% and a bomb 10%. Bots use the same odds for planning.
- Enter human names on player cards. Add a human or a random AI model separately, and remove individual players. Five robot portraits distinguish AI seats.
- Spin the title planet by dragging. The globe now has more wildlife, gentler waves, detailed presents and silos, and periscopes with brief ripples.
- Torpedoes follow connected water from the shore nearest your last placement. Only reachable shore pucks take damage. The globe, map and bots use the same routes.
- PASS appears only when you can use it.
- The lineup cookie remembers human names, colors and bots. MENU pauses play until you resume or confirm a new game.
- Game logs and tournament exports identify the coastal rules. Tournament summaries now count silo awards separately from torpedo gifts.
- Authors can test an individual bot against Hard and compare two frozen lineups with paired games on Small and Medium.
- Eight model bots were revised after a fresh round robin. Their changes cover multi-tile captures, defensive walls, opening stalls and the cost of stealing a puck. The default remains Astra 6.3.
- Both Astra bots now plan larger enclosures across the globe, anticipate rival replies and recognize protected pucks when rebuilding a shoreline.
- A single tap places one puck. Dragging or pinching the globe leaves your move untouched.

## [2.0.0] - 2026-12-12
- **Silos and fallout**. A present can leave a loaded silo on its tile. Capture it from a rival or fire it once. Gray fallout permanently reduces the number of playable tiles.
- **Submarines**. Track periscopes and surround a submarine to earn a targeted torpedo. Torpedoes clear connected pucks one edge from impact and leave land intact.
- **Connected terrain**. Beaches, groves, hills and snowy peaks grow across shared borders. The original Press Start 2P font is bundled for offline play.
- **Bot decisions**. All strategies use the same public information, action checks and pass rules. Live and tournament games share the new mechanics.
- **Recordings**. Game logs include the version, periscope sightings, captures, launches and final goal. Local logs are grouped by version.

## [1.3.0] - 2026-12-12
- **Pluggable AI Bot Roster & Bakeoff Entrants**: Added a dynamic `StrategyRegistry` with automatic Vite bot discovery (`src/game/bots/`), state isolation, and strict illegal-move enforcement, plus 8 selectable AI bakeoff entrants (`Astra 6.2 High`, `Fable 5.2 High`, `GPT-6 Luna High`, `Mythos 5.2 High`, `Neon 4 High`, `Sol 6.2 High`, `Sonnet 5.5 High`, and `Terra 6.1 High`).
- **In-Browser AI Tournament Mode**: Added a **Tournament** button and modal on the start screen backed by a Web Worker (`TournamentEngine` + `tournamentWorker`) to run deterministic, seeded round-robin AI tournaments with live progress and standings right in the browser.
- **CLI Tournament Runner & Bot Authoring Guide**: Refactored `npm run sim` (`scripts/run_ai_tournament.mjs`) to share the seeded `TournamentEngine` with the browser UI and added `HOWTO-BUILD-AI-PLAYER.md` documenting how to build and register custom AI strategies.

## [1.2.0] - 2026-12-12
- **Stronger Hard AI & Tournament Runner**: Upgraded Hard AI with 2-move global hollow-ring detection, vulnerable-blocker ring-shatter defense, and mid-game steal-to-close multi-tile combos; added `npm run sim` headless AI tournament harness for benchmarking matchups.
- **2D Ortelius Map Overhaul**: Added oblique up/down + left/right panning, smooth geodesic edge subdivision, and exact polar-cap rendering so tiles near the North and South Poles fit flush to the oval border with zero cropping gaps.
- **Cinematic 3-Stage Torpedo & Slower Nuke FX**: Torpedoes now announce first, glide visibly across the ocean with wake bubbles (on both 3D Globe and 2D Map), and detonate with a slower splash; Nuke and Bomb mushroom clouds and shockwaves are slower and clearer.
- **Negative-Move Penalty Carryover**: Rolling `-1` or `-2` moves when you have no moves left in your current turn now carries the remaining penalty over to your next turn.
- **Present-Box Mystery Boxes**: Redesigned Mystery Boxes in 3D and 2D as red-and-gold wrapped present boxes with a larger, high-contrast `?` medallion.
- **Move Glows & Input-Lock Fixes**: Added subtle player-colored move glows for both human and AI turns that clear cleanly after each turn (and on undo/takeover/blasts), and fixed a bug that allowed clicking during an AI turn to place the AI's puck.
- **Clean Majority-Win Cutoff**: Captures now resolve smallest enclosed region first and stop immediately upon reaching majority win instead of sweeping the remaining back hemisphere.

## [1.1.0] - 2026-12-10
- **Ortelius Oval 2D Map View**: Toggle anytime between the 3D Globe and an interactive flat Ortelius Oval projection map (drag horizontally to shift the central meridian).
- **Strategic AI Overhaul**: Rebuilt Easy, Medium, and Hard AI opponents using cached sphere adjacency graphs, exact flood-fill enclosure simulation, and time-boxed Monte Carlo rollout search on Hard.
- **New Mystery Box Surprises**: Added Negative Moves (-1 or -2 moves), Torpedoes (underwater strike destroying a random opponent puck), and saveable Nukes (store Nukes in your inventory and launch at any tile on any of your turns).
- **Deadlock Prevention**: Automatically detects when a player has no legal moves left, clearly announces it, and skips or concludes the match cleanly (plus a Pass button on full boards).
- **Game Log & JSON Export**: Added a toggleable in-game Log drawer with readable tile/vertex coordinates (`P01`, `H14`, `V042`) and one-click JSON download.
- **Subtle AI Move Glow**: Added a soft surface glow highlighting the AI's previous turn moves on both the 3D Globe and 2D Map.
- **Compact Player Setup**: Combined player color and Human/AI difficulty selection into clickable tiles with 16 colors.
- **Updated Rules & Modular Engine**: Refreshed Game Rules to cover multi-tile enclosures, new Mystery Box rewards, and 2D Map controls; extracted core rules, AI, and UI into modular tested components.

## [1.0.5] - 2025-11-30
- **Changes Page**: Added a new `/changes` page to view the changelog in-game. Linked from the version number.
- **Deployment Fix**: Fixed issue where `rules` and `changes` pages were 404ing on production by ensuring they are copied to the build folder.

## [1.0.4] - 2025-11-30
- **Game Over Screen**: Improved UI to be non-blocking, allowing map exploration after winning. Added a "Main Menu" button.
- **Fixes**: Fixed broken links by ensuring relative paths are used correctly.
- **Music**: Simplified music options to only include working tracks.

## [1.0.3] - 2025-11-27
- **Deployment Fix**: Fixed music playback on GitHub Pages by ensuring assets are correctly copied to the build folder and using relative paths.

## [1.0.2] - 2025-11-27
- **Main Menu**: Added hamburger menu button to game screen for quick return to start.
- **Visual Polish**: Fixed start screen layout, button alignments, and dropdown styling.
- **Navigation**: Fixed routing issues for Rules page.
- **Bug Fixes**: Fixed Mute button appearing when no music is selected.

## [1.0.1] - 2025-11-26
- **Game Rules Screen**: Added a dedicated rules page with a pixel-art book icon link.
- **Random Music**: Added "Random (Loop)" option with dynamic tempo variation.
- **UI Refinements**: Improved start screen layout (top-aligned buttons) and standardized button sizes.
- **Visuals**: Enhanced Mystery Box visuals with darker/deeper debossed text.
- **Refined Mobile Experience**: Reduced camera rotation speed and improved UI padding on small screens.
- **Cleanup**: Removed unused MIDI files and updated audio controller.

## [1.0.0] - 2025-11-26
- **Compact Start Screen**: Redesigned start screen with grouped inputs and dynamic player count buttons.
- **Input Lock**: Implemented input lock during turn switches to prevent accidental moves.
- **Crash Fix**: Resolved crash in camera rotation logic.

## [0.9.0] - 2025-11-25
- **Touch Interaction**: Added support for tap-to-place and drag-to-rotate on mobile devices.
- **Mobile Responsiveness**: Fixed broken layout on mobile screens and added safe area support.

## [0.8.0] - 2025-11-25
- **Undo Fix**: Fixed bug where players could undo moves on claimed land.
- **Auto-Rotate Fix**: Resolved issues with auto-rotation logic.

## [0.7.0] - 2025-11-24
- **Documentation**: Added README demo link, Copyright info, and Game Rules.
- **Deployment**: Setup GitHub Pages deployment.

## [0.6.0] - 2025-11-23
- **Starfield**: Implemented dynamic starfield background.
- **Bomb Logic**: Fixed bomb color reset and unclaim logic.

## [0.5.0] - 2025-11-23
- **Music Integration**: Added background music with mute toggle and dynamic selection.
- **Mystery Box Visuals**: Refined mystery box appearance (debossed text).

## [0.4.0] - 2025-11-22
- **Mystery Box**: Introduced Mystery Boxes with "Bomb" and "Extra Turn" effects.
- **Turn Logic**: Implemented turn switching and move limits.

## [0.3.0] - 2025-11-21
- **Game Loop**: Established core game loop (placing pucks, capturing territories).
- **Camera Control**: Added camera rotation and zoom.

## [0.2.0] - 2025-11-20
- **Geometry**: Implemented Goldberg Polyhedron geometry generation.
- **Rendering**: Basic Three.js scene setup with lighting.

## [0.1.0] - 2025-11-19
- **Initial Commit**: Project scaffolding with Vite and Three.js.
