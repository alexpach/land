/**
 * Fair / Balanced Competitive Ruleset for The Game of Land.
 *
 * Keeps human fun, intuition, and hidden information while eliminating structural
 * unfairness and infinite stalling:
 *   1. Turn-1 Move Balance: 1 move on Turn 1 in 2P; 1, 2, 3... ramp in 3+P.
 *   2. Max 1 Steal Per Turn: Preserves 2-click steal-and-replace closures while
 *      guaranteeing net puck growth (Δ|pucks| >= +1/turn) and killing steal-pong loops.
 *   3. Shuffled 12-Card Fair Pentagon Deck: Face-down deck of 4 Silos, 4 Torpedoes,
 *      and 4 +1 Move Bonuses (0 Bombs, 0 Penalties), drawn without replacement with a
 *      public remaining-cards HUD counter (zero memory tax, zero runaway RNG streaks).
 *   4. Hidden Submarines Active: Preserves periscope hunting and ocean fog-of-war.
 *   5. Chess Anti-Stalemate Draws: 3-fold board repetition = Draw, 18*N turns without
 *      capture or strike = Draw, and turn cap = Draw.
 */

import { resolveTurnMaxMoves } from './GameEngine.js';

export const FAIR_REPETITION_LIMIT = 3;
export const FAIR_MAX_STEALS_PER_TURN = 1; // Guarantees Δ|pucks| >= +1 per 3-move turn (kills infinite steal-pong!)
export const FAIR_DECK_COMPOSITION = Object.freeze({ NUKE: 4, TORPEDO: 4, BONUS: 4 });

/**
 * Create a Fisher-Yates shuffled 12-card fair pentagon deck (4 NUKE, 4 TORPEDO, 4 BONUS).
 */
export function createShuffledFairDeck(rng = Math.random) {
    const deck = [];
    for (const [type, count] of Object.entries(FAIR_DECK_COMPOSITION)) {
        for (let i = 0; i < count; i++) deck.push(type);
    }
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = deck[i];
        deck[i] = deck[j];
        deck[j] = tmp;
    }
    return deck;
}

/**
 * Public HUD counts of cards remaining in the fair pentagon deck.
 */
export function countDeckRemaining(deck) {
    const counts = { NUKE: 0, TORPEDO: 0, BONUS: 0 };
    if (!deck) return counts;
    for (const card of deck) {
        if (counts[card] !== undefined) counts[card]++;
    }
    return counts;
}

/**
 * Fair no-progress draw threshold scaled by player count (18 full rounds: 36 for 2P, 54 for 3P, 72 for 4P...).
 */
export function resolveFairNoProgressTurns(playerCount = 2) {
    return 18 * Math.max(2, playerCount);
}

/**
 * Resolve a Balanced-Rules pentagon reward object drawn from the fair deck.
 */
export function resolveFairPentagonReward(rewardType) {
    if (rewardType === 'NUKE') {
        return { type: 'NUKE', moveDelta: 0, message: 'SILO READY!', color: '#ff88ce' };
    }
    if (rewardType === 'TORPEDO') {
        return { type: 'TORPEDO', moveDelta: 0, message: '+1 TORPEDO', color: '#64edff' };
    }
    return { type: 'BONUS', moveDelta: 1, message: '+1 MOVE!', color: '#00FF66' };
}

/**
 * Connect6-balanced starting move budget:
 *   - 2 players: Turn 1 = 1 move, Turn 2+ = defaultMaxMoves (empirically ~50/50).
 *   - 3+ players: Turn 1 = 1 move, Turn 2 = 2 moves, ..., Turn k = min(defaultMaxMoves, k)
 *     so early seats don't snowball over later seats in round 1.
 */
export function resolveFairTurnMoves(defaultMaxMoves, pendingPenalty = 0, turn = 1, playerCount = 2) {
    if (defaultMaxMoves >= 2) {
        if (playerCount <= 2 && turn === 1) {
            return { maxMoves: 1, appliedPenalty: 0, remainingPenalty: pendingPenalty };
        }
        if (playerCount >= 3 && turn < defaultMaxMoves) {
            return { maxMoves: Math.max(1, turn), appliedPenalty: 0, remainingPenalty: pendingPenalty };
        }
    }
    return resolveTurnMaxMoves(defaultMaxMoves, pendingPenalty);
}

/**
 * Canonical board position string for exact 3-fold repetition detection
 * over (vertexOwners, faceOwners, fallout, silos, currentPlayer).
 */
export function computeBoardPositionKey(connectivity, vertexOwners, faceOwners, fallout, silos, currentPlayer) {
    const V = connectivity.vertices.length;
    const F = connectivity.faces.length;
    let vStr = '';
    for (let v = 0; v < V; v++) {
        const o = vertexOwners.get(v);
        vStr += o === undefined ? '.' : String(o);
    }
    let fStr = '';
    for (let f = 0; f < F; f++) {
        if (fallout?.has(f)) fStr += 'X';
        else {
            const o = faceOwners.get(f);
            const s = silos?.has(f) ? 's' : '';
            fStr += (o === undefined ? '.' : String(o)) + s;
        }
    }
    return `${currentPlayer}|${vStr}|${fStr}`;
}
