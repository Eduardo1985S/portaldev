const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '..', 'database.sqlite'));

// Adicionar colunas de perfil na tabela users
const columns = [
  { name: 'github', sql: "ALTER TABLE users ADD COLUMN github TEXT DEFAULT ''" },
  { name: 'bio', sql: "ALTER TABLE users ADD COLUMN bio TEXT DEFAULT ''" },
  { name: 'email', sql: "ALTER TABLE users ADD COLUMN email TEXT DEFAULT ''" },
  { name: 'linkedin', sql: "ALTER TABLE users ADD COLUMN linkedin TEXT DEFAULT ''" },
];

for (const col of columns) {
  try {
    db.exec(col.sql);
    console.log(`Coluna '${col.name}' adicionada com sucesso!`);
  } catch (e) {
    if (e.message.includes('duplicate column')) {
      console.log(`Coluna '${col.name}' já existe, pulando.`);
    } else {
      throw e;
    }
  }
}

console.log('Pronto! Colunas de perfil adicionadas.');
db.close();
