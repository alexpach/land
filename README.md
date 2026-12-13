# Land

A 3D strategy game played on a spherical world.

[**Play Demo**](https://alexpach.github.io/land/)

## Title screen and screenshots

The title screen uses a fixed four-player [demo world](src/game/DemoWorld.js). Open [the full globe](./?demo=1) from a running copy of the game to orbit and zoom without menus. Add `&angle=14` to freeze the globe and wildlife at the opening angle, or set another longitude in degrees. Use `?angle=14` on its own to freeze the title screen. Starting a match generates a fresh board.

The music note beside Music opens the [music debugger](music/). See [music credits](music/CREDITS.md) for track sources.

## Overview

"Land" is a turn-based strategy game where players compete to capture territory on a Goldberg Polyhedron (a sphere made of hexagons and pentagons). Players place "pucks" on the vertices of the grid to surround and capture tiles.

## Controls

*   **Rotate World**: Click and drag anywhere on the background or sphere.
*   **Zoom**: Scroll wheel or pinch.
*   **Place Puck**: Click on a vertex (grid intersection).
*   **Interact**: Click buttons in the UI to start game, mute music, etc.

## Features

*   **3D World**: A fully rotatable, interactive spherical grid.
*   **Procedural Geometry**: Custom Goldberg Polyhedron generation.
*   **Interactive Grid**: Clickable vertices and reactive tiles.
*   **Dynamic Visuals**: Integrated grid lines, 3D node structures, and Starfield background.
*   **Retro Audio**: 8-bit style background music with mute control.

## Tech Stack

*   **Engine**: Three.js
*   **Build Tool**: Vite
*   **UI**: lil-gui

## Setup

1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Run development server:
    ```bash
    npm run dev
    ```
\n\n---\nCopyright &copy; 2025 Alex Pachikov. All rights reserved.
