
const fs = require('fs').promises;
const path = require('path');
const axios = require('axios');

class ImageCache {
    constructor(cacheDir = './data/cachedImages') {
        this.cacheDir = cacheDir;
        this.initCacheDir();
    }

    async initCacheDir() {
        try {
            await fs.mkdir(this.cacheDir, { recursive: true });
        } catch (error) {
            console.error('Error creating cache directory:', error);
        }
    }

    getImageNameFromUrl(url) {
        const urlObj = new URL(url);
        const filename = path.basename(urlObj.pathname);
        const hash = this.simpleHash(url);
        return `${hash}_${filename}`;
    }

    simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash).toString(16);
    }

    async downloadAndCacheImage(url) {
        try {
            const imageName = this.getImageNameFromUrl(url);
            const imagePath = path.join(this.cacheDir, imageName);

            try {
                await fs.access(imagePath);
                console.log(`Image already cached: ${imageName}`);
                return imagePath;
            } catch {
                
                console.log(`Downloading image from: ${url}`);
                const response = await axios({
                    url,
                    responseType: 'arraybuffer',
                    timeout: 10000
                });

                await fs.writeFile(imagePath, response.data);
                console.log(`Image cached successfully: ${imageName}`);
                return imagePath;
            }
        } catch (error) {
            console.error('Error caching image:', error.message);
            return null;
        }
    }

    async getCachedImagePath(url) {
        const imageName = this.getImageNameFromUrl(url);
        const imagePath = path.join(this.cacheDir, imageName);
        
        try {
            await fs.access(imagePath);
            return imagePath;
        } catch {
            return null;
        }
    }

    async clearCache() {
        try {
            const files = await fs.readdir(this.cacheDir);
            for (const file of files) {
                await fs.unlink(path.join(this.cacheDir, file));
            }
            console.log('Cache cleared successfully');
        } catch (error) {
            console.error('Error clearing cache:', error);
        }
    }
}

module.exports = ImageCache;