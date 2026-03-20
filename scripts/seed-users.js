const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');
const bcrypt = require('bcryptjs');
const Database = require('better-sqlite3');
const iconv = require('iconv-lite');

const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new Database(dbPath, { verbose: console.log });

const turmasDir = path.join(__dirname, '..', 'turmas');

async function seed() {
  const insertUser = db.prepare(`
    INSERT INTO users (matricula, name, password, turma, mustChangePassword, role)
    VALUES (?, ?, ?, ?, 1, 'student')
    ON CONFLICT(matricula) DO UPDATE SET name = excluded.name, turma = excluded.turma
  `);

  const files = fs.readdirSync(turmasDir).filter(file => file.endsWith('.xls'));
  let totalInserted = 0;

  for (const file of files) {
    const turmaName = file.replace('.xls', '');
    
    // Ler o arquivo como buffer puro
    const buffer = fs.readFileSync(path.join(turmasDir, file));
    
    // Decodificar forçadamente usando o encoding Windows-1252/latin1
    // que é o mais usado pelo Excel/exportações legadas no BR
    const content = iconv.decode(buffer, 'win1252');
    
    const $ = cheerio.load(content, { decodeEntities: true });
    
    const rows = $('table tr').slice(1);
    const students = [];
    
    rows.each((i, row) => {
      const tds = $(row).find('td');
      if (tds.length >= 2) {
        const texts = [];
        tds.each((j, td) => texts.push($(td).text().trim()));
        
        const matriculaStr = texts.find(t => /^\\d{5,}$/.test(t) || /^\\d+\\-\\d$/.test(t) ||/^[0-9A-Za-z]{6,}$/.test(t));
        const nameStr = texts.filter(t => t.length > 5 && /[a-zA-Z]/.test(t)).sort((a,b) => b.length - a.length)[0] || '';
        
        if (matriculaStr && nameStr) {
           students.push({ matricula: matriculaStr, name: nameStr });
        }
      }
    });

    console.log("Encontrou " + students.length + " alunos na turma " + turmaName);
    
    const insertMany = db.transaction((users) => {
      for (const user of users) {
        const hash = bcrypt.hashSync(user.matricula, 10);
        insertUser.run(user.matricula, user.name, hash, turmaName);
      }
    });

    insertMany(students);
    totalInserted += students.length;
  }

  console.log("Finalizado o reparo de " + totalInserted + " alunos com caracteres corrigidos.");
  db.close();
}

seed().catch(console.error);
