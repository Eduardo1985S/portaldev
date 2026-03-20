const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new Database(dbPath, { verbose: console.log });

const hash = bcrypt.hashSync('R4v3nn4', 10);

const insertUser = db.prepare(`
  INSERT INTO users (matricula, name, password, turma, mustChangePassword, role)
  VALUES (?, ?, ?, ?, 0, 'admin')
  ON CONFLICT(matricula) DO UPDATE SET 
    password = excluded.password,
    mustChangePassword = excluded.mustChangePassword
`);

insertUser.run('eduardo.correia', 'Eduardo Correia', hash, 'Administração');

console.log('Usuário eduardo.correia criado/atualizado com sucesso!');
db.close();
