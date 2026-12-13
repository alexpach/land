import { createSeededRng } from '../game/Random.js';
import { getStrategyDisplayName } from '../game/StrategyRegistry.js';

// Small pixel portraits stay crisp at phone and desktop sizes.
const avatars = {
    human: [
        '    ####    ',
        '   #hhhh#   ',
        '  #hhhhhh#  ',
        '  #hhssss#  ',
        '  #ss#s#s#  ',
        '  #ssssss#  ',
        '   #swws#   ',
        '    #ss#    ',
        '  ##w##w##  ',
        ' #wwwbbwww# ',
        ' #wwbbbbww# ',
        ' ########## '
    ],
    ai: [
        '     yy     ',
        '     ##     ',
        '  ########  ',
        ' #wwwwwwww# ',
        ' #w######w# ',
        'b#w#cc#ccw#b',
        'b#w######w#b',
        ' #wwwbbwww# ',
        '  ########  ',
        '   #wwww#   ',
        '  #wwyyww#  ',
        '  ########  '
    ]
};

function portrait(type) {
    const colors = { '#':'#101936', h:'#633828', s:'#ffc992', w:'#fff', b:'#5785dc', c:'#69efff', y:'#ffd437' };
    const paths = {};
    avatars[type].forEach((row, y) => [...row].forEach((key, x) => {
        if (colors[key]) paths[key] = (paths[key] ?? '') + 'M' + x + ' ' + y + 'h1v1h-1z';
    }));
    return '<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">' +
        Object.entries(paths).map(([key, d]) => '<path fill="' + colors[key] + '" d="' + d + '"/>').join('') + '</svg>';
}

export function playerCard(config, index, edit) {
    const tile = document.createElement('button');
    tile.className = 'player-tile';
    tile.style.setProperty('--player-color', config.color);
    const type = config.type === 'ai' ? 'AI' : 'Human';
    tile.innerHTML = portrait(config.type) + '<span class="seat">P' + (index + 1) +
        '<span class="type">' + type + '</span></span>';
    if (config.type === 'ai') {
        const level = document.createElement('span');
        level.className = 'level';
        level.textContent = getStrategyDisplayName(config.difficulty).replace(/^AI - /, '').replace(' (Baseline)', '');
        tile.appendChild(level);
    }
    tile.onclick = () => edit(index);
    return tile;
}

export function setupStars() {
    const sky = document.createElement('canvas');
    sky.width = sky.height = 640;
    const ctx = sky.getContext('2d');
    const rng = createSeededRng('starry-night');
    for (let i = 0; i < 255; i++) {
        const x = Math.floor(rng() * sky.width), y = Math.floor(rng() * sky.height);
        ctx.fillStyle = ['#9bcaff', '#fff', '#a2aafa', '#ffe2af'][i % 4];
        ctx.globalAlpha = .28 + rng() * .72;
        const size = rng() < .84 ? 1 : 2;
        ctx.fillRect(x, y, size, size);
        if (i % 43 === 0) {
            ctx.fillRect(x - 2, y, 6, 2);
            ctx.fillRect(x, y - 3, 2, 8);
        }
    }
    return 'url(' + sky.toDataURL() + ')';
}
