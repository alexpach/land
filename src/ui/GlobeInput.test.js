// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { bindGlobeInput } from './GlobeInput.js';

function setup(pointerType = 'touch') {
    const canvas = document.createElement('canvas');
    const onSelect = vi.fn();
    const onHover = vi.fn();
    bindGlobeInput(canvas, { onSelect, onHover });

    function send(type, overrides = {}) {
        canvas.dispatchEvent(new PointerEvent(type, {
            pointerType, pointerId: 1, isPrimary: true, clientX: 100, clientY: 100, ...overrides
        }));
    }
    return { canvas, send, onSelect, onHover };
}

describe('globe placement', () => {
    it('ignores a tap when input is locked at either end of the gesture', () => {
        const canvas = document.createElement('canvas');
        const onSelect = vi.fn();
        let enabled = false;
        bindGlobeInput(canvas, { onHover: vi.fn(), onSelect, canSelect: () => enabled });
        for (const type of ['pointerdown', 'pointerup', 'pointerdown', 'pointerup']) {
            canvas.dispatchEvent(new PointerEvent(type, { isPrimary: true, pointerId: 1 }));
            if (type === 'pointerdown') enabled = !enabled;
        }
        expect(onSelect).not.toHaveBeenCalled();
    });

    it('selects once per stationary tap even with a compatibility click, and allows a second tap to undo', () => {
        const { canvas, send, onSelect } = setup();
        for (let i = 1; i <= 2; i++) {
            send('pointerdown');
            canvas.dispatchEvent(new Event('touchstart'));
            send('pointerup');
            canvas.dispatchEvent(new Event('touchend'));
            canvas.click();
            expect(onSelect).toHaveBeenCalledTimes(i);
        }
    });

    it('uses the release position after small finger movement', () => {
        const { send, onSelect } = setup();
        send('pointerdown');
        send('pointermove', { clientX: 102 });
        send('pointerup', { clientX: 103 });
        expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ clientX: 103 }));
    });

    it('rejects drags even when the finger returns to the start or skips move events', () => {
        const { send, onSelect } = setup();
        send('pointerdown');
        send('pointermove', { clientY: 140 });
        send('pointerup');
        send('pointerdown');
        send('pointerup', { clientY: 140 });
        expect(onSelect).not.toHaveBeenCalled();
    });

    it('ignores both fingers of a pinch and accepts the next tap', () => {
        const { send, onSelect } = setup();
        const second = { pointerId: 2, isPrimary: false };
        send('pointerdown');
        send('pointerdown', second);
        send('pointerup', second);
        send('pointerup');
        expect(onSelect).not.toHaveBeenCalled();
        send('pointerdown');
        send('pointerup');
        expect(onSelect).toHaveBeenCalledOnce();
    });

    it.each(['pointercancel', 'lostpointercapture'])('abandons a tap on %s', type => {
        const { send, onSelect } = setup();
        send('pointerdown');
        send(type);
        send('pointerup');
        expect(onSelect).not.toHaveBeenCalled();
    });

    it('keeps mouse hover and primary clicks working', () => {
        const { send, onSelect, onHover } = setup('mouse');
        send('pointermove');
        expect(onHover).toHaveBeenCalledOnce();
        send('pointerdown', { button: 2 });
        send('pointerup', { button: 2 });
        expect(onSelect).not.toHaveBeenCalled();
        send('pointerdown');
        send('pointerup');
        expect(onSelect).toHaveBeenCalledOnce();
    });
});
