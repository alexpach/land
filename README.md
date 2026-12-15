# Game of Land

<img width="1232" height="799" alt="image" src="https://github.com/user-attachments/assets/2f4c00bf-47fd-4f89-8f08-2bb3124568ad" />

[Play Land](https://alexpach.github.io/land/) · [Game rules](GAMERULES.md) · [Build a bot](HOWTO-BUILD-AI-PLAYER.md) · [Tournaments](TOURNAMENT.md) · [Results](TOURNAMENT-RESULTS.md) · [Changes](CHANGES.md)

Land is a turn-based Three.js game for 2 to 8 human or computer players. Place pucks at corners of a globe, enclose tiles and take territory from rivals. Each claimed tile counts once. The goal changes as gray fallout removes tiles from play.

## Start playing

Choose a map, 1 to 6 moves per turn and a soundtrack. Add a human or a random AI, then tap a portrait to change the color, player type or AI level. Astra 6.3 is the default AI. Select Neon 4 for the new engine or Neon Old for the one used in 2.0.2. The browser saves the lineup in a cookie for up to a year. Each AI is a local JavaScript strategy. No model service is needed to play.

- Drag to rotate, scroll or pinch to zoom, and switch between **MAP** and **GLOBE**. Use **MENU** to pause, read the rules or resume.
- Spend one move to place a puck or remove a vulnerable rival puck. Form closed walls to claim territory, presents and any submarine inside. Enclosed interior pucks remain in play when hidden.
- Launch a silo or torpedo for free before your last move. Silos transfer with their land. A torpedo follows water from the shore nearest your last placement. Only reachable shore pucks can take damage.
- Use **LOG** to inspect moves and periscope sightings or export a full game. **PASS** appears when every corner around unclaimed playable tiles is filled and you are free to act.

See [the complete rules](GAMERULES.md) for rewards, fallout, the winning threshold and endgame examples. The [in-game rules](rules/index.html) are also available from setup.

## Run locally

Use a recent Node.js release with JSON import attributes and npm. From the project root run the following commands on a fresh checkout.

```sh
npm ci
npm run dev
```

Open the printed Vite URL under `/land/`. Run the tests and build the static site in `dist/` with the following commands.

```sh
npm test -- --run --exclude '.worktrees/**'
npm run build
npm run preview
```

## Play and evaluate bots

Choose **AI Tournament** for a browser round robin. The [strategy guide](AI_STRATEGY.md) describes the shared public snapshot and bot policies. Use the [author guide](HOWTO-BUILD-AI-PLAYER.md) to build a strategy, then see [tournament instructions](TOURNAMENT.md) to reproduce a comparison. Local CLI and dev-server recordings go under `logs/v2.0.3/`. Choose fresh records with `config.ruleset` equal to `coastal-torpedoes-v1`. Older 2.0.1 games may have different targeting rules.

## Title screen and music

Drag the title globe to spin the fixed four-player [demo world](src/game/DemoWorld.js). Open `/land/?demo=1` to orbit and zoom without menus. Add `&angle=14` to freeze the globe and wildlife or use `?angle=14` on the title screen. A match starts on a fresh board.

The music note beside Music opens the [music debugger](music/). See [track credits](music/CREDITS.md) for sources.

Copyright &copy; 2026 Alex Pachikov. All rights reserved.
