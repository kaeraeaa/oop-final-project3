class Validators {
    static isValidNumber(input, min = 1, max = Infinity) {
        const num = parseInt(input);
        return !isNaN(num) && num >= min && num <= max;
    }

    static isValidString(input, minLength = 1) {
        return typeof input === 'string' && input.trim().length >= minLength;
    }

    static isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }

    static validateCharacterData(data) {
        const errors = [];
        
        if (!this.isValidString(data.name, 2)) {
            errors.push('Name must be at least 2 characters long');
        }
        
        if (!this.isValidString(data.type, 2)) {
            errors.push('Type must be at least 2 characters long');
        }
        
        if (!this.isValidNumber(data.health.toString(), 1, 1000)) {
            errors.push('Health must be a number between 1 and 1000');
        }
        
        if (!this.isValidNumber(data.strength.toString(), 1, 100)) {
            errors.push('Strength must be a number between 1 and 100');
        }
        
        if (!this.isValidNumber(data.agility.toString(), 1, 100)) {
            errors.push('Agility must be a number between 1 and 100');
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }
}

module.exports = Validators;