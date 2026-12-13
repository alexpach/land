import { PRESENT_ODDS, presentValue } from '../Presents.js';
import { specialMove } from '../SpecialStrategy.js';
import { buildBoardGraph } from '../AIEngine.js';
import { torpedoHits, torpedoRoutes } from '../World.js';

const EMPTY = -1;
const WIN_VALUE = 100000;
const FACE_PROGRESS = [54, 46, 31, 19, 10, 4.6, 1.8, 0.6, 0.2];

function progress(pucks, blockers, cost) {
    return pucks > 0 && blockers === 0 ? FACE_PROGRESS[cost] || 0 : 0;
}

function compareMoves(a, b) {
    return b.value - a.value || a.vertex - b.vertex;
}

function targetForCapture(context, launch) {
    const { connectivity, faceOwners, vertexOwners, fallout, silos, scores, players,
        mysteryBoxData, movesRemaining, playerId: me } = context;
    const graph = buildBoardGraph(connectivity);
    const nuke = launch.type === 'nuke';
    const nextGoal = Math.floor((graph.faceCount - fallout.size - 1) / players.length) + 1;
    if (nuke && scores[me] >= nextGoal) return launch;

    const routes = nuke ? null : torpedoRoutes(context, me);
    const candidates = nuke ? graph.faceVertices.keys() : routes.keys();
    let best = launch;
    let bestScore = -Infinity;
    for (const target of new Set([launch.target, ...candidates])) {
        const owner = nuke ? faceOwners.get(target) : vertexOwners.get(target);
        if (owner === me || (nuke && (fallout.has(target) ||
            scores.some((score, p) => p !== me && score - Number(p === owner) >= nextGoal)))) continue;
        const hits = nuke ? graph.faceVertices[target].filter(v => vertexOwners.has(v))
            : torpedoHits(context, routes, target);
        const removed = new Set(hits);
        const territory = nuke && owner !== undefined ? 3 + scores[owner] / graph.faceCount + (silos.has(target) ? 5 : 0) : 0;
        const damage = hits.reduce((sum, v) => sum + (vertexOwners.get(v) === me ? -1.6 : 1), territory);

        // Only count a closure that uses a gap freed by removing a rival puck.
        let followup = 0;
        const openings = new Set(hits.filter(v => vertexOwners.get(v) !== me).flatMap(v => graph.vertexToFaces[v]));
        for (const face of openings) {
            const defender = faceOwners.get(face);
            if (fallout.has(face) || defender === me || (nuke && face === target)) continue;
            let gaps = 0;
            let blocked = false;
            for (const v of graph.faceVertices[face]) {
                if (removed.has(v) || !vertexOwners.has(v)) gaps++;
                else if (vertexOwners.get(v) !== me) blocked = true;
            }
            if (blocked || gaps > movesRemaining) continue;
            const present = mysteryBoxData?.has(face) && mysteryBoxData.get(face) !== false;
            const capture = 4 - 0.75 * (gaps - 1) + (defender !== undefined ? 2 : 0) + (silos.has(face) ? 3 : 0);
            followup = Math.max(followup, capture * (present ? 1 - PRESENT_ODDS.BOMB : 1));
        }
        const value = damage + followup;
        if (value > bestScore) {
            bestScore = value;
            best = { ...launch, target };
        }
    }
    return best;
}

class TurnSearch {
    constructor(graph, context) {
        this.graph = graph;
        this.me = context.playerId;
        // Small boards run out of uncontested vertices early. Bank completed
        // tiles sooner there, and value expansion potential more on larger maps.
        const compact = graph.faceCount <= 42;
        this.landValue = compact ? 190 : 100;
        this.lockValue = compact ? 9 : 7;
        this.rivalWeight = compact ? 0.78 : 0.73;
        this.boxReward = compact ? presentValue(25, 65, 35) : presentValue(15, 35, 20);
        this.firstLandValue = compact ? 20 : 0;
        this.threatWeight = compact ? 0.8 : 1;
        this.captureTempo = compact ? 8 : 0;
        this.players = context.players?.length || context.scores?.length || 2;
        this.threshold = Math.floor((graph.faceCount - graph.fallout.size) / this.players) + 1;
        // The context gives the active player's remaining moves. Use the
        // standard turn length for replies, reduced by known penalty carryover.
        const turnLength = 3;
        this.replyMoves = Array.from({ length: this.players }, (_, player) =>
            Math.min(3, Math.max(1, turnLength - (context.players?.[player]?.nextTurnPenalty || 0))));
        this.boxes = Uint8Array.from(graph.faceIsPentagon, (pentagon, face) =>
            pentagon && (!context.mysteryBoxData ||
                (context.mysteryBoxData.has(face) && context.mysteryBoxData.get(face) !== false)));
        if (context.scores?.length && context.scores.every(score => score === 0) && context.turnsSinceCapture >= 6) {
            // In an opening exchange, grow a wall outside the rival's current
            // front. Replacing a puck there often just restores last turn's board.
            const rival = v => context.vertexOwners.has(v) && context.vertexOwners.get(v) !== this.me;
            this.openingWeights = graph.faceVertices.map((corners, face) => {
                if (graph.fallout.has(face)) return 0;
                if (corners.some(rival)) return 0.25;
                if (corners.some(v => graph.vertexNeighbors[v].some(rival))) return 0.75;
                return 2.5;
            });
        }
        this.visited = new Uint16Array(graph.faceCount);
        this.queue = new Int32Array(graph.faceCount);
        this.visit = 0;
        this.blastFaces = graph.faceVertices.map((vertices, face) => this.boxes[face]
            ? [...new Set(vertices.flatMap(vertex => graph.vertexToFaces[vertex]))]
            : []);
        const effort = Math.min(1, Math.max(0.08, (context.budgetMs ?? 100) / 100));
        const scale = Math.min(1, 180 / graph.vertexCount) * Math.sqrt(effort);
        this.width = Math.max(3, Math.round(19 * scale));
        this.branch = Math.max(3, Math.round(14 * scale));
        this.replies = Math.max(3, Math.round(13 * scale));
        this.tacticalChecks = Math.max(12, Math.round(110 * scale));
        this.noise = Float64Array.from({ length: graph.vertexCount }, () =>
            (context.rng?.() ?? 0) * 0.06);
        this.hints = new Float64Array(graph.vertexCount);
    }

    // Resolve dual-graph components in the same size order as the game engine.
    captures(position, player) {
        const { faceCount, faceNeighbors } = this.graph;
        const { vertices, faces } = position;
        const { queue, visited } = this;
        if (this.visit === 65535) {
            visited.fill(0);
            this.visit = 0;
        }
        const mark = ++this.visit;
        const components = [];
        for (let face = 0; face < faceCount; face++) {
            if (visited[face] === mark) continue;
            queue[0] = face;
            visited[face] = mark;
            let size = 1;
            for (let head = 0; head < size; head++) {
                for (const edge of faceNeighbors[queue[head]]) {
                    if (visited[edge.neighbor] === mark ||
                        (vertices[edge.v1] === player && vertices[edge.v2] === player)) continue;
                    visited[edge.neighbor] = mark;
                    queue[size++] = edge.neighbor;
                }
            }
            if (2 * size >= faceCount) continue;
            const tiles = [];
            for (let i = 0; i < size; i++) {
                if (!this.graph.fallout.has(queue[i]) && faces[queue[i]] !== player) tiles.push(queue[i]);
            }
            if (tiles.length) components.push({ size, tiles });
        }
        return components.sort((a, b) => a.size - b.size);
    }

    captureOutcome(position, player, components) {
        let gain = 0;
        let taken = 0;
        let reward = 0;
        let risk = 0;
        let boxesOpened = 0;
        let winning = false;
        const tiles = [];
        for (const component of components) {
            for (const face of component.tiles) {
                const previous = position.faces[face];
                gain++;
                tiles.push(face);
                if (previous !== EMPTY) taken++;
                if (previous !== EMPTY || !this.boxes[face]) continue;
                boxesOpened++;
                let collateral = 1;
                let enemyCollateral = 0;
                for (const neighbor of this.blastFaces[face]) {
                    if (position.faces[neighbor] === player ||
                        (neighbor !== face && tiles.includes(neighbor))) collateral++;
                    else if (position.faces[neighbor] !== EMPTY) enemyCollateral++;
                }
                // Expected move rewards, inventory value and loss if the box explodes.
                reward += this.boxReward + PRESENT_ODDS.BOMB * (75 * enemyCollateral - 125 * collateral);
                risk += collateral;
            }
            if (position.scores[player] + gain >= this.threshold) {
                winning = true;
                break;
            }
        }
        const certain = winning && position.scores[player] + gain - risk >= this.threshold;
        const value = this.landValue * gain + 82 * taken + reward;
        return { tiles, value, reward, winning, certain, risk, boxesOpened };
    }

    protection(position) {
        const result = new Uint8Array(this.graph.vertexCount);
        for (let face = 0; face < position.faces.length; face++) {
            const owner = position.faces[face];
            if (owner === EMPTY) continue;
            for (const vertex of this.graph.faceVertices[face]) {
                if (position.vertices[vertex] === owner) result[vertex] = 1;
            }
        }
        return result;
    }

    profile(position, player, remaining) {
        const { vertexCount, faceCount, faceVertices, vertexNeighbors } = this.graph;
        const { vertices, faces, scores } = position;
        const protectedPucks = this.protection(position);
        const priority = new Float64Array(vertexCount);
        const totals = Float64Array.from(scores, score => score * this.landValue + (score > 0 ? this.firstLandValue : 0));
        const count = new Int8Array(this.players);
        const locked = new Int8Array(this.players);
        const enemyWeight = this.players === 2 ? this.rivalWeight + 0.12 : this.rivalWeight;
        const canFollowSteal = remaining > 1;
        let empty = 0;
        let signature = 0;

        for (let vertex = 0; vertex < vertexCount; vertex++) {
            const owner = vertices[vertex];
            if (owner === EMPTY) empty++;
            else {
                totals[owner] += 13 + (protectedPucks[vertex] ? this.lockValue : 0);
                for (const neighbor of vertexNeighbors[vertex]) {
                    if (neighbor < vertex && vertices[neighbor] === owner) totals[owner] += 3;
                }
                signature = Math.imul(signature ^ (vertex * 17 + owner + 1), 0x45d9f3b);
            }
            let friends = 0;
            for (const neighbor of vertexNeighbors[vertex]) {
                if (vertices[neighbor] === player) friends += protectedPucks[neighbor] ? 1.3 : 1;
            }
            priority[vertex] = owner === EMPTY ? 13 + 3 * friends
                : 9.36 * enemyWeight + (canFollowSteal ? 1.8 * friends - 2 : -6);
        }

        for (let face = 0; face < faceCount; face++) {
            const owner = faces[face];
            if (owner !== EMPTY) {
                signature = Math.imul(signature ^ (face * 17 + owner + 1), 0x119de1f3);
                continue;
            }
            const corners = faceVertices[face];
            count.fill(0);
            locked.fill(0);
            let occupied = 0;
            let protectedCount = 0;
            for (const vertex of corners) {
                const puck = vertices[vertex];
                if (puck === EMPTY) continue;
                count[puck]++;
                locked[puck] += protectedPucks[vertex];
                occupied++;
                protectedCount += protectedPucks[vertex];
            }
            const baseCost = corners.length + occupied;
            // Early boxes accelerate expansion. Late boxes expose adjacent claimed land.
            const weight = this.boxes[face] ? 1.2 - 0.045 * protectedCount : 1;
            const openingWeight = this.openingWeights?.[face] ?? 1;
            const ours = count[player];
            const base = progress(ours, protectedCount - locked[player], baseCost - 2 * ours);
            totals[player] += weight * openingWeight * base;
            let emptyDelta = openingWeight * (progress(ours + 1, protectedCount - locked[player], baseCost - 2 * ours - 1) - base);
            let stealDelta = 0;

            for (let rival = 0; rival < this.players; rival++) {
                if (rival === player || count[rival] === 0) continue;
                const theirs = count[rival];
                const blockers = protectedCount - locked[rival];
                const cost = baseCost - 2 * theirs;
                const rivalProgress = progress(theirs, blockers, cost);
                totals[rival] += weight * rivalProgress;
                emptyDelta += enemyWeight * (rivalProgress - progress(theirs, blockers, cost + 1));
                if (theirs > locked[rival]) {
                    const reduction = rivalProgress - progress(theirs - 1, blockers, cost + 1);
                    for (const vertex of corners) {
                        if (vertices[vertex] === rival) priority[vertex] += weight * enemyWeight * reduction;
                    }
                }
                stealDelta -= enemyWeight * (progress(theirs, blockers, cost - 1) - rivalProgress);
            }

            const oursAfterSteal = progress(ours, protectedCount - locked[player], baseCost - 2 * ours - 1);
            const followup = progress(ours + 1, protectedCount - locked[player], baseCost - 2 * ours - 2);
            for (const vertex of corners) {
                if (vertices[vertex] === EMPTY) {
                    priority[vertex] += weight * emptyDelta;
                } else if (vertices[vertex] !== player) {
                    priority[vertex] += weight * (openingWeight * (oursAfterSteal - base) +
                        (canFollowSteal ? 0.55 * openingWeight * (followup - oursAfterSteal) : 0.12 * stealDelta));
                }
            }
        }
        let strongestRival = 0;
        let combinedRivals = 0;
        for (let rival = 0; rival < this.players; rival++) {
            if (rival === player) continue;
            strongestRival = Math.max(strongestRival, totals[rival]);
            combinedRivals += totals[rival];
        }
        const value = totals[player] - (this.rivalWeight - 0.11) * strongestRival -
            0.11 * combinedRivals / (this.players - 1);
        return { protectedPucks, priority, value, empty, signature };
    }

    degree(vertices, player, vertex) {
        let count = 0;
        for (const neighbor of this.graph.vertexNeighbors[vertex]) {
            if (vertices[neighbor] === player) count++;
        }
        return count;
    }

    advance(position, vertex, outcome) {
        const vertices = position.vertices.slice();
        const faces = position.faces.slice();
        const scores = position.scores.slice();
        const victim = vertices[vertex];
        vertices[vertex] = victim === EMPTY ? this.me : EMPTY;
        const steals = victim === EMPTY ? position.steals : [...position.steals, { vertex, victim }];
        if (outcome) {
            for (const face of outcome.tiles) {
                const previous = faces[face];
                if (previous !== EMPTY) scores[previous]--;
                scores[this.me]++;
                faces[face] = this.me;
                for (const corner of this.graph.faceVertices[face]) vertices[corner] = this.me;
            }
        }
        const risk = position.risk + (outcome?.risk || 0);
        // An earlier box can consume the moves needed for a later win. Only
        // give an unconditional win to a line that survives both uncertainties.
        const safeWin = position.boxesOpened === 0 && scores[this.me] - risk >= this.threshold;
        const won = outcome?.winning ? (safeWin ? 1 : (1 - PRESENT_ODDS.BOMB) ** Math.max(1, position.boxesOpened + outcome.boxesOpened)) : 0;
        return {
            vertices, faces, scores, won, risk, steals,
            boxesOpened: position.boxesOpened + (outcome?.boxesOpened || 0),
            boxValue: position.boxValue + (outcome?.reward || 0),
            first: position.first === EMPTY ? vertex : position.first,
            tempo: position.tempo + (outcome ? 0.015 * outcome.value + this.captureTempo : 0)
        };
    }

    refillDiscount(position) {
        if (position.steals.length === 0 || position.scores[this.me] === 0) return 0;
        let vertices;
        const refills = new Uint8Array(this.players);
        for (const { vertex, victim } of position.steals) {
            if (position.vertices[vertex] !== EMPTY || position.scores[victim] === 0 ||
                refills[victim] >= this.replyMoves[victim]) continue;
            vertices ??= position.vertices.slice();
            vertices[vertex] = victim;
            refills[victim]++;
        }
        if (!vertices) return 0;
        const repaired = this.profile({ ...position, vertices }, this.me, 0).value;
        // A refill costs the rival a move, so some disruption is still useful.
        // Actual capture threats are priced separately from restored board shape.
        return 0.72 * Math.max(0, position.profile.value - repaired);
    }

    // Bounded wall search. A path of missing pucks can seal a region when it
    // links two vertices in the same existing wall network. A steal costs two
    // actions before the missing puck can be used in the wall.
    tactics(position, player, remaining, protectedPucks, limit, maxPlans) {
        const { vertexNeighbors, vertexCount } = this.graph;
        const { vertices } = position;
        const groups = new Int32Array(vertexCount).fill(EMPTY);
        const costs = new Uint8Array(vertexCount);
        const contacts = new Array(vertexCount);
        const front = [];
        const plans = [];
        const checked = new Set();
        let tests = 0;
        for (let vertex = 0; vertex < vertexCount; vertex++) {
            if (vertices[vertex] !== player || groups[vertex] !== EMPTY) continue;
            const cluster = [vertex];
            groups[vertex] = vertex;
            for (let i = 0; i < cluster.length; i++) {
                for (const neighbor of vertexNeighbors[cluster[i]]) {
                    if (vertices[neighbor] === player && groups[neighbor] === EMPTY) {
                        groups[neighbor] = vertex;
                        cluster.push(neighbor);
                    }
                }
            }
        }
        for (let vertex = 0; vertex < vertexCount; vertex++) {
            if (vertices[vertex] === player || protectedPucks[vertex]) continue;
            costs[vertex] = vertices[vertex] === EMPTY ? 1 : 2;
            if (costs[vertex] > remaining) continue;
            contacts[vertex] = vertexNeighbors[vertex].map(v => groups[v]).filter(group => group !== EMPTY);
            if (contacts[vertex].length) front.push(vertex);
        }

        const test = (holes, cost) => {
            if (tests >= limit) return;
            const key = holes.slice().sort((a, b) => a - b).join(',');
            if (checked.has(key)) return;
            checked.add(key);
            tests++;
            const previous = holes.map(vertex => vertices[vertex]);
            for (const vertex of holes) vertices[vertex] = player;
            const components = this.captures(position, player);
            for (let i = 0; i < holes.length; i++) vertices[holes[i]] = previous[i];
            if (!components.length) return;
            const outcome = this.captureOutcome(position, player, components);
            const value = outcome.value - 15 * (cost - 1) +
                (outcome.winning ? (outcome.certain ? WIN_VALUE : WIN_VALUE * (1 - PRESENT_ODDS.BOMB)) : 0);
            plans.push({ holes, cost, value, outcome });
        };

        const bridges = [];
        for (const vertex of front) {
            const links = contacts[vertex];
            if (links.length < 2) continue;
            if (new Set(links).size < links.length) test([vertex], costs[vertex]);
            else bridges.push(vertex);
        }
        if (remaining >= 2) {
            for (const a of front) {
                if (tests >= limit) break;
                for (const b of vertexNeighbors[a]) {
                    const pairCost = costs[a] + costs[b];
                    if (!contacts[b] || pairCost > remaining) continue;
                    if (b > a && contacts[a].some(group => contacts[b].includes(group))) test([a, b], pairCost);
                    if (pairCost >= remaining) continue;
                    for (const c of vertexNeighbors[b]) {
                        const cost = pairCost + costs[c];
                        if (c <= a || !contacts[c] || cost > remaining) continue;
                        if (contacts[a].some(group => contacts[c].includes(group))) test([a, b, c], cost);
                    }
                }
            }
            for (let i = 0; i < bridges.length && tests < limit; i++) {
                const a = bridges[i];
                for (let j = i + 1; j < bridges.length && tests < limit; j++) {
                    const b = bridges[j];
                    const cost = costs[a] + costs[b];
                    if (cost <= remaining && contacts[a].filter(group => contacts[b].includes(group)).length >= 2) {
                        test([a, b], cost);
                    }
                }
            }
        }
        return plans.sort((a, b) => b.value - a.value).slice(0, maxPlans);
    }

    actions(position, profile, root) {
        const { vertices } = position;
        const choices = [];
        // After a blast or a previous enclosure, a new placement can collect
        // land even away from the last edge that originally sealed it.
        const latent = this.captures(position, this.me).length > 0;
        for (let vertex = 0; vertex < vertices.length; vertex++) {
            const owner = vertices[vertex];
            if (owner === this.me || profile.protectedPucks[vertex]) continue;
            let value = profile.priority[vertex];
            if (root) value += this.hints[vertex] + this.noise[vertex];
            let outcome;
            if (owner === EMPTY && (latent || this.degree(vertices, this.me, vertex) >= 2)) {
                vertices[vertex] = this.me;
                const components = this.captures(position, this.me);
                vertices[vertex] = EMPTY;
                if (components.length) {
                    outcome = this.captureOutcome(position, this.me, components);
                    value += outcome.value * 0.85;
                    if (outcome.winning) value += outcome.certain ? WIN_VALUE : WIN_VALUE * (1 - PRESENT_ODDS.BOMB);
                }
            }
            choices.push({ vertex, outcome, value });
        }
        return choices.sort(compareMoves).slice(0, this.branch);
    }

    prepareHints(position, protectedPucks, remaining) {
        const ownPlans = this.tactics(position, this.me, remaining, protectedPucks, this.tacticalChecks, 8);
        for (const plan of ownPlans) {
            for (const vertex of plan.holes) {
                this.hints[vertex] = Math.max(this.hints[vertex], Math.min(500, plan.value * 0.47 / plan.cost));
            }
        }
        const defensive = new Float64Array(this.graph.vertexCount);
        for (let rival = 0; rival < this.players; rival++) {
            if (rival === this.me) continue;
            const threats = this.tactics(position, rival, this.replyMoves[rival], protectedPucks, this.tacticalChecks, 8);
            for (const plan of threats) {
                const weight = Math.min(450, Math.max(0, plan.value - 57) * 0.55 * this.threatWeight);
                for (const vertex of plan.holes) {
                    if (position.vertices[vertex] === EMPTY) defensive[vertex] = Math.max(defensive[vertex], weight * 0.75);
                }
                for (const face of plan.outcome.tiles) {
                    for (const vertex of this.graph.faceVertices[face]) {
                        if (position.vertices[vertex] === rival && !protectedPucks[vertex]) {
                            defensive[vertex] = Math.max(defensive[vertex], weight);
                        }
                    }
                }
            }
        }
        for (let vertex = 0; vertex < this.hints.length; vertex++) this.hints[vertex] += defensive[vertex];
    }

    replyValue(position) {
        let worst = 0;
        for (let rival = 0; rival < this.players; rival++) {
            if (rival === this.me) continue;
            const [plan] = this.tactics(position, rival, this.replyMoves[rival],
                position.profile.protectedPucks, this.tacticalChecks, 1);
            if (!plan) continue;
            worst = Math.max(worst, plan.outcome.winning ? plan.value * 0.95 : Math.max(0, plan.value - 52) * 0.5 * this.threatWeight +
                    (position.scores[rival] === 0 ? this.firstLandValue * this.threatWeight : 0));
        }
        return worst;
    }

    endValue(position) {
        if (position.won) return position.won * WIN_VALUE;
        if (position.profile.empty > 0) return null;
        const { vertices, faces } = position;
        const { faceVertices } = this.graph;
        const { protectedPucks } = position.profile;
        // The engine declares a full-board result unless at least one player
        // can complete an unclaimed tile by stealing its one missing puck.
        for (let face = 0; face < faces.length; face++) {
            if (faces[face] !== EMPTY) continue;
            const corners = faceVertices[face];
            let a = EMPTY;
            let b = EMPTY;
            let countA = 0;
            let countB = 0;
            let unprotectedA = false;
            let unprotectedB = false;
            for (const vertex of corners) {
                const owner = vertices[vertex];
                if (a === EMPTY || a === owner) {
                    a = owner;
                    countA++;
                    unprotectedA ||= !protectedPucks[vertex];
                } else if (b === EMPTY || b === owner) {
                    b = owner;
                    countB++;
                    unprotectedB ||= !protectedPucks[vertex];
                }
            }
            if ((countA === corners.length - 1 && countB === 1 && unprotectedB) ||
                (countB === corners.length - 1 && countA === 1 && unprotectedA)) return null;
        }
        let rivalLand = 0;
        for (let player = 0; player < this.players; player++) {
            if (player !== this.me) rivalLand = Math.max(rivalLand, position.scores[player]);
        }
        const margin = position.scores[this.me] - rivalLand;
        return Math.sign(margin) * WIN_VALUE + margin;
    }

    choose(position, remaining) {
        position.profile = this.profile(position, this.me, remaining);
        const fallback = position.vertices.findIndex((owner, vertex) =>
            owner !== this.me && !position.profile.protectedPucks[vertex]);
        if (fallback === EMPTY) return EMPTY;
        this.prepareHints(position, position.profile.protectedPucks, remaining);
        let beam = [position];
        let completed = [];
        for (let depth = 0; depth < remaining; depth++) {
            const next = [];
            for (const parent of beam) {
                const choices = this.actions(parent, parent.profile, depth === 0);
                if (!choices.length && depth > 0) completed.push(parent);
                for (const action of choices) {
                    const child = this.advance(parent, action.vertex, action.outcome);
                    if (child.won === 1) return child.first;
                    child.profile = this.profile(child, this.me, remaining - depth - 1);
                    child.end = child.profile.empty === 0 || child.won ? this.endValue(child) : null;
                    const normal = child.profile.value + child.boxValue + child.tempo + this.noise[child.first];
                    child.value = child.end ?? normal;
                    if (depth === remaining - 1 && child.end === null) child.value -= this.refillDiscount(child);
                    // Keep tactical first actions in the beam long enough to finish the wall.
                    child.rank = child.value + (remaining - depth > 1 ? 0.28 * this.hints[child.first] : 0);
                    if (child.end !== null) completed.push(child);
                    else next.push(child);
                }
            }
            if (!next.length) break;
            next.sort((a, b) => b.rank - a.rank);
            const seen = new Set();
            const perFirst = new Map();
            beam = [];
            for (const child of next) {
                const key = child.profile.signature;
                const count = perFirst.get(child.first) || 0;
                if (seen.has(key) || count >= Math.ceil(this.width / 3)) continue;
                seen.add(key);
                perFirst.set(child.first, count + 1);
                beam.push(child);
                if (beam.length >= this.width) break;
            }
            if (depth === remaining - 1) completed = completed.concat(beam);
        }
        completed.sort((a, b) => b.value - a.value);
        let best = fallback;
        let value = -Infinity;
        const checked = new Map();
        let replies = 0;
        for (const child of completed) {
            if (child.value <= value || replies >= this.replies) break;
            const prior = checked.get(child.first) || 0;
            if (prior >= 3) continue;
            checked.set(child.first, prior + 1);
            replies++;
            const afterReply = child.end ?? (child.value - this.replyValue(child));
            if (afterReply > value) {
                value = afterReply;
                best = child.first;
            }
        }
        return best;
    }
}

export function chooseMove(context) {
    const action = specialMove(context);
    if (action !== null) return typeof action === 'object' ? targetForCapture(context, action) : action;
    const graph = buildBoardGraph(context.connectivity);
    if (!graph || graph.vertexCount === 0 || graph.faceCount === 0) return EMPTY;
    const search = new TurnSearch(graph, context);
    const vertices = new Int16Array(graph.vertexCount).fill(EMPTY);
    const faces = new Int16Array(graph.faceCount).fill(EMPTY);
    const scores = new Int16Array(search.players);
    for (const [vertex, owner] of context.vertexOwners) vertices[vertex] = owner;
    for (const [face, owner] of context.faceOwners) {
        faces[face] = owner;
        scores[owner]++;
    }
    for (let player = 0; player < scores.length; player++) {
        if (Number.isFinite(context.scores?.[player])) scores[player] = context.scores[player];
    }
    const position = {
        vertices, faces, scores, steals: [], first: EMPTY, risk: 0, boxesOpened: 0, boxValue: 0, tempo: 0
    };
    return search.choose(position, Math.min(4, Math.max(1, context.movesRemaining || 1)));
}
