const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new Database(dbPath);

const turmas = db.prepare('SELECT DISTINCT turma FROM users ORDER BY turma').all().map(function(r) { return r.turma; });

let txt = '';
turmas.forEach(function(t) {
  const users = db.prepare('SELECT matricula, name, role FROM users WHERE turma = ? ORDER BY name').all(t);
  txt += '============================================================\n';
  txt += 'TURMA: ' + t + '\n';
  txt += 'Total: ' + users.length + '\n';
  txt += '============================================================\n';
  users.forEach(function(u, i) {
    txt += String(i + 1).padStart(3) + '. [' + u.matricula + '] ' + u.name + ' (' + u.role + ')\n';
  });
  txt += '\n';
});

fs.writeFileSync(path.join(__dirname, '..', 'alunos_por_turma.txt'), txt, 'utf-8');
console.log('Arquivo atualizado com sucesso!');
db.close();
