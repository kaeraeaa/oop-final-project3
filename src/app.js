const CharacterFactory = require('./classes/CharacterFactory');
const GameState = require('./classes/GameState');
const ImageCache = require('./classes/ImageCache');
const GameSaveManager = require('./classes/GameSaveManager');
const MainMenu = require('./menus/MainMenu');

class CharacterCatalogGame {
    constructor() {
        this.imageCache = new ImageCache();
        this.saveManager = new GameSaveManager();
        this.gameState = new GameState();
        this.isRunning = false;
    }

    async initialize() {
        console.log('Initializing Character Catalog Game...');
        
        const loadedSave = await this.saveManager.loadGame();
        if (loadedSave) {
            this.gameState = GameState.fromJSON(loadedSave.gameState);
            console.log('Game state loaded from last save');
        } else {
            await this.createSampleCharacters();
        }
        
        this.isRunning = true;
        await this.showMainMenu();
    }

    async createSampleCharacters() {
        const sampleCharacters = [
            CharacterFactory.createWarrior('Grom'),
            CharacterFactory.createMage('Elara'),
            CharacterFactory.createArcher('Legolas')
        ];
        
        sampleCharacters.forEach(character => {
            this.gameState.addCharacter(character);
        });
        
        console.log('Created sample characters');
    }

    async showMainMenu() {
        const mainMenu = new MainMenu(this);
        await mainMenu.show();
    }

    async createCharacter(type, name) {
        let character;
        
        switch (type.toLowerCase()) {
            case 'warrior':
                character = CharacterFactory.createWarrior(name);
                break;
            case 'mage':
                character = CharacterFactory.createMage(name);
                break;
            case 'archer':
                character = CharacterFactory.createArcher(name);
                break;
            default:
                console.log('Unknown character type');
                return null;
        }
        
        character.isPlayerCreated = true;
        this.gameState.addCharacter(character);
        
        if (this.gameState.settings.autoSave) {
            await this.saveManager.saveGame(this.gameState);
        }
        
        return character;
    }

    async createCustomCharacter(data) {
        const character = CharacterFactory.createCustomCharacter(data);
        this.gameState.addCharacter(character);
        
        if (this.gameState.settings.autoSave) {
            await this.saveManager.saveGame(this.gameState);
        }
        
        return character;
    }

    async listCharacters() {
        const characters = this.gameState.getAllCharacters();
        
        console.log('\n=== Character List ===');
        if (characters.length === 0) {
            console.log('No characters available.');
        } else {
            characters.forEach((char, index) => {
                console.log(`\n${index + 1}. ${char.getDescription()}`);
                console.log(`   Created: ${new Date(char.createdAt).toLocaleDateString()}`);
                console.log(`   Type: ${char.type.toUpperCase()}`);
                if (char.cachedImagePath) {
                    console.log(`   Image: Cached (${char.cachedImagePath})`);
                } else if (char.portraitUrl) {
                    console.log(`   Image: ${char.portraitUrl}`);
                }
                console.log(`   ID: ${char.id}`);
            });
        }
    }

    async cacheAllCharacterImages() {
        const characters = this.gameState.getAllCharacters();
        console.log(`\nFound ${characters.length} characters to process...`);
        
        let cachedCount = 0;
        for (const character of characters) {
            if (character.portraitUrl && !character.cachedImagePath) {
                console.log(`\nCaching image for ${character.name}...`);
                const cachedPath = await this.imageCache.downloadAndCacheImage(character.portraitUrl);
                if (cachedPath) {
                    character.cachedImagePath = cachedPath;
                    cachedCount++;
                    console.log(`✓ Cached successfully`);
                } else {
                    console.log(`✗ Failed to cache image`);
                }
            } else if (character.cachedImagePath) {
                console.log(`\n${character.name}: Already cached`);
            } else {
                console.log(`\n${character.name}: No image URL available`);
            }
        }
        
        console.log(`\n=== Cache Complete ===`);
        console.log(`Total characters: ${characters.length}`);
        console.log(`Newly cached: ${cachedCount}`);
        
        if (cachedCount > 0) {
            await this.saveManager.saveGame(this.gameState);
        }
        
        return cachedCount;
    }

    async deleteCharacterMenu() {
        const characters = this.gameState.getAllCharacters();
        
        if (characters.length === 0) {
            console.log('No characters to delete.');
            return;
        }
        
        console.log('\n=== Delete Character ===');
        console.log('Select character to delete:');
        
        characters.forEach((char, index) => {
            console.log(`${index + 1}. ${char.name} (${char.type}) - ID: ${char.id}`);
        });
        console.log(`${characters.length + 1}. Back to main menu`);
        
        const ConsoleHelper = require('./utils/ConsoleHelper');
        const consoleHelper = new ConsoleHelper();
        const answer = await consoleHelper.askQuestion(`\nChoose character to delete (1-${characters.length + 1}): `);
        const option = parseInt(answer.trim());
        
        if (option === characters.length + 1) {
            return;
        }
        
        if (option >= 1 && option <= characters.length) {
            const character = characters[option - 1];
            console.log(`\nDeleting character: ${character.name}...`);
            
            this.gameState.removeCharacter(character.id);
            console.log('✓ Character deleted!');
            
            if (this.gameState.settings.autoSave) {
                await this.saveManager.saveGame(this.gameState);
            }
        } else {
            console.log('Invalid option');
        }
    }

    async listSaves() {
        const saves = await this.saveManager.listSaves();
        
        if (saves.length === 0) {
            console.log('No save files found.');
        } else {
            console.log('\n=== List All Saves ===');
            saves.forEach((save, index) => {
                console.log(`\n${index + 1}. Slot: ${save.slot}`);
                console.log(`   Time: ${new Date(save.timestamp).toLocaleString()}`);
                console.log(`   Version: ${save.metadata?.version || 'unknown'}`);
            });
        }
    }

    async loadGame(slotName = null) {
        const saveData = await this.saveManager.loadGame(slotName);
        if (saveData) {
            this.gameState = GameState.fromJSON(saveData.gameState);
            return true;
        }
        return false;
    }

    async exitGame() {
        console.log('\nSaving game before exit...');
        
        try {
            await this.saveManager.saveGame(this.gameState);
            console.log('Game saved. Goodbye!');
            process.exit(0);
        } catch (error) {
            console.log('Error saving game:', error.message);
            console.log('Goodbye!');
            process.exit(0);
        }
    }
}

if (require.main === module) {
    const game = new CharacterCatalogGame();
    game.initialize();
}

module.exports = CharacterCatalogGame;