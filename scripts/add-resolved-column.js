const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new Database(dbPath, { verbose: console.log });

console.log('Adicionando coluna is_resolved na tabela topics...');

try {
  db.exec(`
    ALTER TABLE topics ADD COLUMN is_resolved INTEGER DEFAULT 0;
  `);
  console.log('Coluna is_resolved adicionada com sucesso!');
} catch (error) {
  if (error.message.includes('duplicate column name')) {
    console.log('A coluna is_resolved já existe!');
  } else {
    console.error('Erro ao adicionar coluna:', error);
  }
}

db.close();
