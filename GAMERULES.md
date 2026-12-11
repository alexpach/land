# Game Rules: The Game of Land

## Objective
Capture the most territory on the sphere by surrounding tiles (hexagons and pentagons) with your color. The first player to capture a majority of the tiles wins!

## Players
*   **2–8 Players** (Configurable: Human or AI Easy / Medium / Hard)
*   Each player is assigned a unique color.

## Views & Controls
*   **3D Globe / Ortelius Oval 2D Map**: Toggle between the interactive 3D globe and a flat **Ortelius Oval** projection map at any time using the **MAP / GLOBE** button. On the 2D map, drag left/right or up/down to pan across the globe.
*   **Game Log**: Click **LOG** to view the move history with tile/vertex coordinates (`P01`, `H14`, `V042`) or export the game as JSON.

## Gameplay Loop

### Turns
The game is played in turns. On each turn, a player has a limited number of **Moves** (configurable from 1 to 9, default is **3**).

### Actions
On your turn, you can perform the following actions, each costing **1 Move**:

1.  **Place a Puck**:
    *   Click on an empty vertex (corner of a tile) to place a puck of your color.
    *   **Undo**: You can click on a puck you placed *this turn* (if it has not yet claimed land) to remove it and refund the move cost.

2.  **Steal a Puck**:
    *   You can remove an opponent's puck if it is **Vulnerable**.
    *   **Vulnerable**: A puck is vulnerable if it is **NOT** connected to any captured land (tile) owned by that opponent.
    *   If a puck is adjacent to at least one tile owned by its owner, it is **Protected** and cannot be stolen.

### Capturing Territory (Single Tiles & Multi-Tile Loops)
*   **Surround to Capture**: Any edge between two adjacent pucks of your color acts as a wall. Whenever your walls **completely enclose a region smaller than half of the globe**, **every tile inside that enclosed loop is captured at once**—whether it is a single tile or a giant multi-tile pocket!
*   **Effect**:
    *   Every enclosed tile turns into the capturing player's color.
    *   **All pucks** inside/on the enclosed tiles become owned by the capturing player (even if previously owned by an opponent).
    *   If an enclosed tile was previously owned by another player, it is **stolen** from them (their score decreases, yours increases).

## Special Mechanics: Mystery Boxes
Pentagons (the 12 special tiles on the sphere) contain **Mystery Boxes**. Capture a pentagon to open its surprise!

*   **Bonus Moves (+1, +2, or +3 Moves)**: Gain extra moves on your current turn.
*   **Negative Moves (-1 or -2 Moves)**: Lose moves on your current turn—if you don't have enough moves left this turn, the remaining penalty carries over to your next turn!
*   **BOMB!**: Detonates right on the pentagon—all pucks on that pentagon blow away, and any land relying on them becomes unclaimed.
*   **NUKE!**: Adds a Nuke to your inventory! You can **save it across turns** and launch it on any of your turns by clicking the **NUKE** button, then clicking **any tile** on the 3D globe or 2D Ortelius map to obliterate it and unclaim adjacent tiles (press `ESC` or click **CANCEL NUKE** to disarm).
*   **TORPEDO!**: An underwater strike that locks onto and destroys a **random puck** belonging to another player (and unclaims any land that relied on it).

## Deadlock Prevention & Winning Conditions
*   **No Valid Moves**: If a player has no legal moves left on their turn, the game announces that the player has no more moves and skips to the next player. On a full board, human players can also use **PASS** if they have no productive move.
*   The game ends when:
    1.  **Majority Rule**: A player reaches `Floor(Total Tiles / Player Count) + 1` captured tiles.
    2.  **Full Board / All Tiles Claimed**: All tiles are claimed, or all vertices are filled and no player can steal a puck to complete a land (or all players consecutively have no moves). The player with the highest score wins (ties result in a Draw).

---
Copyright &copy; 2025 Alex Pachikov. All rights reserved.
