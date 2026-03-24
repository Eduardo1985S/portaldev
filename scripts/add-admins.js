const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new Database(dbPath);

// Senha dos admins: Senai@564*2026
const hash = bcrypt.hashSync('Senai@564*2026', 10);

const stmt = db.prepare(`
  INSERT INTO users (matricula, name, password, turma, mustChangePassword, role)
  VALUES (?, ?, ?, ?, 0, 'admin')
  ON CONFLICT(matricula) DO UPDATE SET 
    role = 'admin',
    password = excluded.password,
    mustChangePassword = 0
`);

const admins = [
  ['eduardo.correia', 'Eduardo Correia'],
  ['antonio.tupinamba', 'Antonio Tupinambá'],
  ['leandro.grosso', 'Leandro Grosso'],
  ['felipe.mamprin', 'Felipe Mamprin'],
  ['odair.messias', 'Odair Messias'],
];

admins.forEach(([matricula, name]) => {
  stmt.run(matricula, name, hash, 'Administração');
  console.log('Admin criado/atualizado:', matricula);
});

console.log('\nTodos os admins:');
const allAdmins = db.prepare("SELECT id, matricula, name, role FROM users WHERE role = 'admin'").all();
allAdmins.forEach(u => console.log(`  [${u.id}] ${u.matricula} - ${u.name} (${u.role})`));

db.close();
