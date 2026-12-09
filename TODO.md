# Planned Improvements

- [x] **Compact Player Selection UI**
    - Combine color and player type selection into a single tile.
    - Clicking the tile opens a selection menu (16 colors + Human/AI Easy/AI Medium/AI Hard).
    - Display "AI" label on the tile if an AI type is selected.

- [ ] **Game Log**
    - Implement a unique coordinate system for every vertex and tile (e.g., using Goldberg coordinates or a consistent indexing scheme).
    - Record every move (player, action, coordinate, result) in a log.
    - Display the log in the UI (scrollable list).
    - **Analysis**: Use game logs to train/improve AI strategy (future scope).

- [ ] **AI Optimization**
    - Create `AI_STRATEGY.md` to define logic for Easy, Medium, and Hard levels.
    - Implement the strategies defined in the document.
    - Optimize performance (e.g., caching connectivity graphs).
    - **AI Fallback/Help**: Detect when AI is stuck (no valid moves or taking too long) and prompt the user to make a move for it.

- [ ] **Project Structure**
    - Review project structure and consolidate duplicate folders (e.g., `images`, `music`).
