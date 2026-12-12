/**
 * Shared AI Strategy Registry & Move Dispatcher for The Game of Land.
 *
 * Browser-safe (zero Node fs/path imports). Auto-discovers installed bakeoff
 * entrant modules under `src/game/bots/*.js` via Vite's `import.meta.glob`
 * while keeping unfinished entrants out of the selectable roster until their
 * real modules exist and export a synchronous `chooseMove(context)` function.
 */

import { chooseAIMove } from './AIEngine.js';
import { getPlayerValidMoves, isPuckProtected } from './GameEngine.js';

export const DEFAULT_BOT_BUDGET_MS = 100;

export const BUILTIN_STRATEGIES = Object.freeze([
    { id: 'easy', name: 'AI - Easy', shortName: 'EASY', kind: 'builtin', defaultInTournament: false },
    { id: 'medium', name: 'AI - Medium', shortName: 'MED', kind: 'builtin', defaultInTournament: false },
    { id: 'hard', name: 'Hard (Baseline)', shortName: 'HARD', kind: 'builtin', defaultInTournament: true }
]);

export const BAKEOFF_ENTRANTS = Object.freeze([
    { id: 'sol-6-2-high', name: 'Sol 6.2 High', shortName: 'SOL', modulePath: './bots/sol-6-2-high.js', kind: 'model' },
    { id: 'astra-6-2-high', name: 'Astra 6.2 High', shortName: 'AST', modulePath: './bots/astra-6-2-high.js', kind: 'model' },
    { id: 'neon-4-high', name: 'Neon 4 High', shortName: 'NEO', modulePath: './bots/neon-4-high.js', kind: 'model' },
    { id: 'fable-5-2-high', name: 'Fable 5.2 High', shortName: 'FAB', modulePath: './bots/fable-5-2-high.js', kind: 'model' },
    { id: 'terra-6-1-high', name: 'Terra 6.1 High', shortName: 'TER', modulePath: './bots/terra-6-1-high.js', kind: 'model' },
    { id: 'luna-6-high', name: 'GPT-6 Luna High', shortName: 'LUNA', modulePath: './bots/luna-6-high.js', kind: 'model' },
    { id: 'mythos-5-2-high', name: 'Claude Mythos 5.2 High', shortName: 'MYTH', modulePath: './bots/mythos-5-2-high.js', kind: 'model' },
    { id: 'sonnet-5-5-high', name: 'Claude Sonnet 5.5 High', shortName: 'SONN', modulePath: './bots/sonnet-5-5-high.js', kind: 'model' }
]);

const entrantMetaById = new Map(BAKEOFF_ENTRANTS.map(e => [e.id, e]));
const registry = new Map();

function initBuiltins() {
    for (const meta of BUILTIN_STRATEGIES) {
        registry.set(meta.id, {
            ...meta,
            chooseMove: (ctx) => chooseAIMove({
                connectivity: ctx.connectivity,
                vertexOwners: ctx.vertexOwners,
                faceOwners: ctx.faceOwners,
                mysteryBoxData: ctx.mysteryBoxData ?? null,
                playerId: ctx.playerId,
                difficulty: meta.id,
                movesRemaining: ctx.movesRemaining,
                players: ctx.players,
                scores: ctx.scores,
                rng: ctx.rng,
                budgetMs: ctx.budgetMs
            })
        });
    }
}

initBuiltins();

/**
 * Register a bot module dynamically (used by Vite glob discovery, Node CLI
 * loader, and unit tests). Ignores modules without a synchronous `chooseMove`.
 */
export function registerStrategyModule(id, mod, metaOverrides = {}) {
    if (!id || !mod || typeof mod.chooseMove !== 'function') return false;
    const known = entrantMetaById.get(id);
    const entry = {
        id,
        name: metaOverrides.name || known?.name || id,
        shortName: metaOverrides.shortName || known?.shortName || id.slice(0, 4).toUpperCase(),
        kind: metaOverrides.kind || known?.kind || 'model',
        modulePath: metaOverrides.modulePath || known?.modulePath || null,
        defaultInTournament: metaOverrides.defaultInTournament ?? true,
        chooseMove: mod.chooseMove
    };
    registry.set(id, entry);
    return true;
}

/**
 * Remove a registered non-builtin strategy (primarily for test isolation).
 */
export function unregisterStrategy(id) {
    const entry = registry.get(id);
    if (!entry || entry.kind === 'builtin') return false;
    return registry.delete(id);
}

/**
 * Register any installed entrant modules from a `{ './bots/<id>.js': mod }` map
 * (such as the static object produced by Vite's `import.meta.glob`).
 */
export function registerDiscoveredBotModules(moduleMap = {}) {
    let count = 0;
    for (const entrant of BAKEOFF_ENTRANTS) {
        const mod = moduleMap[entrant.modulePath];
        if (mod && typeof mod.chooseMove === 'function') {
            if (registerStrategyModule(entrant.id, mod)) {
                count++;
            }
        }
    }
    return count;
}

export function getStrategy(strategyId) {
    if (!strategyId) return null;
    return registry.get(String(strategyId).toLowerCase()) || registry.get(strategyId) || null;
}

export function isStrategyInstalled(strategyId) {
    return Boolean(getStrategy(strategyId));
}

export function getInstalledModelStrategies() {
    const ordered = [];
    const seen = new Set();
    for (const entrant of BAKEOFF_ENTRANTS) {
        const entry = registry.get(entrant.id);
        if (entry) {
            ordered.push(entry);
            seen.add(entrant.id);
        }
    }
    for (const [id, entry] of registry) {
        if (entry.kind !== 'builtin' && !seen.has(id)) {
            ordered.push(entry);
        }
    }
    return ordered;
}

export function getSelectableAIStrategies() {
    const builtins = BUILTIN_STRATEGIES.map(m => registry.get(m.id)).filter(Boolean);
    return [...builtins, ...getInstalledModelStrategies()];
}

export function getDefaultTournamentEntrants({ includeHardBaseline = true } = {}) {
    const models = getInstalledModelStrategies().map(s => s.id);
    if (includeHardBaseline) {
        return ['hard', ...models];
    }
    return models;
}

export function getStrategyDisplayName(strategyId) {
    const entry = getStrategy(strategyId);
    if (entry) return entry.name;
    return String(strategyId || 'AI');
}

export function getStrategyShortName(strategyId) {
    const entry = getStrategy(strategyId);
    if (entry) return entry.shortName;
    return 'AI';
}

/**
 * Validate whether `vertexIdx` is a legal move (place on empty vertex, steal
 * vulnerable opponent puck, or -1 only when no legal move exists).
 */
export function isLegalMove(connectivity, vertexOwners, faceOwners, playerId, vertexIdx, { allowVoluntaryPass = false } = {}) {
    if (!connectivity || !connectivity.vertices) return false;
    if (vertexIdx === -1) {
        if (allowVoluntaryPass) return true;
        return !getPlayerValidMoves(connectivity, vertexOwners, faceOwners, playerId).hasAnyMove;
    }
    if (!Number.isInteger(vertexIdx) || vertexIdx < 0 || vertexIdx >= connectivity.vertices.length) {
        return false;
    }
    if (!vertexOwners.has(vertexIdx)) {
        return true;
    }
    const ownerId = vertexOwners.get(vertexIdx);
    if (ownerId === playerId) return false;
    return !isPuckProtected(connectivity, vertexIdx, ownerId, faceOwners);
}

function buildIsolatedBotContext(strategyId, context) {
    const playersCopy = Array.isArray(context.players)
        ? context.players.map(p => (p && typeof p === 'object' ? { ...p } : p))
        : [];
    return {
        connectivity: context.connectivity,
        vertexOwners: new Map(context.vertexOwners),
        faceOwners: new Map(context.faceOwners),
        mysteryBoxData: context.mysteryBoxData ? new Map(context.mysteryBoxData) : null,
        playerId: context.playerId,
        difficulty: strategyId,
        movesRemaining: context.movesRemaining ?? 1,
        players: playersCopy,
        scores: Array.isArray(context.scores) ? [...context.scores] : [],
        rng: typeof context.rng === 'function' ? context.rng : Math.random,
        budgetMs: context.budgetMs ?? DEFAULT_BOT_BUDGET_MS
    };
}

/**
 * Dispatch a move decision to the registered strategy and report legality + timing.
 * Protects live state from mutation by passing isolated copies to external bots.
 */
export function dispatchStrategyMove(strategyId, context) {
    const entry = getStrategy(strategyId);
    if (!entry) {
        return {
            move: -1,
            rawMove: -1,
            isLegal: false,
            error: `Strategy "${strategyId}" is not installed`,
            durationMs: 0
        };
    }

    const callContext = entry.kind === 'builtin'
        ? {
            ...context,
            difficulty: entry.id,
            rng: typeof context.rng === 'function' ? context.rng : null,
            budgetMs: context.budgetMs ?? 75
        }
        : buildIsolatedBotContext(entry.id, context);

    const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
    let rawMove = -1;
    let error = null;
    try {
        rawMove = entry.chooseMove(callContext);
    } catch (err) {
        error = err instanceof Error ? err.message : String(err);
        rawMove = -1;
    }
    const durationMs = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;

    const legal = !error && isLegalMove(
        context.connectivity,
        context.vertexOwners,
        context.faceOwners,
        context.playerId,
        rawMove,
        { allowVoluntaryPass: entry.kind === 'builtin' }
    );

    if (legal) {
        return { move: rawMove, rawMove, isLegal: true, error: null, durationMs };
    }

    return {
        move: -1,
        rawMove,
        isLegal: false,
        error: error || `Illegal move returned: ${String(rawMove)}`,
        durationMs
    };
}

/**
 * Convenience dispatcher returning a legal vertex index (or -1 if none / fallback).
 * In live play, if an unknown strategy ID is passed, falls back to built-in medium.
 */
export function chooseStrategyMove(strategyId, context) {
    const resolvedId = isStrategyInstalled(strategyId) ? strategyId : 'medium';
    const result = dispatchStrategyMove(resolvedId, context);
    if (result.isLegal) return result.move;

    // Safe fallback so a live match never stalls on an invalid bot return
    const valid = getPlayerValidMoves(
        context.connectivity,
        context.vertexOwners,
        context.faceOwners,
        context.playerId
    );
    if (valid.emptyVertices.length > 0) return valid.emptyVertices[0];
    if (valid.stealableVertices.length > 0) return valid.stealableVertices[0];
    return -1;
}
