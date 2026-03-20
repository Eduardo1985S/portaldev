const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new Database(dbPath, { verbose: console.log });

console.log('Creating users table...');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    matricula TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    password TEXT NOT NULL,
    turma TEXT NOT NULL,
    mustChangePassword BOOLEAN NOT NULL DEFAULT 1,
    role TEXT NOT NULL DEFAULT 'student'
  );
`);

console.log('Database and users table created successfully!');
db.close();
