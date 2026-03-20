const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new Database(dbPath, { verbose: console.log });

console.log('Adicionando coluna tags na tabela topics...');

try {
  db.exec(`
    ALTER TABLE topics ADD COLUMN tags TEXT DEFAULT '';
  `);
  console.log('Coluna tags adicionada com sucesso!');
} catch (error) {
  if (error.message.includes('duplicate column name')) {
    console.log('A coluna tags já existe!');
  } else {
    console.error('Erro ao adicionar coluna:', error);
  }
}

db.close();
