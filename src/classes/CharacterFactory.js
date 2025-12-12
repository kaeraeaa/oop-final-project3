
const Character = require('./Character');

class CharacterFactory {
    static createWarrior(name) {
        return new Character(
            this.generateId(),
            name,
            'warrior',
            100,
            15,
            5,
            'https://example.com/images/warrior.png'
        );
    }

    static createMage(name) {
        return new Character(
            this.generateId(),
            name,
            'mage',
            70,
            5,
            10,
            'https://example.com/images/mage.png'
        );
    }

    static createArcher(name) {
        return new Character(
            this.generateId(),
            name,
            'archer',
            85,
            8,
            12,
            'https://example.com/images/archer.png'
        );
    }

    static createCustomCharacter(data) {
        const character = new Character(
            this.generateId(),
            data.name,
            data.type,
            data.health,
            data.strength,
            data.agility,
            data.portraitUrl
        );
        character.isPlayerCreated = true;
        return character;
    }

    static generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
}

module.exports = CharacterFactory;