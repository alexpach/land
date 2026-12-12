/**
 * Browser / Vite-only entrant auto-registration module.
 * Uses an unconditional `import.meta.glob` so Vite reliably rewrites it at
 * build time into static imports for every installed module in `src/game/bots/`.
 * Imported by both `src/main.js` and `src/game/tournamentWorker.js`.
 */

import { registerDiscoveredBotModules } from './StrategyRegistry.js';

const installedBotModules = import.meta.glob('./bots/*.js', { eager: true });

export const installedBotCount = registerDiscoveredBotModules(installedBotModules);
