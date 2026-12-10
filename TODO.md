# Planned Improvements

- [x] **Compact Player Selection UI**
    - Combine color and player type selection into a single tile.
    - Clicking the tile opens a selection menu (16 colors + Human/AI Easy/AI Medium/AI Hard).
    - Display "AI" label on the tile if an AI type is selected.

- [x] **Game Log**
    - Implement a unique coordinate system for every vertex and tile (`P01`..`P12`, `H01`..`Hnn`, `V00`..`Vnn`).
    - Record every move (player, action, coordinate, result) in a log.
    - Display the log in the UI (toggleable scrollable drawer + JSON export).
    - **Analysis**: Dev-server log persistence (`logs/`) used to study games and train/improve AI strategy.

- [x] **AI Optimization**
    - Create `AI_STRATEGY.md` to define logic for Easy, Medium, and Hard levels.
    - Implement the strategies (`src/game/AIEngine.js`) with cached connectivity graphs, exact enclosure simulation, and time-boxed Monte Carlo rollouts on Hard.
    - **Deadlock / No-Moves Handling**: Detect when any player (human or AI) has no valid moves left, announce it clearly, and skip or end cleanly.

- [ ] **Project Structure**
    - Review project structure and consolidate duplicate folders (e.g., `images`, `music`).
