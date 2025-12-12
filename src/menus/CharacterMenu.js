const ConsoleHelper = require('../utils/ConsoleHelper');
const Validators = require('../utils/Validators');

class CharacterMenu {
    constructor(game) {
        this.game = game;
        this.console = new ConsoleHelper();
    }

    async showCreateCharacter() {
        this.console.clearScreen();
        this.console.printMenu('Create New Character', [
            'Warrior',
            'Mage',
            'Archer',
            'Back to main menu'
        ]);

        const typeAnswer = await this.console.askQuestion('\nChoose character type (1-4): ');
        
        if (typeAnswer === '4') {
            const MainMenu = require('./MainMenu');
            const mainMenu = new MainMenu(this.game);
            await mainMenu.show();
            return;
        }

        const name = await this.console.askQuestion('Enter character name: ');
        
        let type;
        switch(typeAnswer) {
            case '1':
                type = 'warrior';
                break;
            case '2':
                type = 'mage';
                break;
            case '3':
                type = 'archer';
                break;
            default:
                this.console.printError('Invalid character type');
                await this.console.waitForEnter();
                await this.showCreateCharacter();
                return;
        }

        const character = await this.game.createCharacter(type, name);
        if (character) {
            this.console.printSuccess('Character created successfully!');
            console.log(character.getDescription());
        }

        await this.console.waitForEnter();
        const MainMenu = require('./MainMenu');
        const mainMenu = new MainMenu(this.game);
        await mainMenu.show();
    }

    async showCreateCustomCharacter() {
        this.console.clearScreen();
        this.console.printSection('Create Custom Character');

        try {
            const name = await this.console.askQuestion('Enter character name: ');
            const type = await this.console.askQuestion('Enter character type: ');
            
            const health = await this.getValidNumber('Enter health points (1-1000): ', 1, 1000);
            const strength = await this.getValidNumber('Enter strength (1-100): ', 1, 100);
            const agility = await this.getValidNumber('Enter agility (1-100): ', 1, 100);
            
            const url = await this.console.askQuestion('Enter portrait URL (optional): ');
            const portraitUrl = url.trim() || `https://example.com/images/${type}.png`;

            const characterData = {
                name: name.trim(),
                type: type.trim(),
                health,
                strength,
                agility,
                portraitUrl
            };

            const validation = Validators.validateCharacterData(characterData);
            if (!validation.isValid) {
                validation.errors.forEach(error => this.console.printError(error));
                await this.console.waitForEnter();
                return await this.showCreateCustomCharacter();
            }

            const character = await this.game.createCustomCharacter(characterData);
            this.console.printSuccess('Custom character created!');
            console.log(character.getDescription());

            await this.console.waitForEnter();
            const MainMenu = require('./MainMenu');
            const mainMenu = new MainMenu(this.game);
            await mainMenu.show();
        } catch (error) {
            this.console.printError(`Error: ${error.message}`);
            await this.console.waitForEnter();
            await this.showCreateCustomCharacter();
        }
    }

    async getValidNumber(prompt, min, max) {
        while (true) {
            const input = await this.console.askQuestion(prompt);
            const num = parseInt(input);
            
            if (Validators.isValidNumber(num.toString(), min, max)) {
                return num;
            }
            
            this.console.printError(`Please enter a number between ${min} and ${max}`);
        }
    }
}

module.exports = CharacterMenu;