Design Document: Character Catalog for Text Game
1. Project Overview
1.1. Project Name
Character Catalog System for Text-Based RPG Game

1.2. Version
1.0.0

1.3. Project Description
A comprehensive character management system for text-based RPG games with built-in image caching and game state persistence. The system provides an interactive CLI interface for character creation, management, and game state saving/loading functionality.

1.4. Key Features
Character creation and management
Image caching system to reduce server requests
Game state saving and loading
Interactive CLI interface
Multiple save slots support
Auto-save functionality

2. Technical Architecture
2.1. Technology Stack
Runtime: Node.js (v14 or higher)

Language: JavaScript (ES6+)
Key Dependencies:
axios: HTTP client for image downloading
fs-extra: Enhanced file system operations
Development Tools:
nodemon: Auto-reload for development
Git for version control

2.2. Project Structure
text
character-catalog-game/
├── src/
│   ├── classes/          # Core business logic classes
│   │   ├── Character.js
│   │   ├── CharacterFactory.js
│   │   ├── GameState.js
│   │   ├── ImageCache.js
│   │   └── GameSaveManager.js
│   ├── menus/           # User interface menus
│   │   ├── MainMenu.js
│   │   ├── CharacterMenu.js
│   │   ├── SaveMenu.js
│   │   └── CacheMenu.js
│   ├── utils/           # Utility functions
│   │   ├── ConsoleHelper.js
│   │   └── Validators.js
│   └── app.js          # Application entry point
├── data/               # Persistent data storage
│   ├── savedGames/     # Game save files
│   └── cachedImages/   # Cached character images
├── package.json
├
└── design-document.md
3. Core Components Design
3.1. Character System
3.1.1. Character Class (Character.js)
Purpose: Represents a game character entity

Properties:

id: Unique identifier (generated)
name: Character name
type: Character class/type (warrior, mage, archer)
health, strength, agility: Character attributes
portraitUrl: URL to character image
cachedImagePath: Local path to cached image
createdAt: Creation timestamp
isPlayerCreated: Flag for user-created characters

Methods:
getDescription(): Returns formatted character info
toJSON(): Serializes character for saving
static fromJSON(): Deserializes character from saved data

3.1.2. Character Factory (CharacterFactory.js)
Purpose: Factory pattern implementation for character creation

Predefined Character Types:
Warrior: High health, high strength
Mage: Low health, high agility
Archer: Balanced attributes

Methods:
createWarrior(name)
createMage(name)
createArcher(name)
createCustomCharacter(data)

3.2. Image Caching System (ImageCache.js)
3.2.1. Design Goals
Reduce HTTP requests to image servers
Store images locally for offline access
Implement cache validation and management

3.2.2. Key Features
Automatic Cache Directory Creation: Creates cache directory if not exists
Unique Filename Generation: Uses URL hashing + original filename
Cache Validation: Checks if image already exists before downloading
Cache Management: Methods for clearing and managing cache

3.2.3. Cache Strategy
text
User requests image → Check local cache → If exists: return local path
                                       → If not exists: download → save → return path
3.2.4. Implementation Details
javascript
// Cache file naming convention
// Format: {url_hash}_{original_filename}
// Example: a1b2c3d4_warrior.png
3.3. Game State Management (GameState.js)
3.3.1. State Representation
javascript
{
  characters: [],          // Predefined characters
  playerCharacters: [],    // User-created characters
  currentLevel: 1,         // Current game level
  playerScore: 0,          // Player score
  gameStarted: false,      // Game status flag
  lastPlayed: null,        // Last play timestamp
  settings: {              // Game settings
    difficulty: 'normal',
    autoSave: true
  }
}
3.3.2. State Operations
Add/remove characters
Character retrieval by ID
Serialization for saving
Deserialization from saved data

3.4. Save System (GameSaveManager.js)
3.4.1. Save File Format
json
{
  "timestamp": "2024-01-15T10:30:00.000Z",
  "gameState": {
    // Serialized GameState object
  },
  "metadata": {
    "version": "1.0",
    "saveSlot": "autosave"
  }
}
3.4.2. Features
Multiple Save Slots: Support for multiple save files
Auto-save: Automatic saving after important actions
Save Listing: View all available saves
Save Deletion: Remove unwanted save files
Error Handling: Graceful handling of save/load errors

3.4.3. File Structure
text
data/savedGames/
├── autosave.json          # Automatic save slot
├── slot1.json             # Manual save slot 1
├── slot2.json             # Manual save slot 2
└── backup_autosave.json   # Backup save (optional)
4. User Interface Design
4.1. Menu System Architecture
4.1.1. Main Menu Flow
text
┌─────────────────┐
│   Main Menu     │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
 1-10       Exit
 Options
    │
    ▼
┌──────┐  ┌──────┐  ┌──────┐
│Char  │  │Save  │  │Cache │
│Menu  │  │Menu  │  │Menu  │
└──────┘  └──────┘  └──────┘
4.1.2. Menu Options
Create new character → Character creation wizard
List all characters → Display character catalog
Cache character images → Download and cache all images
Save game → Save current state
Load game → Load from save file
List all saves → Display available saves
Create custom character → Advanced character creation
Delete character → Remove character from catalog
Clear image cache → Remove cached images
Exit → Exit application with auto-save

4.2. Console Interface (ConsoleHelper.js)
Features:
Consistent console output formatting
Input validation helpers
Color-coded messages (success/error/info)
Screen clearing functionality
Prompt management

5. Data Persistence Design
5.1. Save System Architecture
5.1.1. Save Process
text
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  GameState  │───▶│ Serialize   │───▶│ Write to    │
│   Object    │    │ to JSON     │    │   File      │
└─────────────┘    └─────────────┘    └─────────────┘
5.1.2. Load Process
text
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ Read from   │───▶│ Parse JSON  │───▶│ Reconstruct │
│   File      │    │             │    │ GameState   │
└─────────────┘    └─────────────┘    └─────────────┘
5.2. Image Cache Persistence
5.2.1. Cache Directory Structure
text
data/cachedImages/
├── a1b2c3d4_warrior.png
├── e5f6g7h8_mage.png
├── i9j0k1l2_archer.png
└── m3n4o5p6_custom.png
5.2.2. Cache Integrity
Each cached file includes original URL hash
File existence validation before download
Automatic cleanup options available

6. Error Handling Strategy
6.1. Error Categories
6.1.1. Recoverable Errors
File not found (save files, cached images)

Network errors (image downloads)
Invalid user input
Corrupted save files

6.1.2. Unrecoverable Errors
Critical file system errors
Memory allocation failures
Application state corruption

6.2. Error Recovery Mechanisms
6.2.1. Save System Recovery
javascript
try {
  await saveGame();
} catch (error) {
  if (error.code === 'ENOENT') {
    // Create directory and retry
    await createSaveDirectory();
    await saveGame();
  } else {
    // Log and notify user
    logger.error('Save failed:', error);
    showErrorMessage('Failed to save game');
  }
}
6.2.2. Image Cache Recovery
Skip failed downloads and continue with next image
Log download failures for debugging
Provide retry mechanism for failed downloads

7. Performance Considerations
7.1. Memory Management
Lazy loading of images (only when needed)
Character objects kept in memory during session
Serialization only during save operations

7.2. File System Optimization
Asynchronous file operations (fs.promises)
Batch operations for image caching
Efficient JSON serialization/deserialization

7.3. Network Optimization
Concurrent image downloads (implemented via sequential for simplicity)
Image size limits (optional)
Download timeout configuration

8. Security Considerations
8.1. Input Validation
All user input validated before processing
Character name sanitization
URL validation for image sources
Numeric range validation for character attributes

8.2. File System Security
Path traversal prevention
File extension validation for cached images
Safe file naming conventions
Directory creation with proper permissions

8.3. Data Integrity
JSON schema validation for save files
Backup mechanism for critical saves
Checksum verification for cached images (future enhancement)

9. Testing Strategy
9.1. Unit Testing
Character creation and validation
Game state serialization/deserialization
Image cache functionality
Save/load operations

9.2. Integration Testing
Complete character creation flow
Save and load cycle
Image caching process
Menu navigation

9.3. Manual Testing Scenarios
Create multiple character types
Save game in different slots
Load game from different saves
Cache images and verify local storage
Clear cache and verify cleanup
Exit and restart with auto-load

10. Deployment and Installation
10.1. Prerequisites
Node.js v14 or higher
npm or yarn package manager
100MB free disk space (for cache and saves)

10.2. Installation Steps
bash
# Clone repository
git clone <repository-url>
cd oop-final-project3

# Install dependencies
npm install

# Run application
npm start
10.3. Development Setup
bash
# Install development dependencies
npm install --save-dev nodemon

# Run in development mode (auto-restart)
npm run dev
11. Future Enhancements
11.1. Short-term (Next Version)
Web interface with HTML/CSS/JavaScript
Character import/export functionality
Enhanced character attributes system
Battle simulation between characters

11.2. Medium-term
Database integration for character storage
Cloud save synchronization
Character sharing between users
Advanced image editing tools

11.3. Long-term
Full game integration with story progression
Multiplayer support
Character marketplace
Modding support for custom character types

12. Maintenance and Support
12.1. Code Maintenance
Regular dependency updates

Code refactoring for performance
Documentation updates
Bug fix releases

12.2. User Support
Error logging and reporting
User guide documentation
Common issue troubleshooting
Community forum support

13. Appendix
13.1. Configuration Options
javascript
// Available configuration options
const config = {
  autoSave: true,           // Enable/disable auto-save
  cacheDirectory: './data/cachedImages',
  savesDirectory: './data/savedGames',
  defaultSaveSlot: 'autosave',
  imageDownloadTimeout: 10000, // 10 seconds
  maxImageSize: 5242880     // 5MB limit
};
13.2. Known Limitations
No concurrent image downloads (sequential only)
Basic error recovery mechanisms
No image format validation
Limited character attribute customization

13.3. Dependencies Matrix
Package	Version	Purpose
axios	^1.6.0	HTTP client for image downloads
fs-extra	^11.2.0	Enhanced file system operations
nodemon	^3.0.1	Development auto-reload
Document Version: 1.0
Last Updated: January 2024


