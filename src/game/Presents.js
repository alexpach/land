// Public odds. Both the game and rollout searches sample with their own RNG.
export const PRESENT_ODDS = Object.freeze({
    BONUS: .25, PENALTY: .15, BOMB: .10, TORPEDO: .15, NUKE: .35
});

const outcomes = Object.entries(PRESENT_ODDS);
export function rollMysteryBoxReward({ rng = Math.random } = {}) {
    const roll = rng();
    let cumulative = 0;
    for (const [type, probability] of outcomes) {
        cumulative += probability;
        if (roll >= cumulative) continue;
        if (type === 'BONUS') {
            const moveDelta = Math.floor(rng() * 3) + 1;
            return { type, moveDelta, message: '+' + moveDelta + (moveDelta === 1 ? ' MOVE!' : ' MOVES!'), color: '#00FF66' };
        }
        if (type === 'PENALTY') {
            const loss = rng() < .6 ? 1 : 2;
            return { type, moveDelta: -loss, message: '-' + loss + (loss === 1 ? ' MOVE!' : ' MOVES!'), color: '#FF8800' };
        }
        if (type === 'BOMB') return { type, moveDelta: 0, message: 'BOMB!', color: '#FF2222' };
        if (type === 'TORPEDO') return { type, moveDelta: 0, message: '+1 TORPEDO', color: '#64edff' };
        return { type, moveDelta: 0, message: 'SILO READY!', color: '#ff88ce' };
    }
}

// Each strategy sets its own values per move, silo and torpedo. The cost of
// a bomb depends on nearby ownership, so the caller scores it separately.
export function presentValue(move, silo, torpedo) {
    const expectedMoves = 2 * PRESENT_ODDS.BONUS - 1.4 * PRESENT_ODDS.PENALTY;
    return expectedMoves * move + PRESENT_ODDS.NUKE * silo + PRESENT_ODDS.TORPEDO * torpedo;
}
