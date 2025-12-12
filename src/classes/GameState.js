class GameState {
    constructor() {
        this.characters = [];
        this.playerCharacters = [];
        this.currentLevel = 1;
        this.playerScore = 0;
        this.gameStarted = false;
        this.lastPlayed = null;
        this.settings = {
            difficulty: 'normal',
            autoSave: true
        };
    }

    addCharacter(character) {
        if (character.isPlayerCreated) {
            this.playerCharacters.push(character);
        } else {
            this.characters.push(character);
        }
    }

    removeCharacter(characterId) {
        this.characters = this.characters.filter(c => c.id !== characterId);
        this.playerCharacters = this.playerCharacters.filter(c => c.id !== characterId);
    }

    getCharacter(characterId) {
        return [...this.characters, ...this.playerCharacters].find(c => c.id === characterId);
    }

    getAllCharacters() {
        return [...this.characters, ...this.playerCharacters];
    }

    startGame() {
        this.gameStarted = true;
        this.lastPlayed = new Date().toISOString();
    }

    toJSON() {
        return {
            characters: this.characters.map(c => this.characterToJSON(c)),
            playerCharacters: this.playerCharacters.map(c => this.characterToJSON(c)),
            currentLevel: this.currentLevel,
            playerScore: this.playerScore,
            gameStarted: this.gameStarted,
            lastPlayed: this.lastPlayed,
            settings: this.settings
        };
    }

    characterToJSON(character) {
        return {
            id: character.id,
            name: character.name,
            type: character.type,
            health: character.health,
            strength: character.strength,
            agility: character.agility,
            portraitUrl: character.portraitUrl,
            createdAt: character.createdAt,
            isPlayerCreated: character.isPlayerCreated,
            cachedImagePath: character.cachedImagePath
        };
    }

    static fromJSON(data) {
        const gameState = new GameState();
        const Character = require('./Character');
        
        gameState.characters = data.characters.map(c => Character.fromJSON(c));
        gameState.playerCharacters = data.playerCharacters.map(c => Character.fromJSON(c));
        gameState.currentLevel = data.currentLevel;
        gameState.playerScore = data.playerScore;
        gameState.gameStarted = data.gameStarted;
        gameState.lastPlayed = data.lastPlayed;
        gameState.settings = data.settings || { difficulty: 'normal', autoSave: true };
        
        return gameState;
    }
}

module.exports = GameState;