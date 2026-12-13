import { specialMove } from '../SpecialStrategy.js';
import { planAstraTurn } from '../AstraSearch.js';

// Keep promising two-move steals in the search even when the first move
// alone scores poorly. Compare whole turns through the next reply.
const policy = {
    width: 16, replies: 7, replacementProbes: 4,
    region: { attack: 200, defense: 150, majority: 900 },
    score(env, option, response, followup) {
        return 0.10 * option.value + 0.42 * response.value + 0.48 * followup.value;
    }
};

export function chooseMove(context) {
    return specialMove(context) ?? planAstraTurn(context, policy);
}
