
class Character {
    constructor(id, name, type, health, strength, agility, portraitUrl) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.health = health;
        this.strength = strength;
        this.agility = agility;
        this.portraitUrl = portraitUrl;
        this.createdAt = new Date().toISOString();
        this.isPlayerCreated = false;
        this.cachedImagePath = null;
    }

    getDescription() {
        return `${this.name} (${this.type}) - HP: ${this.health}, STR: ${this.strength}, AGI: ${this.agility}`;
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            type: this.type,
            health: this.health,
            strength: this.strength,
            agility: this.agility,
            portraitUrl: this.portraitUrl,
            createdAt: this.createdAt,
            isPlayerCreated: this.isPlayerCreated,
            cachedImagePath: this.cachedImagePath
        };
    }

    static fromJSON(data) {
        const character = new Character(
            data.id,
            data.name,
            data.type,
            data.health,
            data.strength,
            data.agility,
            data.portraitUrl
        );
        character.createdAt = data.createdAt;
        character.isPlayerCreated = data.isPlayerCreated || false;
        character.cachedImagePath = data.cachedImagePath || null;
        return character;
    }
}

module.exports = Character;