export class GameLogger {
    constructor() {
        this.events = [];
        this.turnNumber = 1;
    }

    reset() {
        this.events = [];
        this.turnNumber = 1;
    }

    log(player, action, targetIndex = null, details = {}) {
        const event = {
            id: this.events.length + 1,
            turn: this.turnNumber,
            timestamp: new Date(),
            playerIndex: player ? player.id : null,
            playerName: player ? player.name : 'System',
            action: action,
            targetIndex: targetIndex,
            details: details
        };

        this.events.unshift(event);
        console.log(`[LOG] Turn ${this.turnNumber}: ${event.playerName} - ${action}`, details);
    }

    incrementTurn() {
        this.turnNumber++;
    }

    getHistory() {
        return this.events;
    }
}
