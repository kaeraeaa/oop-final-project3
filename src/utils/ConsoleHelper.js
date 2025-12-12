const readline = require('readline');

class ConsoleHelper {
    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    askQuestion(question) {
        return new Promise((resolve) => {
            this.rl.question(question, (answer) => {
                resolve(answer);
            });
        });
    }

    clearScreen() {
        console.clear();
    }

    printMenu(title, options) {
        console.log(`\n=== ${title} ===`);
        options.forEach((option, index) => {
            console.log(`${index + 1}. ${option}`);
        });
    }

    printSection(title) {
        console.log(`\n=== ${title} ===`);
    }

    printSuccess(message) {
        console.log(`✓ ${message}`);
    }

    printError(message) {
        console.log(`✗ ${message}`);
    }

    printInfo(message) {
        console.log(`ℹ ${message}`);
    }

    waitForEnter(message = '\nPress Enter to continue...') {
        return this.askQuestion(message);
    }

    close() {
        this.rl.close();
    }
}

module.exports = ConsoleHelper;