const ConsoleHelper = require('../utils/ConsoleHelper');

class CacheMenu {
    constructor(game) {
        this.game = game;
        this.console = new ConsoleHelper();
    }

    async showClearCacheMenu() {
        this.console.clearScreen();
        this.console.printSection('Clear Image Cache');
        console.log('This will delete all cached images. Continue?');
        console.log('1. Yes, clear cache');
        console.log('2. No, go back');

        const answer = await this.console.askQuestion('\nChoose option: ');
        
        if (answer.trim() === '1') {
            this.console.printInfo('Clearing image cache...');
            await this.game.imageCache.clearCache();
            this.console.printSuccess('Image cache cleared!');

            const characters = this.game.gameState.getAllCharacters();
            characters.forEach(char => {
                char.cachedImagePath = null;
            });

            if (this.game.gameState.settings.autoSave) {
                await this.game.saveManager.saveGame(this.game.gameState);
            }
        } else {
            this.console.printInfo('Cache clearing cancelled.');
        }
    }
}

module.exports = CacheMenu;