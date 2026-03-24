const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const db = new Database(path.join(__dirname, '..', 'database.sqlite'));

// Pegar github de cada admin/professor
const admins = db.prepare("SELECT name, github FROM users WHERE role = 'admin'").all();
console.log('Admins encontrados:');
admins.forEach(u => console.log(`  ${u.name} -> github: ${u.github || '(vazio)'}`));

// Mapeamento de nome do professor -> github username
const githubMap = {};
admins.forEach(u => {
  const firstName = u.name.split(' ')[0].toLowerCase();
  if (u.github) {
    githubMap[firstName] = u.github;
  }
});
console.log('\nMapa de GitHub:', githubMap);

// Substituir no constants.ts
let content = fs.readFileSync(path.join(__dirname, '..', 'constants.ts'), 'utf8');

// Substituir pravatar por GitHub avatar nos MOCK_RESOURCES
content = content.replace(
  /avatar: 'https:\/\/i\.pravatar\.cc\/150\?u=(\w+)'/g,
  (match, username) => {
    if (githubMap[username]) {
      return `avatar: 'https://github.com/${githubMap[username]}.png'`;
    }
    return "avatar: ''";
  }
);

// Substituir pravatar nos authorAvatar dos FORUM_TOPICS
content = content.replace(
  /authorAvatar: 'https:\/\/i\.pravatar\.cc\/150\?u=(\w+)'/g,
  (match, username) => {
    return "authorAvatar: ''";
  }
);

fs.writeFileSync(path.join(__dirname, '..', 'constants.ts'), content, 'utf8');
console.log('\nPravatar removido e substituído por avatares do GitHub!');
db.close();
