// @vitest-environment jsdom
// @vitest-environment-options {"url":"https://example.test/land/"}
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../game/registerInstalledBots.js';
import { DEFAULT_AI_STRATEGY, getInstalledModelStrategies } from '../game/StrategyRegistry.js';
import { loadPlayerConfigs, playerCard, randomModel, savePlayerConfigs } from './Setup.js';

describe('remembered player lineup', () => {
    afterEach(() => {
        vi.restoreAllMocks();
        document.cookie = 'land_players=; Max-Age=0; Path=' + import.meta.env.BASE_URL;
    });

    it('restores seat order, colors, human names and exact bot selections without match state', () => {
        const seats = [
            { type: 'human', color: '#ff0000', name: 'Zoë & 李;=🍀', difficulty: null },
            { type: 'ai', color: '#00ff00', difficulty: 'sol-6-2-high' },
            { type: 'human', color: '#FF8800', name: '', difficulty: null },
            { type: 'ai', color: '#33FFFF', difficulty: 'medium' }
        ];
        savePlayerConfigs(seats.map(p => ({ ...p, torpedoes: 2 })));
        expect(loadPlayerConfigs()).toEqual(seats);
        expect(document.cookie).not.toContain('torpedoes');
        savePlayerConfigs(seats.slice(1));
        expect(loadPlayerConfigs()).toEqual(seats.slice(1));
    });

    it('falls back for missing bots and ignores invalid or unavailable cookies', () => {
        expect(loadPlayerConfigs()).toBeNull();
        savePlayerConfigs([
            { type: 'human', color: '#FF3333', name: 'Jo' },
            { type: 'ai', color: '#00ff00', difficulty: 'removed-bot' }
        ]);
        expect(loadPlayerConfigs()[1].difficulty).toBe(DEFAULT_AI_STRATEGY);
        for (const value of ['%xx', '[]', '[null,null]']) {
            document.cookie = 'land_players=' + value + '; Path=' + import.meta.env.BASE_URL;
            expect(loadPlayerConfigs()).toBeNull();
        }
        vi.spyOn(document, 'cookie', 'get').mockImplementation(() => { throw new Error('blocked'); });
        expect(loadPlayerConfigs()).toBeNull();
    });
});

describe('player setup', () => {
    it('draws from unused installed models and keeps the starting AI available for manual selection', () => {
        const models = getInstalledModelStrategies().map(m => m.id);
        const seats = [{ type: 'ai', difficulty: DEFAULT_AI_STRATEGY }];
        while (seats.length < 8) {
            const difficulty = randomModel(seats, () => .5);
            expect(models).toContain(difficulty);
            expect(seats.some(s => s.difficulty === difficulty)).toBe(false);
            seats.push({ type: 'ai', difficulty });
        }
        expect(randomModel(models.map(difficulty => ({ type: 'ai', difficulty })), () => 0)).toBe(models[0]);
    });

    it('keeps typing, editing and removing separate and preserves the entered name on redraw', () => {
        const config = { type: 'human', color: '#f00' };
        const edit = vi.fn(), remove = vi.fn();
        const card = () => playerCard(config, 2, edit, remove, 0);
        const input = card().querySelector('input');
        input.click();
        input.value = 'Sam & Jo';
        input.dispatchEvent(new Event('input'));
        expect(card().querySelector('input').value).toBe(input.value);
        expect(edit).not.toHaveBeenCalled();
        card().querySelector('.player-edit').click();
        card().querySelector('.player-remove').click();
        expect(edit).toHaveBeenCalledExactlyOnceWith(2);
        expect(remove).toHaveBeenCalledExactlyOnceWith(2);
    });

    it('gives consecutive AI seats different portraits and retains full model names for accessibility', () => {
        const config = { type: 'ai', color: '#0f0', difficulty: 'mythos-5-2-high' };
        const cards = Array.from({ length: 5 }, (_, i) => playerCard(config, i, vi.fn(), null, i));
        expect(new Set(cards.map(c => c.querySelector('svg').innerHTML)).size).toBe(5);
        expect(cards[0].querySelector('.level').textContent).toBe('Mythos 5.2');
        expect(cards[0].querySelector('button').getAttribute('aria-label')).toBe('Edit P1 AI, Mythos 5.2');
        expect(cards[0].querySelector('input')).toBeNull();
    });
});
