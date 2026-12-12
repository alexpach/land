// Match the 2D map's drag threshold in CSS pixels.
const TAP_SLOP = 6;

export function bindGlobeInput(canvas, { onHover, onSelect }) {
    let tap = null;

    function withinTap(event) {
        return tap && tap.id === event.pointerId &&
            Math.hypot(event.clientX - tap.x, event.clientY - tap.y) <= TAP_SLOP;
    }

    function cancelTap() {
        tap = null;
    }

    // TrackballControls handles pointer capture, rotation and pinch zoom.
    canvas.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0 || tap) {
            cancelTap();
            return;
        }
        tap = { id: event.pointerId, x: event.clientX, y: event.clientY };
        if (event.pointerType === 'touch') onHover(event);
    });

    canvas.addEventListener('pointermove', event => {
        if (tap && !withinTap(event)) cancelTap();
        if (event.pointerType !== 'touch') onHover(event);
    });

    // A touch can also synthesize a click. Only pointerup commits a move.
    canvas.addEventListener('pointerup', event => {
        const select = withinTap(event);
        cancelTap();
        if (select) onSelect(event);
    });

    canvas.addEventListener('pointercancel', cancelTap);
    canvas.addEventListener('lostpointercapture', cancelTap);
}
