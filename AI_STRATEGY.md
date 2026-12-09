# AI Strategy & Logic

This document outlines the improved logic and algorithms for the AI players in the Land Game. The goal is to move from random behavior to strategic, challenging gameplay.

## Core Concepts

### 1. Game State Representation
To make efficient decisions, the AI needs a clear view of the board:
-   **Vertex Graph**: Adjacency list of vertices.
-   **Face Graph**: Which vertices belong to which face (land).
-   **Ownership Map**: Current owner of each vertex.
-   **Vulnerability Map**: Which of the opponent's pucks are vulnerable (not connected to their land).

### 2. Move Evaluation (Scoring)
Each potential move (placing a puck) will be assigned a score based on several factors:
-   **Capture Potential**: Does this move complete a face (capture land)? (+High)
-   **Defense**: Does this move block an opponent from completing a face? (+Medium)
-   **Connectivity**: Is this vertex adjacent to existing owned vertices/land? (+Low)
-   **Threat**: Does this move place a puck that is immediately vulnerable to capture? (-High)
-   **Aggression**: Does this move capture an opponent's vulnerable puck? (+Medium)

## Difficulty Levels

### Level 1: Easy (The Novice)
*Behavior: Random with basic sanity checks.*
-   **Logic**:
    -   Identify all valid moves (unoccupied vertices).
    -   Filter out moves that are "suicidal" (placing a puck that can be immediately removed by the opponent), unless no other moves exist.
    -   Pick a random move from the remaining set.
-   **Goal**: Be unpredictable but not completely incompetent.

### Level 2: Medium (The Tactician)
*Behavior: Greedy and Opportunistic.*
-   **Logic**:
    -   **Priority 1 (Capture)**: If a move results in capturing a land (completing a face), take it immediately.
    -   **Priority 2 (Steal)**: If an opponent has a vulnerable puck, remove it.
    -   **Priority 3 (Expand)**: Choose a move that is adjacent to currently owned vertices or land.
    -   **Priority 4 (Block)**: If an opponent is 1 move away from capturing a land, take that spot.
    -   **Fallback**: Random valid move.
-   **Goal**: Punish mistakes and expand territory efficiently.

### Level 3: Hard (The Strategist)
*Behavior: Forward-thinking and Aggressive.*
-   **Logic**:
    -   **Minimax / Lookahead**: Simulate 1-2 turns ahead (Depth 2).
        -   *Note: Due to the high branching factor (many vertices), we may need to limit the search space to "relevant" vertices (those near existing activity).*
    -   **Evaluation Function**:
        -   `Score = (My Land * 100) + (My Pucks * 10) + (My Connected Components * -5) - (Opponent Land * 100) ...`
    -   **Strategic Goals**:
        -   **Connectivity**: Prioritize moves that connect separate groups of pucks to form a defensible network.
        -   **Trapping**: Place pucks that force the opponent to respond, controlling the flow of the game.
        -   **Sacrifice**: Occasionally sacrifice a puck if it leads to a double capture next turn.
-   **Goal**: Dominate the board through superior positioning and long-term planning.

## Technical Implementation Plan

1.  **Data Structures**:
    -   Pre-calculate `Vertex -> Neighbor Vertices` and `Vertex -> Parent Faces` maps for O(1) lookups.
2.  **Simulation Engine**:
    -   Create a lightweight `GameState` clone function to simulate moves without affecting the actual render.
3.  **Optimization**:
    -   Use a "dirty rect" approach: only re-evaluate areas of the board where changes occurred.
    -   Limit Hard AI thinking time (e.g., max 2 seconds) using iterative deepening or time-boxed search.
