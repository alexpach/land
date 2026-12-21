/**
 * Chess-style Elo Rating Estimator (Bradley-Terry Maximum Likelihood / MAP)
 * for The Game of Land.
 *
 * Ratings strictly obey the standard chess logistic probability law:
 *   E(A vs B) = 1 / (1 + 10^(-(R_A + adv - R_B) / 400))
 *
 * Unlike sequential K-factor Elo, Bradley-Terry MLE is order-independent:
 * shuffling match order produces identical ratings, and every rating difference
 * directly predicts expected score (+100 Elo ≈ 64%, +200 ≈ 76%, +400 ≈ 91%).
 *
 * A mild zero-mean Gaussian prior (default σ = 400 Elo) guarantees a unique,
 * finite solution even on small tournaments or undefeated (100%) entrants,
 * while remaining virtually unbiased on full leagues.
 */

export const ELO_SCALE = 400;
export const DEFAULT_BASE_ELO = 1500;
export const DEFAULT_PRIOR_STD_ELO = 400;
export const DEFAULT_FIRST_ADVANTAGE_PRIOR_STD_ELO = 150;
export const Z_95 = 1.959963984540054;

const LN10 = Math.LN10;
const ELO_TO_LOGIT = LN10 / ELO_SCALE;
const LOGIT_TO_ELO = ELO_SCALE / LN10;

function sigmoid(z) {
    if (z >= 0) {
        const ez = Math.exp(-z);
        return 1 / (1 + ez);
    }
    const ez = Math.exp(z);
    return ez / (1 + ez);
}

/**
 * Expected score (win probability + 0.5 * draw probability) for player A
 * against player B under the chess Elo logistic curve.
 */
export function expectedScore(ratingA, ratingB, firstPlayerAdvantage = 0) {
    return sigmoid((ratingA + firstPlayerAdvantage - ratingB) * ELO_TO_LOGIT);
}

/**
 * Convert an expected score rate in (0, 1) to an Elo rating difference.
 */
export function eloDiffFromScore(scoreRate) {
    if (!(scoreRate > 0 && scoreRate < 1)) {
        throw new RangeError('scoreRate must be strictly between 0 and 1');
    }
    return -ELO_SCALE * Math.log10((1 / scoreRate) - 1);
}

/**
 * Invert a small dense symmetric positive-definite matrix via Gauss-Jordan
 * elimination with partial pivoting. Returns null if singular.
 */
function invertMatrix(matrix) {
    const n = matrix.length;
    const aug = new Array(n);
    for (let i = 0; i < n; i++) {
        const row = new Float64Array(2 * n);
        for (let j = 0; j < n; j++) row[j] = matrix[i][j];
        row[n + i] = 1;
        aug[i] = row;
    }

    for (let col = 0; col < n; col++) {
        let pivotRow = col;
        let maxAbs = Math.abs(aug[col][col]);
        for (let r = col + 1; r < n; r++) {
            const v = Math.abs(aug[r][col]);
            if (v > maxAbs) {
                maxAbs = v;
                pivotRow = r;
            }
        }
        if (maxAbs < 1e-12) return null;
        if (pivotRow !== col) {
            const tmp = aug[col];
            aug[col] = aug[pivotRow];
            aug[pivotRow] = tmp;
        }
        const piv = aug[col][col];
        const pivRow = aug[col];
        for (let j = col; j < 2 * n; j++) pivRow[j] /= piv;

        for (let r = 0; r < n; r++) {
            if (r === col) continue;
            const factor = aug[r][col];
            if (factor === 0) continue;
            const row = aug[r];
            for (let j = col; j < 2 * n; j++) {
                row[j] -= factor * pivRow[j];
            }
        }
    }

    const inv = new Array(n);
    for (let i = 0; i < n; i++) {
        inv[i] = aug[i].slice(n);
    }
    return inv;
}

/**
 * Solve A * x = b using Gaussian elimination with partial pivoting.
 */
function solveLinearSystem(matrix, rhs) {
    const n = matrix.length;
    const a = matrix.map(row => Float64Array.from(row));
    const b = Float64Array.from(rhs);

    for (let col = 0; col < n; col++) {
        let pivotRow = col;
        let maxAbs = Math.abs(a[col][col]);
        for (let r = col + 1; r < n; r++) {
            const v = Math.abs(a[r][col]);
            if (v > maxAbs) {
                maxAbs = v;
                pivotRow = r;
            }
        }
        if (maxAbs < 1e-12) return null;
        if (pivotRow !== col) {
            const tmp = a[col]; a[col] = a[pivotRow]; a[pivotRow] = tmp;
            const tb = b[col]; b[col] = b[pivotRow]; b[pivotRow] = tb;
        }
        const piv = a[col][col];
        const pivRow = a[col];
        for (let r = col + 1; r < n; r++) {
            const factor = a[r][col] / piv;
            if (factor === 0) continue;
            const row = a[r];
            for (let j = col; j < n; j++) row[j] -= factor * pivRow[j];
            b[r] -= factor * b[col];
        }
    }

    const x = new Float64Array(n);
    for (let i = n - 1; i >= 0; i--) {
        let sum = b[i];
        const row = a[i];
        for (let j = i + 1; j < n; j++) sum -= row[j] * x[j];
        x[i] = sum / row[i];
    }
    return x;
}

/**
 * Normalize match records into { seat0Id, seat1Id, score0 } tuples.
 * Supports TournamentEngine summary matches, raw { spec, metrics } entries,
 * or simple { first, second, score } / { first, second, winner } objects.
 */
function normalizeMatches(matches) {
    const out = [];
    for (const m of matches) {
        if (!m) continue;
        let seat0Id = null;
        let seat1Id = null;
        let score0 = null;

        if (m.seat0Id != null && m.seat1Id != null) {
            seat0Id = m.seat0Id;
            seat1Id = m.seat1Id;
            if (typeof m.score0 === 'number') score0 = m.score0;
            else if (m.isDraw || m.winnerSeat === -1 || m.winnerId == null) score0 = 0.5;
            else score0 = m.winnerSeat === 0 || m.winnerId === seat0Id ? 1 : 0;
        } else if (m.spec && m.metrics && Array.isArray(m.spec.strategies) && m.spec.strategies.length === 2) {
            [seat0Id, seat1Id] = m.spec.strategies;
            score0 = m.metrics.winner === 0 ? 1 : (m.metrics.winner === 1 ? 0 : 0.5);
        } else if (m.first != null && m.second != null) {
            seat0Id = m.first;
            seat1Id = m.second;
            if (typeof m.score === 'number') score0 = m.score;
            else if (m.winner === seat0Id) score0 = 1;
            else if (m.winner === seat1Id) score0 = 0;
            else score0 = 0.5;
        }

        if (seat0Id == null || seat1Id == null || seat0Id === seat1Id || score0 == null) continue;
        out.push({ seat0Id, seat1Id, score0 });
    }
    return out;
}

/**
 * Estimate Chess-style Bradley-Terry Elo ratings and 95% confidence intervals
 * from a list of 2-player matches.
 *
 * @param {string[]} entrants - Entrant IDs to include in the rating table.
 * @param {Array} matches - Match outcomes (summary matches, {spec, metrics}, or {first, second, winner|score}).
 * @param {object} [options]
 * @param {string|null} [options.anchorId='hard'] - Preferred anchor entrant pinned to anchorRating when it has played games.
 * @param {number} [options.anchorRating=1500] - Rating assigned to the anchor (or pool mean when anchorId is absent).
 * @param {number} [options.priorStdElo=400] - Zero-mean Gaussian prior std in Elo points for regularization.
 * @param {boolean} [options.modelFirstPlayerAdvantage=true] - Estimate global first-seat advantage in Elo.
 * @param {number} [options.firstAdvantagePriorStdElo=150] - Gaussian prior std for first-seat advantage in Elo.
 * @param {number} [options.maxIterations=50] - Maximum damped Newton-Raphson iterations.
 * @returns {{
 *   scale: number,
 *   model: string,
 *   anchorId: string|null,
 *   anchorRating: number,
 *   firstPlayerAdvantage: number,
 *   firstPlayerAdvantageError: number|null,
 *   ratingsById: Record<string, { elo: number|null, eloError: number|null, games: number }>
 * }}
 */
export function computeEloRatings(entrants = [], matches = [], options = {}) {
    const {
        anchorId = 'hard',
        anchorRating = DEFAULT_BASE_ELO,
        priorStdElo = DEFAULT_PRIOR_STD_ELO,
        modelFirstPlayerAdvantage = true,
        firstAdvantagePriorStdElo = DEFAULT_FIRST_ADVANTAGE_PRIOR_STD_ELO,
        maxIterations = 50
    } = options;

    const normalized = normalizeMatches(matches);
    const idSet = new Set(entrants.filter(Boolean));
    const gamesById = new Map();
    for (const id of idSet) gamesById.set(id, 0);

    for (const m of normalized) {
        idSet.add(m.seat0Id);
        idSet.add(m.seat1Id);
        gamesById.set(m.seat0Id, (gamesById.get(m.seat0Id) || 0) + 1);
        gamesById.set(m.seat1Id, (gamesById.get(m.seat1Id) || 0) + 1);
    }

    const activeIds = Array.from(idSet).filter(id => (gamesById.get(id) || 0) > 0);
    const ratingsById = {};
    for (const id of idSet) {
        ratingsById[id] = { elo: null, eloError: null, games: gamesById.get(id) || 0 };
    }

    if (activeIds.length < 2 || normalized.length === 0) {
        return {
            scale: ELO_SCALE,
            model: 'bradley-terry-elo',
            anchorId: null,
            anchorRating,
            firstPlayerAdvantage: 0,
            firstPlayerAdvantageError: null,
            ratingsById
        };
    }

    const n = activeIds.length;
    const idxById = new Map(activeIds.map((id, i) => [id, i]));
    const indexedMatches = normalized.map(m => ({
        i: idxById.get(m.seat0Id),
        j: idxById.get(m.seat1Id),
        s: m.score0
    }));

    const useAdv = Boolean(modelFirstPlayerAdvantage);
    const dim = n + (useAdv ? 1 : 0);
    const lambda = priorStdElo > 0 ? 1 / ((priorStdElo * ELO_TO_LOGIT) ** 2) : 1e-8;
    const lambdaAdv = firstAdvantagePriorStdElo > 0
        ? 1 / ((firstAdvantagePriorStdElo * ELO_TO_LOGIT) ** 2)
        : 1e-8;

    const params = new Float64Array(dim);

    const logPosterior = (x) => {
        let ll = 0;
        const adv = useAdv ? x[n] : 0;
        for (let k = 0; k < indexedMatches.length; k++) {
            const { i, j, s } = indexedMatches[k];
            const z = x[i] + adv - x[j];
            // Numerically stable s*log(sigmoid(z)) + (1-s)*log(1-sigmoid(z)) = s*z - log(1 + exp(z))
            const log1pExp = z > 0 ? z + Math.log1p(Math.exp(-z)) : Math.log1p(Math.exp(z));
            ll += s * z - log1pExp;
        }
        let pen = 0;
        for (let i = 0; i < n; i++) pen += x[i] * x[i];
        ll -= 0.5 * lambda * pen;
        if (useAdv) ll -= 0.5 * lambdaAdv * x[n] * x[n];
        return ll;
    };

    const buildGradAndHess = (x) => {
        const g = new Float64Array(dim);
        const H = Array.from({ length: dim }, () => new Float64Array(dim));
        const adv = useAdv ? x[n] : 0;

        for (let k = 0; k < indexedMatches.length; k++) {
            const { i, j, s } = indexedMatches[k];
            const z = x[i] + adv - x[j];
            const p = sigmoid(z);
            const w = p * (1 - p);
            const d = s - p;

            g[i] += d;
            g[j] -= d;
            H[i][i] += w;
            H[j][j] += w;
            H[i][j] -= w;
            H[j][i] -= w;

            if (useAdv) {
                g[n] += d;
                H[n][n] += w;
                H[i][n] += w;
                H[n][i] += w;
                H[j][n] -= w;
                H[n][j] -= w;
            }
        }

        for (let i = 0; i < n; i++) {
            g[i] -= lambda * x[i];
            H[i][i] += lambda;
        }
        if (useAdv) {
            g[n] -= lambdaAdv * x[n];
            H[n][n] += lambdaAdv;
        }
        return { g, H };
    };

    let currentObj = logPosterior(params);
    for (let iter = 0; iter < maxIterations; iter++) {
        const { g, H } = buildGradAndHess(params);
        const step = solveLinearSystem(H, g);
        if (!step) break;

        let maxStep = 0;
        for (let k = 0; k < dim; k++) {
            const a = Math.abs(step[k]);
            if (a > maxStep) maxStep = a;
        }
        if (maxStep < 1e-11) break;

        // Backtracking line search ensures monotonic ascent on every iteration
        let alpha = 1;
        const trial = new Float64Array(dim);
        while (alpha >= 1e-6) {
            for (let k = 0; k < dim; k++) trial[k] = params[k] + alpha * step[k];
            const trialObj = logPosterior(trial);
            if (trialObj >= currentObj - 1e-12) {
                params.set(trial);
                currentObj = trialObj;
                break;
            }
            alpha *= 0.5;
        }
        if (alpha < 1e-6) break;
    }

    const { H } = buildGradAndHess(params);
    const cov = invertMatrix(H);

    let resolvedAnchorId = null;
    let offsetLogit = 0;
    if (anchorId && idxById.has(anchorId)) {
        resolvedAnchorId = anchorId;
        offsetLogit = params[idxById.get(anchorId)];
    } else {
        let sum = 0;
        for (let i = 0; i < n; i++) sum += params[i];
        offsetLogit = sum / n;
    }

    // Pool-centered 95% confidence interval half-widths (matching BayesElo/Ordo convention)
    const invN = 1 / n;
    for (let i = 0; i < n; i++) {
        const id = activeIds[i];
        const elo = anchorRating + (params[i] - offsetLogit) * LOGIT_TO_ELO;
        let eloError = null;
        if (cov) {
            let variance = 0;
            for (let a = 0; a < n; a++) {
                const va = (a === i ? 1 : 0) - invN;
                for (let b = 0; b < n; b++) {
                    const vb = (b === i ? 1 : 0) - invN;
                    variance += va * cov[a][b] * vb;
                }
            }
            eloError = Z_95 * LOGIT_TO_ELO * Math.sqrt(Math.max(0, variance));
        }
        ratingsById[id] = {
            elo,
            eloError,
            games: gamesById.get(id) || 0
        };
    }

    const firstPlayerAdvantage = useAdv ? params[n] * LOGIT_TO_ELO : 0;
    const firstPlayerAdvantageError = useAdv && cov
        ? Z_95 * LOGIT_TO_ELO * Math.sqrt(Math.max(0, cov[n][n]))
        : null;

    return {
        scale: ELO_SCALE,
        model: 'bradley-terry-elo',
        anchorId: resolvedAnchorId,
        anchorRating,
        firstPlayerAdvantage,
        firstPlayerAdvantageError,
        ratingsById
    };
}
