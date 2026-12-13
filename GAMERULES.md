# The Game of Land 2.0

Surround tiles on a globe with your pucks. Each tile you own scores one point. The **Goal** on screen shows the score needed to win.

## Taking a turn

Choose 2 to 8 human or AI players. In match setup, select 1 to 6 moves per turn, normally 3. Drag the globe to rotate and scroll or pinch to zoom. Switch to **MAP** for a flat view and drag to pan. **LOG** shows moves and periscope sightings and lets you download the game as JSON.

- **Place** a puck on an empty corner for one move. Tap it again this turn to undo if it touches none of your land.
- **Steal** a vulnerable opponent puck for one move. The corner becomes empty. Placing your own puck there costs another move. A puck touching any of its owner's land is protected from stealing.
- **Launch** a loaded silo or an earned torpedo for free during your turn. Fire before spending your last move, since that ends your turn automatically. Press **CANCEL** or Escape before picking a target to keep the shot.

## Claiming territory

Two adjacent friendly pucks form a wall along their shared edge. Close a loop around a region strictly smaller than half the globe to claim every playable tile and its corners inside. This works for a single tile or a whole territory, even enemy land. Smaller enclosures resolve first. Capturing enemy land takes its point and any loaded silo on it.

Player-colored borders mark ownership. Sand borders the water. Groves grow into hills and snowcapped peaks as more of your tiles connect. These decorations have no effect on scoring.

## Presents and silos

The 12 pentagons each start with a present. Opening one by capture gives one of four results.

- **Bonus** adds 1, 2 or 3 moves immediately.
- **Penalty** removes 1 or 2 moves. Unused penalties carry forward, leaving at least one move at the start of a turn.
- **Bomb** clears the pentagon's pucks and unclaims the tile and its neighbors, destroying any silos there.
- **Silo** replaces the present on that tile. Keep it for later or click the silo and then any tile on either view. If someone takes the silo tile before launch, they get the shot. After launch the silo disappears.

A nuke removes every puck touching its target, including protected and friendly pucks. The target turns **permanently gray and neutral**. Its former owner loses one point. Neighboring land keeps its owner, and shared corners can be used again. A present, silo or submarine on the target is lost without awarding a prize. Landing another shot there cannot reduce the goal again.

## Hunting submarines

One neutral submarine starts in the ocean for each player. After **each player's turn**, each submarine moves one edge to an available blue tile or stays put if trapped. No two can share a tile. Land, fallout and presents block travel. Pucks on the water's corners do not.

Every 3 to 5 turns each submarine shows its periscope for one turn. Check the log for the last sighting. Two turns later, that submarine can be at most two water edges away. Surround its tile, even inside a larger loop, to catch it whether visible or submerged. Each catch permanently removes that submarine and earns one torpedo.

Choose **TORPEDO** and click any occupied corner. The target and all pucks one edge away disappear, including friendly and protected pucks. Land, scores and silos stay intact.

## Winning

The goal is `floor((total tiles - gray tiles) / player count) + 1`. A new fallout tile immediately changes the number of playable tiles and can end the game. For example, on a 42-tile globe with two players, the first gray tile lowers the goal from 22 to 21.

Once all corners around unclaimed playable tiles are occupied, **PASS** becomes available. Empty corners inside land or along fallout can still be used. A yellow ring marks a suggested capture. Steal a marked enemy puck, then place yours on that corner. A player with no useful move or launch skips automatically. When all playable land is claimed, no capture or launch remains, or everyone passes in succession, the highest score wins. Equal leading scores result in a draw.

Copyright &copy; 2025 Alex Pachikov. All rights reserved.
