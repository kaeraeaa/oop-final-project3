const ConsoleHelper = require('../utils/ConsoleHelper');

class SaveMenu {
    constructor(game) {
        this.game = game;
        this.console = new ConsoleHelper();
    }

    async showSaveMenu() {
        this.console.clearScreen();
        this.console.printSection('Save Game');

        const slotName = await this.console.askQuestion('Enter save slot name (or press Enter for autosave): ');
        const slot = slotName.trim() || 'autosave';

        this.console.printInfo(`Saving to slot: ${slot}...`);
        const success = await this.game.saveManager.saveGame(this.game.gameState, slot);
        
        if (success) {
            this.console.printSuccess('Game saved successfully!');
        } else {
            this.console.printError('Failed to save game');
        }
    }

    async showLoadMenu() {
        this.console.clearScreen();
        this.console.printSection('Load Game');

        const saves = await this.game.saveManager.listSaves();
        
        if (saves.length === 0) {
            this.console.printError('No save files found.');
            await this.console.waitForEnter();
            return;
        }

        console.log('\nAvailable saves:');
        saves.forEach((save, index) => {
            console.log(`${index + 1}. ${save.slot} - ${new Date(save.timestamp).toLocaleString()}`);
        });
        console.log(`${saves.length + 1}. Back to main menu`);

        const answer = await this.console.askQuestion(`\nChoose save to load (1-${saves.length + 1}): `);
        const option = parseInt(answer.trim());

        if (option === saves.length + 1) {
            return;
        }

        if (option >= 1 && option <= saves.length) {
            const selectedSave = saves[option - 1];
            this.console.printInfo(`Loading save: ${selectedSave.slot}...`);
            
            const success = await this.game.loadGame(selectedSave.slot);
            if (success) {
                this.console.printSuccess('Game loaded successfully!');
            } else {
                this.console.printError('Failed to load game');
            }
        } else {
            this.console.printError('Invalid option');
        }
    }
}

module.exports = SaveMenu;