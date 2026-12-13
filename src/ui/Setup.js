import { createSeededRng } from '../game/Random.js';
import { DEFAULT_AI_STRATEGY, getInstalledModelStrategies, getStrategy, getStrategyDisplayName } from '../game/StrategyRegistry.js';

const lineupCookie = 'land_players=';
const maxNameLength = 12;

export function loadPlayerConfigs() {
    try {
        const entry = document.cookie.split(/;\s*/).find(part => part.startsWith(lineupCookie));
        if (!entry) return null;
        const seats = JSON.parse(decodeURIComponent(entry.slice(lineupCookie.length)));
        if (!Array.isArray(seats) || seats.length < 2 || seats.length > 8) return null;
        const configs = [];
        for (const seat of seats) {
            if (!seat || typeof seat.color !== 'string' || !/^#[0-9a-f]{6}$/i.test(seat.color)) return null;
            const { type, color, name, difficulty } = seat;
            if (type === 'human') {
                configs.push({ type, color, name: typeof name === 'string' ? name.slice(0, maxNameLength) : '', difficulty: null });
            } else if (type === 'ai') {
                configs.push({ type, color, difficulty: getStrategy(difficulty)?.id ?? DEFAULT_AI_STRATEGY });
            } else return null;
        }
        return configs;
    } catch {
        // Cookies may be blocked or contain data from an older build.
        return null;
    }
}

export function savePlayerConfigs(configs) {
    const seats = configs.map(({ type, color, name, difficulty }) => type === 'human'
        ? { type, color, name: name ?? '' }
        : { type, color, difficulty });
    try {
        const value = encodeURIComponent(JSON.stringify(seats));
        const secure = location.protocol === 'https:' ? '; Secure' : '';
        document.cookie = lineupCookie + value + '; Path=' + import.meta.env.BASE_URL +
            '; Max-Age=31536000; SameSite=Lax' + secure;
    } catch {
        // Keep the in-memory lineup usable when storage is unavailable.
    }
}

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
    ],
    cyclops: [
        '  y      y  ',
        '  #      #  ',
        '  ########  ',
        ' #yyyyyyyy# ',
        ' #yy####yy# ',
        '##y#cwwc#y##',
        '##y#cccc#y##',
        ' #yy####yy# ',
        '  ########  ',
        '    #bb#    ',
        '  ##yyyy##  ',
        '  ########  '
    ],
    cat: [
        ' #        # ',
        ' ##      ## ',
        ' #c######c# ',
        ' #cccccccc# ',
        ' #c######c# ',
        ' #c#y##y#c# ',
        ' #c#y##y#c# ',
        ' #cc####cc# ',
        '  ##cwwc##  ',
        '    ####    ',
        '   #cbbc#   ',
        '   ######   '
    ],
    visor: [
        '     ##     ',
        '    #cc#    ',
        '   ######   ',
        '  #wwwwww#  ',
        ' #w######w# ',
        'b##cccccc##b',
        'b##bbbbbb##b',
        ' #w######w# ',
        '  #ww##ww#  ',
        '   ######   ',
        '  #bbwwbb#  ',
        '  ########  '
    ],
    rover: [
        '        yy  ',
        '        ##  ',
        '  ########  ',
        ' #pppppppp# ',
        '##p##pp##p##',
        'cp#ww##ww#pc',
        'cp#cc##cc#pc',
        '##p##pp##p##',
        ' #ppp##ppp# ',
        '  ########  ',
        '   #pyyp#   ',
        '   ######   '
    ]
};

function portrait(type) {
    const colors = { '#':'#101936', h:'#633828', s:'#ffc992', w:'#fff', b:'#5785dc', c:'#69efff', y:'#ffd437', p:'#e19bff' };
    const paths = {};
    avatars[type].forEach((row, y) => [...row].forEach((key, x) => {
        if (colors[key]) paths[key] = (paths[key] ?? '') + 'M' + x + ' ' + y + 'h1v1h-1z';
    }));
    return '<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">' +
        Object.entries(paths).map(([key, d]) => '<path fill="' + colors[key] + '" d="' + d + '"/>').join('') + '</svg>';
}

const botPortraits = ['ai', 'cyclops', 'cat', 'visor', 'rover'];

export function randomModel(configs, rng = Math.random) {
    const models = getInstalledModelStrategies();
    const unused = models.filter(m => !configs.some(c => c.type === 'ai' && c.difficulty === m.id));
    const pool = unused.length ? unused : models;
    return pool[Math.floor(rng() * pool.length)]?.id ?? 'hard';
}

export function playerCard(config, index, edit, remove, botIndex) {
    const tile = document.createElement('div');
    tile.className = 'player-tile';
    tile.style.setProperty('--player-color', config.color);
    const ai = config.type === 'ai';
    const seat = 'P' + (index + 1);
    const button = document.createElement('button');
    button.className = 'player-edit';
    button.setAttribute('aria-label', 'Edit ' + seat + (ai ? ' AI' : ' Human'));
    button.innerHTML = portrait(ai ? botPortraits[botIndex % botPortraits.length] : 'human') +
        '<span class="seat">' + seat + '<span class="type">' + (ai ? 'AI' : 'Human') + '</span></span>';
    button.onclick = () => edit(index);
    tile.appendChild(button);
    if (ai) {
        const level = document.createElement('span');
        level.className = 'level';
        button.title = getStrategyDisplayName(config.difficulty);
        level.textContent = button.title.replace(/^AI - /, '').replace(' (Baseline)', '');
        button.setAttribute('aria-label', 'Edit ' + seat + ' AI, ' + button.title);
        button.appendChild(level);
    } else {
        const name = document.createElement('input');
        name.className = 'player-name';
        name.placeholder = 'Your name';
        name.setAttribute('aria-label', seat + ' name');
        name.maxLength = maxNameLength;
        name.autocomplete = 'off';
        name.spellcheck = false;
        name.value = config.name ?? '';
        name.oninput = () => { config.name = name.value; };
        name.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) name.blur(); };
        tile.appendChild(name);
    }
    if (remove) {
        const close = document.createElement('button');
        close.className = 'player-remove';
        close.setAttribute('aria-label', 'Remove ' + seat);
        close.textContent = '×';
        close.onclick = () => remove(index);
        tile.appendChild(close);
    }
    return tile;
}

// Align to the actual dialog, including any extra space Safari reserves for
// its side controls. Measuring the stage instead of the globe avoids feedback.
export function alignSetupStage(stage) {
    const panel = stage.querySelector('.setup-container');
    const align = () => {
        const bounds = stage.getBoundingClientRect();
        const rect = panel.getBoundingClientRect();
        if (!rect.width) return;
        const shift = (rect.left + rect.right - bounds.left - bounds.right) / 2;
        stage.style.setProperty('--panel-shift', shift + 'px');
        stage.style.setProperty('--panel-width', rect.width + 'px');
    };
    // The globe changes the stage's height. Observe its fixed viewport instead.
    const observer = new ResizeObserver(align);
    observer.observe(stage.parentElement);
    observer.observe(panel);
    window.visualViewport?.addEventListener('resize', align);
    // Flipping the device can move a side inset without resizing either box.
    screen.orientation?.addEventListener('change', () => requestAnimationFrame(align));
    align();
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

// The title shows a clipped canvas. Use its full diameter to make dragging
// feel the same on a phone in landscape and on a large display.
export function titleSpin(view, canvas, longitude, still) {
    let yaw = longitude, pitch = -.23, lastTime = 0, released = -10;
    let drag = null, velocity = 0;
    view.addEventListener('pointerdown', event => {
        if (event.button !== 0 || !event.isPrimary) return;
        const rect = canvas.getBoundingClientRect();
        const radius = rect.width / 2;
        if (Math.hypot(event.clientX - rect.left - radius, event.clientY - rect.top - radius) > radius) return;
        view.setPointerCapture(event.pointerId);
        drag = { id: event.pointerId, radius, x: event.clientX, y: event.clientY, time: event.timeStamp };
        velocity = 0;
    });
    view.addEventListener('pointermove', event => {
        if (event.pointerId !== drag?.id) return;
        const delta = (event.clientX - drag.x) / drag.radius * 1.45;
        yaw += delta;
        pitch += (event.clientY - drag.y) / drag.radius * 1.45;
        velocity = Math.min(4, Math.max(-4, delta * 1000 / Math.max(12, event.timeStamp - drag.time)));
        drag.x = event.clientX;
        drag.y = event.clientY;
        drag.time = event.timeStamp;
    });
    view.addEventListener('lostpointercapture', event => {
        if (event.pointerId !== drag?.id) return;
        if (still || event.timeStamp - drag.time > 90) velocity = 0;
        released = performance.now() / 1000;
        drag = null;
    });
    return (rotation, now) => {
        const dt = Math.max(0, Math.min(.08, now - lastTime));
        lastTime = now;
        if (!drag && !still) {
            const cruise = now - released > 2.5 ? .058 : 0;
            velocity += (cruise - velocity) * (1 - Math.exp(-4 * dt));
            yaw += velocity * dt;
        }
        rotation.set(pitch, yaw, -.06, 'XYZ');
    };
}
