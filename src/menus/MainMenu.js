const ConsoleHelper = require('../utils/ConsoleHelper');

class MainMenu {
    constructor(game) {
        this.game = game;
        this.console = new ConsoleHelper();
    }

    async show() {
        this.console.clearScreen();
        this.console.printMenu('Character Catalog Game', [
            'Create new character',
            'List all characters',
            'Cache character images',
            'Save game',
            'Load game',
            'List all saves',
            'Create custom character',
            'Delete character',
            'Clear image cache',
            'Exit'
        ]);

        const answer = await this.console.askQuestion('\nChoose an option (1-10): ');
        await this.handleChoice(answer.trim());
    }

    async handleChoice(choice) {
        switch(choice) {
            case '1':
                const CharacterMenu = require('./CharacterMenu');
                const characterMenu = new CharacterMenu(this.game);
                await characterMenu.showCreateCharacter();
                break;
            case '2':
                await this.game.listCharacters();
                await this.console.waitForEnter();
                await this.show();
                break;
            case '3':
                await this.game.cacheAllCharacterImages();
                await this.console.waitForEnter();
                await this.show();
                break;
            case '4':
                const SaveMenu = require('./SaveMenu');
                const saveMenu = new SaveMenu(this.game);
                await saveMenu.showSaveMenu();
                await this.show();
                break;
            case '5':
                const SaveMenu2 = require('./SaveMenu');
                const saveMenu2 = new SaveMenu2(this.game);
                await saveMenu2.showLoadMenu();
                await this.show();
                break;
            case '6':
                await this.game.listSaves();
                await this.console.waitForEnter();
                await this.show();
                break;
            case '7':
                const CharacterMenu2 = require('./CharacterMenu');
                const characterMenu2 = new CharacterMenu2(this.game);
                await characterMenu2.showCreateCustomCharacter();
                break;
            case '8':
                await this.game.deleteCharacterMenu();
                await this.show();
                break;
            case '9':
                const CacheMenu = require('./CacheMenu');
                const cacheMenu = new CacheMenu(this.game);
                await cacheMenu.showClearCacheMenu();
                await this.show();
                break;
            case '10':
                await this.game.exitGame();
                break;
            default:
                this.console.printError('Invalid option. Please try again.');
                await this.console.waitForEnter();
                await this.show();
                break;
        }
    }
}

module.exports = MainMenu;