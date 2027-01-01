/**
 * Shared AI Strategy Registry & Move Dispatcher for The Game of Land.
 *
 * Browser-safe (zero Node fs/path imports). Auto-discovers installed bakeoff
 * entrant modules under `src/game/bots/*.js` via Vite's `import.meta.glob`
 * while keeping unfinished entrants out of the selectable roster until their
 * real modules exist and export a synchronous `chooseMove(context)` function.
 */

import { legalStrike } from './World.js';
import { specialMove } from './SpecialStrategy.js';
import { chooseAIMove } from './AIEngine.js';
import { canPass, getPlayerValidMoves, isPuckProtected } from './GameEngine.js';

export const DEFAULT_BOT_BUDGET_MS = 100;
export const DEFAULT_AI_STRATEGY = 'astra-6-3-high';

export const BUILTIN_STRATEGIES = Object.freeze([
    { id: 'easy', name: 'AI - Easy', shortName: 'EASY', kind: 'builtin', defaultInTournament: false },
    { id: 'medium', name: 'AI - Medium', shortName: 'MED', kind: 'builtin', defaultInTournament: false },
    { id: 'hard', name: 'Hard (Baseline)', shortName: 'HARD', kind: 'builtin', defaultInTournament: true }
]);

export const BAKEOFF_ENTRANTS = Object.freeze([
    { id: DEFAULT_AI_STRATEGY, name: 'Astra 6.3', shortName: 'A6.3', modulePath: './bots/astra-6-3-high.js', kind: 'model' },
    { id: 'sol-6-2-high', name: 'Sol 6.2', shortName: 'SOL', modulePath: './bots/sol-6-2-high.js', kind: 'model' },
    { id: 'astra-6-2-high', name: 'Astra 6.2', shortName: 'AST', modulePath: './bots/astra-6-2-high.js', kind: 'model' },
    { id: 'neon-4-high', name: 'Neon 4', shortName: 'NEO', modulePath: './bots/neon-4-high.js', kind: 'model' },
    { id: 'neon-old', name: 'Neon Old', shortName: 'NOLD', modulePath: './bots/neon-old.js', kind: 'model' },
    { id: 'fable-5-2-high', name: 'Fable 5.2', shortName: 'FAB', modulePath: './bots/fable-5-2-high.js', kind: 'model' },
    { id: 'terra-6-1-high', name: 'Terra 6.1', shortName: 'TER', modulePath: './bots/terra-6-1-high.js', kind: 'model' },
    { id: 'luna-6-high', name: 'Luna 6', shortName: 'LUNA', modulePath: './bots/luna-6-high.js', kind: 'model' },
    { id: 'mythos-5-2-high', name: 'Mythos 5.2', shortName: 'MYTH', modulePath: './bots/mythos-5-2-high.js', kind: 'model' },
    { id: 'sonnet-5-5-high', name: 'Sonnet 5.5', shortName: 'SONN', modulePath: './bots/sonnet-5-5-high.js', kind: 'model' }
]);

const entrantMetaById = new Map(BAKEOFF_ENTRANTS.map(e => [e.id, e]));
const registry = new Map();
let deciding = false;

function initBuiltins() {
    for (const meta of BUILTIN_STRATEGIES) {
        registry.set(meta.id, Object.freeze({
            ...meta,
            chooseMove: ctx => specialMove(ctx) ?? chooseAIMove(ctx)
        }));
    }
}

initBuiltins();

/**
 * Register a bot module dynamically (used by Vite glob discovery, Node CLI
 * loader, and unit tests). Ignores modules without a synchronous `chooseMove`.
 */
export function registerStrategyModule(id, mod, metaOverrides = {}) {
    if (deciding || !id || registry.get(id)?.kind === 'builtin' || !mod || typeof mod.chooseMove !== 'function') return false;
    const known = entrantMetaById.get(id);
    const entry = {
        id,
        name: metaOverrides.name || known?.name || id,
        shortName: metaOverrides.shortName || known?.shortName || id.slice(0, 4).toUpperCase(),
        kind: 'model',
        modulePath: metaOverrides.modulePath || known?.modulePath || null,
        defaultInTournament: metaOverrides.defaultInTournament ?? true,
        chooseMove: mod.chooseMove
    };
    registry.set(id, Object.freeze(entry));
    return true;
}

/**
 * Remove a registered non-builtin strategy (primarily for test isolation).
 */
export function unregisterStrategy(id) {
    const entry = registry.get(id);
    if (deciding || !entry || entry.kind === 'builtin') return false;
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
 * vulnerable opponent puck, or -1 when all playable unclaimed corners are filled).
 */
export function isLegalMove(connectivity, vertexOwners, faceOwners, playerId, vertexIdx, fallout) {
    if (!connectivity || !connectivity.vertices) return false;
    if (vertexIdx === -1) return canPass(connectivity, vertexOwners, faceOwners, fallout);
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

// Give each strategy its own immutable topology so even derived graph caches
// cannot be used to change the engine's or another strategy's adjacency data.
const topologies = new WeakMap();
function isolatedTopology(board, id, fallout = new Set()) {
    if (!topologies.has(board)) topologies.set(board, new Map());
    const cache = topologies.get(board);
    const key = [...fallout].join(',');
    if (cache.get(id)?.key !== key) {
        const freeze = obj => {
            if (obj && typeof obj === 'object') {
                for (const value of Object.values(obj)) freeze(value);
                Object.freeze(obj);
            }
            return obj;
        };
        const { faces, vertices, edgeToFaces, edgeList } = board;
        const data = structuredClone({ faces, vertices, edgeToFaces, edgeList, fallout: [...fallout] });
        cache.set(id, { key, data: freeze(data) });
    }
    return cache.get(id).data;
}

function buildIsolatedBotContext(strategyId, context) {
    const { world, connectivity, playerId, movesRemaining = 1, budgetMs = DEFAULT_BOT_BUDGET_MS } = context;
    const isolated = {
        connectivity: isolatedTopology(connectivity, strategyId, world?.fallout),
        vertexOwners: new Map(context.vertexOwners),
        faceOwners: new Map(context.faceOwners),
        mysteryBoxData: context.mysteryBoxData ? new Map(context.mysteryBoxData) : null,
        deckCounts: world?.deckCounts ? { ...world.deckCounts } : (context.deckCounts ? { ...context.deckCounts } : null),
        silos: new Set(world?.silos), fallout: new Set(world?.fallout),
        turn: world?.turn ?? 1,
        turnsSinceCapture: world ? world.turn - world.lastCaptureTurn : 0,
        turnsSinceProgress: context.turnsSinceProgress ?? (world ? world.turn - (world.lastProgressTurn ?? world.lastCaptureTurn ?? 1) : 0),
        fairRules: context.fairRules ?? true,
        sightings: structuredClone(world?.sightings ?? []),
        playerId, movesRemaining, budgetMs, difficulty: strategyId,
        players: (context.players ?? []).map(({ id, name, type, difficulty, lastPuckIndex = null, torpedoes = 0, nextTurnPenalty = 0 }) =>
            ({ id, name, type, difficulty, lastPuckIndex, torpedoes, nextTurnPenalty })),
        scores: [...(context.scores ?? [])],
        rng: context.rng ?? Math.random
    };
    if (Number.isFinite(context.stealsRemaining)) isolated.stealsRemaining = context.stealsRemaining;
    return isolated;
}

/**
 * Dispatch a move decision to the registered strategy and report legality + timing.
 * Protects live state from mutation by passing isolated copies to external bots.
 */
export function dispatchStrategyMove(strategyId, context) {
    if (deciding) throw new Error('Nested strategy decisions are not allowed');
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

    const callContext = buildIsolatedBotContext(entry.id, context);

    const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
    let rawMove = -1;
    let error = null;
    try {
        deciding = true;
        const choice = entry.chooseMove(callContext);
        rawMove = choice && typeof choice === 'object'
            ? { type: choice.type, source: choice.source, target: choice.target }
            : choice;
    } catch (err) {
        error = err instanceof Error ? err.message : String(err);
        rawMove = -1;
    } finally {
        deciding = false;
    }
    const durationMs = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;

    const stealBlocked = typeof rawMove === 'number' && rawMove >= 0 &&
        Number.isFinite(context.stealsRemaining) && context.stealsRemaining <= 0 &&
        context.vertexOwners?.has(rawMove) && context.vertexOwners.get(rawMove) !== context.playerId;

    const legal = !error && !stealBlocked && (typeof rawMove === 'object'
        ? Boolean(context.world) && legalStrike(context.world, context.playerId, rawMove)
        : isLegalMove(context.connectivity, context.vertexOwners, context.faceOwners, context.playerId, rawMove, context.world?.fallout));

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
 * Convenience dispatcher returning a legal action (or -1 if none / fallback).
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
    if (!(Number.isFinite(context.stealsRemaining) && context.stealsRemaining <= 0) && valid.stealableVertices.length > 0) {
        return valid.stealableVertices[0];
    }
    return -1;
}
