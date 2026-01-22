const Database = require('better-sqlite3');
const path = require('path');

// Create database directory if it doesn't exist
const dbDir = path.join(__dirname, '../../database');
const dbPath = path.join(dbDir, 'savesnip.db');

// Initialize database connection
const db = new Database(dbPath, { verbose: console.log });

// Enable foreign keys
db.pragma('foreign_keys = ON');

module.exports = db;
