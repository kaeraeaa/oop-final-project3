
const fs = require('fs').promises;
const path = require('path');

class GameSaveManager {
    constructor(savesDir = './data/savedGames') {
        this.savesDir = savesDir;
        this.currentSaveSlot = 'autosave';
        this.initSavesDir();
    }

    async initSavesDir() {
        try {
            await fs.mkdir(this.savesDir, { recursive: true });
        } catch (error) {
            console.error('Error creating saves directory:', error);
        }
    }

    async saveGame(gameState, slotName = null) {
        try {
            const slot = slotName || this.currentSaveSlot;
            const savePath = path.join(this.savesDir, `${slot}.json`);
            
            const saveData = {
                timestamp: new Date().toISOString(),
                gameState: gameState.toJSON(),
                metadata: {
                    version: '1.0',
                    saveSlot: slot
                }
            };

            await fs.writeFile(savePath, JSON.stringify(saveData, null, 2));
            console.log(`Game saved successfully to slot: ${slot}`);
            return true;
        } catch (error) {
            console.error('Error saving game:', error);
            return false;
        }
    }

    async loadGame(slotName = null) {
        try {
            const slot = slotName || this.currentSaveSlot;
            const savePath = path.join(this.savesDir, `${slot}.json`);
            
            const data = await fs.readFile(savePath, 'utf8');
            const saveData = JSON.parse(data);
            
            console.log(`Game loaded successfully from slot: ${slot}`);
            return saveData;
        } catch (error) {
            if (error.code === 'ENOENT') {
                console.log(`No save file found for slot: ${slotName || this.currentSaveSlot}`);
            } else {
                console.error('Error loading game:', error);
            }
            return null;
        }
    }

    async listSaves() {
        try {
            const files = await fs.readdir(this.savesDir);
            const saves = [];
            
            for (const file of files) {
                if (file.endsWith('.json')) {
                    const filePath = path.join(this.savesDir, file);
                    const data = await fs.readFile(filePath, 'utf8');
                    const saveData = JSON.parse(data);
                    
                    saves.push({
                        slot: file.replace('.json', ''),
                        timestamp: saveData.timestamp,
                        metadata: saveData.metadata
                    });
                }
            }
            
            return saves.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        } catch (error) {
            console.error('Error listing saves:', error);
            return [];
        }
    }

    async deleteSave(slotName) {
        try {
            const savePath = path.join(this.savesDir, `${slotName}.json`);
            await fs.unlink(savePath);
            console.log(`Save slot deleted: ${slotName}`);
            return true;
        } catch (error) {
            console.error('Error deleting save:', error);
            return false;
        }
    }

    setCurrentSaveSlot(slotName) {
        this.currentSaveSlot = slotName;
    }
}

module.exports = GameSaveManager;