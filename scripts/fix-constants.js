const fs = require('fs');
const path = require('path');

const content = `import { Resource, User, CurriculumModule, NewsItem, ForumTopic, SocialPost } from './types';

export const TECH_NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: 'React 19 Beta: O que h\u00e1 de novo para os Devs',
    category: 'Frameworks',
    date: 'Hoje',
    summary: 'Novos hooks como useActionState e suporte nativo para meta-tags chegam para simplificar o desenvolvimento.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'n2',
    title: 'Node.js 22 agora \u00e9 LTS',
    category: 'Backend',
    date: 'Ontem',
    summary: 'A nova vers\u00e3o traz melhorias de performance no V8 e suporte est\u00e1vel para require() em m\u00f3dulos ESM.',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'n3',
    title: 'Tailwind CSS v4 Alpha: Engine de alto desempenho',
    category: 'CSS',
    date: '2 dias atr\u00e1s',
    summary: 'Uma reconstru\u00e7\u00e3o completa focada em velocidade de build e zero configura\u00e7\u00e3o via Rust.',
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800'
  }
];

export const MOCK_SOCIAL_POSTS: SocialPost[] = [
  {
    id: 's1',
    author: 'felipe.dev',
    avatar: 'https://i.pravatar.cc/150?u=felipe',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
    caption: 'Foco total no m\u00f3dulo de Backend! Clean Code sempre. \ud83d\udcbb\ud83d\ude80 #backend #cleanarchitecture',
    likes: 124,
    comments: 18,
    timeAgo: '2h'
  },
  {
    id: 's2',
    author: 'ana_codes',
    avatar: 'https://i.pravatar.cc/150?u=ana',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600',
    caption: 'Meu novo setup finalizado! Agora os projetos de React v\u00e3o voar. \u2728 #setup #frontend',
    likes: 356,
    comments: 42,
    timeAgo: '5h'
  },
  {
    id: 's3',
    author: 'dev_moura',
    avatar: 'https://i.pravatar.cc/150?u=moura',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600',
    caption: 'Aquele caf\u00e9 e muito c\u00f3digo na madrugada. Quem mais? \u2615\ufe0f\u2615\ufe0f #devlife #coffee',
    likes: 89,
    comments: 12,
    timeAgo: '12h'
  },
  {
    id: 's4',
    author: 'julia.cloud',
    avatar: 'https://i.pravatar.cc/150?u=julia',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=600',
    caption: 'Certifica\u00e7\u00e3o AWS conquistada! Pr\u00f3ximo passo: Terraform. \u2601\ufe0f\ud83d\udcaa #cloud #aws #career',
    likes: 512,
    comments: 67,
    timeAgo: '1d'
  }
];

export const FORUM_TOPICS: ForumTopic[] = [
  {
    id: 't1',
    title: 'D\u00favida sobre Rotas no Next.js App Router',
    author: 'Lucas Silva',
    authorAvatar: 'https://i.pravatar.cc/150?u=lucas',
    category: 'Frontend',
    replies: 12,
    views: 156,
    lastActivity: '15min atr\u00e1s',
    isSolved: true
  },
  {
    id: 't2',
    title: 'Melhor estrat\u00e9gia de Caching para API em Go',
    author: 'Mariana Costa',
    authorAvatar: 'https://i.pravatar.cc/150?u=mari',
    category: 'Backend',
    replies: 5,
    views: 89,
    lastActivity: '1h atr\u00e1s',
    isSolved: false
  },
  {
    id: 't3',
    title: 'Docker: Erro ao subir container no Windows 11',
    author: 'Ricardo Oliveira',
    authorAvatar: 'https://i.pravatar.cc/150?u=ricardo',
    category: 'DevOps',
    replies: 24,
    views: 312,
    lastActivity: '3h atr\u00e1s',
    isSolved: true
  }
];

export const RESOURCE_CATEGORIES = [
  { id: 'logica', name: 'L\u00f3gica de Programa\u00e7\u00e3o', icon: 'psychology' },
  { id: 'so', name: 'Sistemas Operacionais', icon: 'desktop_windows' },
  { id: 'requisitos', name: 'Requisitos de Software', icon: 'description' },
  { id: 'iot-redes', name: 'Redes e IoT', icon: 'router' },
  { id: 'db', name: 'Banco de Dados', icon: 'storage' },
  { id: 'html-css', name: 'HTML / CSS', icon: 'web' },
  { id: 'backend', name: 'Back-End', icon: 'dns' },
  { id: 'frontend', name: 'Front-End', icon: 'devices' },
  { id: 'mobile', name: 'Mobile', icon: 'smartphone' },
  { id: 'iot-advanced', name: 'IoT Aplicada', icon: 'sensors' },
  { id: 'testes', name: 'Testes de Software', icon: 'bug_report' },
  { id: 'projetos', name: 'Projetos e Metodologia', icon: 'rocket_launch' },
];

export const MOCK_RESOURCES: Resource[] = [
  {
    id: 'logica-1',
    title: 'Introdu\u00e7\u00e3o \u00e0 L\u00f3gica de Programa\u00e7\u00e3o',
    description: 'Apostila completa com exerc\u00edcios sobre vari\u00e1veis, tipos de dados, operadores e estruturas de decis\u00e3o.',
    category: 'logica',
    type: 'Material',
    level: 'Iniciante',
    duration: 'PDF - 60 p\u00e1g',
    thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910auj9?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Eduardo', avatar: 'https://i.pravatar.cc/150?u=eduardo', role: 'Professor' }
  },
  {
    id: 'logica-2',
    title: 'Algoritmos de Ordena\u00e7\u00e3o em Portugol',
    description: 'V\u00eddeo-aula explicando Bubble Sort, Selection Sort e Insertion Sort passo a passo.',
    category: 'logica',
    type: 'Video',
    level: 'Intermedi\u00e1rio',
    duration: '45 min',
    thumbnail: 'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 3 },
    author: { name: 'Prof. Antonio', avatar: 'https://i.pravatar.cc/150?u=antonio', role: 'Professor' }
  },
  {
    id: 'so-1',
    title: 'Guia Pr\u00e1tico de Comandos Linux',
    description: 'Refer\u00eancia r\u00e1pida com os comandos essenciais do terminal Linux para o dia a dia do desenvolvedor.',
    category: 'so',
    type: 'Material',
    level: 'Iniciante',
    duration: 'PDF - 25 p\u00e1g',
    thumbnail: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Leandro', avatar: 'https://i.pravatar.cc/150?u=leandro', role: 'Professor' }
  },
  {
    id: 'so-2',
    title: 'Laborat\u00f3rio: Docker e Containers',
    description: 'Atividade pr\u00e1tica para criar, gerenciar e orquestrar containers Docker do zero.',
    category: 'so',
    type: 'Lab',
    level: 'Intermedi\u00e1rio',
    duration: '2h de pr\u00e1tica',
    thumbnail: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Felipe', avatar: 'https://i.pravatar.cc/150?u=felipe', role: 'Professor' }
  },
  {
    id: 'req-1',
    title: 'Como Escrever User Stories',
    description: 'Material te\u00f3rico-pr\u00e1tico sobre t\u00e9cnicas de escrita de User Stories com crit\u00e9rios de aceite.',
    category: 'requisitos',
    type: 'Material',
    level: 'Iniciante',
    duration: 'PDF - 18 p\u00e1g',
    thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Odair', avatar: 'https://i.pravatar.cc/150?u=odair', role: 'Professor' }
  },
  {
    id: 'redes-1',
    title: 'Modelo OSI e TCP/IP Explicados',
    description: 'V\u00eddeo-aula ilustrada sobre as camadas de rede, protocolos e como os dados trafegam na internet.',
    category: 'iot-redes',
    type: 'Video',
    level: 'Iniciante',
    duration: '35 min',
    thumbnail: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 2 },
    author: { name: 'Prof. Antonio', avatar: 'https://i.pravatar.cc/150?u=antonio', role: 'Professor' }
  },
  {
    id: 'db-1',
    title: 'SQL do Zero ao Avan\u00e7ado',
    description: 'Apostila com exemplos pr\u00e1ticos de DDL, DML, joins, subqueries e otimiza\u00e7\u00e3o de consultas.',
    category: 'db',
    type: 'Material',
    level: 'Iniciante',
    duration: 'PDF - 80 p\u00e1g',
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Eduardo', avatar: 'https://i.pravatar.cc/150?u=eduardo', role: 'Professor' }
  },
  {
    id: 'db-2',
    title: 'Laborat\u00f3rio: Modelagem ER com MySQL',
    description: 'Atividade pr\u00e1tica de modelagem de banco de dados relacional para um sistema de e-commerce.',
    category: 'db',
    type: 'Lab',
    level: 'Intermedi\u00e1rio',
    duration: '1h30 de pr\u00e1tica',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Eduardo', avatar: 'https://i.pravatar.cc/150?u=eduardo', role: 'Professor' }
  },
  {
    id: 'html-1',
    title: 'HTML5 Sem\u00e2ntico na Pr\u00e1tica',
    description: 'Guia de tags sem\u00e2nticas do HTML5 com exemplos de acessibilidade e SEO.',
    category: 'html-css',
    type: 'Material',
    level: 'Iniciante',
    duration: 'PDF - 30 p\u00e1g',
    thumbnail: 'https://images.unsplash.com/photo-1621839673705-6617adf9e890?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Felipe', avatar: 'https://i.pravatar.cc/150?u=felipe', role: 'Professor' }
  },
  {
    id: 'html-2',
    title: 'Flexbox e Grid: Layout Moderno',
    description: 'V\u00eddeo-aula com exemplos interativos de Flexbox e CSS Grid para layouts responsivos.',
    category: 'html-css',
    type: 'Video',
    level: 'Intermedi\u00e1rio',
    duration: '50 min',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 4 },
    author: { name: 'Prof. Felipe', avatar: 'https://i.pravatar.cc/150?u=felipe', role: 'Professor' }
  },
  {
    id: 'back-1',
    title: 'API REST com Node.js e Express',
    description: 'Curso completo para construir APIs RESTful com boas pr\u00e1ticas, autentica\u00e7\u00e3o JWT e documenta\u00e7\u00e3o.',
    category: 'backend',
    type: 'Video',
    level: 'Intermedi\u00e1rio',
    duration: '3h de v\u00eddeo',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 12 },
    author: { name: 'Prof. Eduardo', avatar: 'https://i.pravatar.cc/150?u=eduardo', role: 'Professor' }
  },
  {
    id: 'back-2',
    title: 'Guia de Estilo: Arquitetura Limpa',
    description: 'Material de apoio sobre padr\u00f5es de projeto e Clean Architecture aplicado a projetos reais.',
    category: 'backend',
    type: 'Material',
    level: 'Avan\u00e7ado',
    duration: 'PDF - 45 p\u00e1g',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Leandro', avatar: 'https://i.pravatar.cc/150?u=leandro', role: 'Professor' }
  },
  {
    id: 'front-1',
    title: 'React: Hooks e Componentes',
    description: 'Entenda useState, useEffect e useContext com exemplos pr\u00e1ticos do dia a dia.',
    category: 'frontend',
    type: 'Video',
    level: 'Intermedi\u00e1rio',
    duration: '1h30 de v\u00eddeo',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 8 },
    author: { name: 'Prof. Eduardo', avatar: 'https://i.pravatar.cc/150?u=eduardo', role: 'Professor' }
  },
  {
    id: 'front-2',
    title: 'Next.js: SSR e Rotas Din\u00e2micas',
    description: 'Material sobre renderiza\u00e7\u00e3o no servidor, rotas din\u00e2micas e server actions no Next.js 15.',
    category: 'frontend',
    type: 'Material',
    level: 'Avan\u00e7ado',
    duration: 'PDF - 35 p\u00e1g',
    thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Eduardo', avatar: 'https://i.pravatar.cc/150?u=eduardo', role: 'Professor' }
  },
  {
    id: 'mobile-1',
    title: 'React Native com Expo: Primeiros Passos',
    description: 'Configura\u00e7\u00e3o do ambiente, cria\u00e7\u00e3o do primeiro app e navega\u00e7\u00e3o com React Navigation.',
    category: 'mobile',
    type: 'Video',
    level: 'Iniciante',
    duration: '1h de v\u00eddeo',
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 6 },
    author: { name: 'Prof. Felipe', avatar: 'https://i.pravatar.cc/150?u=felipe', role: 'Professor' }
  },
  {
    id: 'iot-1',
    title: 'Laborat\u00f3rio: ESP32 com Sensores',
    description: 'Montagem pr\u00e1tica de circuito com ESP32, sensor DHT22 e envio de dados via MQTT.',
    category: 'iot-advanced',
    type: 'Lab',
    level: 'Intermedi\u00e1rio',
    duration: '2h de pr\u00e1tica',
    thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Antonio', avatar: 'https://i.pravatar.cc/150?u=antonio', role: 'Professor' }
  },
  {
    id: 'testes-1',
    title: 'Testes Unit\u00e1rios com Jest',
    description: 'Aprenda a escrever testes unit\u00e1rios robustos com Jest, mocks e coverage.',
    category: 'testes',
    type: 'Material',
    level: 'Intermedi\u00e1rio',
    duration: 'PDF - 28 p\u00e1g',
    thumbnail: 'https://images.unsplash.com/photo-1576444356170-66073fbf1c44?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Leandro', avatar: 'https://i.pravatar.cc/150?u=leandro', role: 'Professor' }
  },
  {
    id: 'proj-1',
    title: 'Scrum na Pr\u00e1tica: Do Backlog ao Sprint Review',
    description: 'Guia visual e pr\u00e1tico sobre como aplicar Scrum em projetos de software reais.',
    category: 'projetos',
    type: 'Material',
    level: 'Iniciante',
    duration: 'PDF - 22 p\u00e1g',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Odair', avatar: 'https://i.pravatar.cc/150?u=odair', role: 'Professor' }
  },
  {
    id: 'proj-2',
    title: 'Git e GitHub: Versionamento Profissional',
    description: 'V\u00eddeo-aula sobre branches, merge, rebase, pull requests e fluxo GitFlow.',
    category: 'projetos',
    type: 'Video',
    level: 'Iniciante',
    duration: '55 min',
    thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 5 },
    author: { name: 'Prof. Eduardo', avatar: 'https://i.pravatar.cc/150?u=eduardo', role: 'Professor' }
  },
];

export const MOCK_USER: User = {
  name: 'Alex Aluno',
  role: 'Estudante de Sistemas',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpXFBTWzIs8agSjvxVftyXufRyocREMFSNSs0hdga4ndJo3sB9WR7sZOD5uyVyBwYNuRwUXZ2ERzV7vodFjqDxGMt9px_YfyFVavggT6R_2FKwFYqEtGx0-qLzX5DZ0UoSP58Yj6yJlASQhv7R7cDC2oNznqJKdVZKaUyvFyr9r4koXPPY8fouDZrU6JJuq832fk7gjD6BEHacOYXEKPc1-houAaLOI3QKgDRmT_4uY-J7Ct11wUYvm2-dgd79kQVKM5h1WbIhgal9',
  xp: '1.250 XP',
  stats: {
    hoursLearned: '45h',
    bookmarkedCount: 12,
    modulesCompleted: 2
  },
  proficiency: [
    { name: 'L\u00f3gica', level: 'Avan\u00e7ado', percentage: 85, color: 'bg-accent-blue' },
    { name: 'SQL', level: 'Intermedi\u00e1rio', percentage: 60, color: 'bg-emerald-400' },
    { name: 'HTML/CSS', level: 'Avan\u00e7ado', percentage: 92, color: 'bg-amber-500' }
  ]
};

export const WEEKS_PER_TERM = 20;

export const CURRICULUM_DATA: CurriculumModule[] = [
  {
    name: 'M\u00f3dulo B\u00e1sico',
    subjects: [
      { 
        id: 'logica',
        name: 'L\u00f3gica de Programa\u00e7\u00e3o e Algoritmos', 
        description: 'Fundamentos essenciais para a constru\u00e7\u00e3o de software robusto.',
        syllabus: ['Vari\u00e1veis e Tipos de Dados', 'Operadores e Express\u00f5es', 'Estruturas de Decis\u00e3o (if/else, switch)', 'La\u00e7os de Repeti\u00e7\u00e3o (for, while, do-while)', 'Arrays e Matrizes', 'Fun\u00e7\u00f5es e Procedimentos', 'Algoritmos de Ordena\u00e7\u00e3o e Busca', 'Resolu\u00e7\u00e3o de Problemas'],
        hours: { t1: 80, total: 80 } 
      },
      { 
        id: 'so',
        name: 'Sistemas Operacionais', 
        description: 'Entendendo o funcionamento interno dos computadores e servidores.',
        syllabus: ['Introdu\u00e7\u00e3o aos Sistemas Operacionais', 'Kernel e User Space', 'Gerenciamento de Processos e Threads', 'Gerenciamento de Mem\u00f3ria', 'Sistemas de Arquivos', 'Linha de Comando (Linux/Windows)', 'Virtualiza\u00e7\u00e3o e Containers', 'Administra\u00e7\u00e3o B\u00e1sica de Servidores'],
        hours: { t1: 80, total: 80 } 
      },
      { 
        id: 'requisitos',
        name: 'Levantamento de Requisitos de Software', 
        description: 'A arte de transformar necessidades de neg\u00f3cio em especifica\u00e7\u00f5es t\u00e9cnicas.',
        syllabus: ['Engenharia de Requisitos', 'User Stories e Crit\u00e9rios de Aceite', 'Diagramas de Caso de Uso (UML)', 'Requisitos Funcionais e N\u00e3o-Funcionais', 'Prototipa\u00e7\u00e3o de Interfaces', 'Documenta\u00e7\u00e3o T\u00e9cnica', 'T\u00e9cnicas de Elicita\u00e7\u00e3o', 'Valida\u00e7\u00e3o de Requisitos'],
        hours: { t1: 60, total: 60 } 
      },
      { 
        id: 'iot-redes',
        name: 'Arquitetura de Redes com IoT', 
        description: 'Conectando o mundo f\u00edsico \u00e0 internet de forma segura e eficiente.',
        syllabus: ['Modelo OSI e TCP/IP', 'Endere\u00e7amento IP e Sub-redes', 'Protocolos de Rede (HTTP, DNS, DHCP)', 'Redes Sem Fio e Mobilidade', 'Introdu\u00e7\u00e3o ao IoT', 'Protocolos IoT (MQTT, CoAP)', 'Seguran\u00e7a em Redes', 'Monitoramento de Redes'],
        hours: { t1: 80, total: 80 } 
      },
    ]
  },
  {
    name: 'M\u00f3dulo Espec\u00edfico I',
    subjects: [
      { 
        id: 'db',
        name: 'Banco de Dados', 
        description: 'Modelagem e manipula\u00e7\u00e3o de dados relacionais e n\u00e3o-relacionais.',
        syllabus: ['Modelagem Entidade-Relacionamento', 'SQL: DDL, DML, DQL', 'Normaliza\u00e7\u00e3o (1FN, 2FN, 3FN)', 'Joins, Subqueries e Views', '\u00cdndices e Otimiza\u00e7\u00e3o de Consultas', 'Stored Procedures e Triggers', 'Introdu\u00e7\u00e3o ao NoSQL (MongoDB)', 'Backup e Recupera\u00e7\u00e3o'],
        hours: { t2: 80, total: 80 } 
      },
      { 
        id: 'html-css',
        name: 'Linguagem de Marca\u00e7\u00e3o (HTML/CSS)', 
        description: 'A base visual e estrutural da web moderna.',
        syllabus: ['HTML5 Sem\u00e2ntico', 'CSS3: Seletores e Especificidade', 'Flexbox e Grid Layout', 'Design Responsivo e Mobile First', 'Formul\u00e1rios e Valida\u00e7\u00e3o', 'Anima\u00e7\u00f5es e Transi\u00e7\u00f5es CSS', 'Acessibilidade Web (WCAG)', 'Frameworks CSS (Tailwind/Bootstrap)'],
        hours: { t2: 80, total: 80 } 
      },
      { 
        id: 'backend',
        name: 'Programa\u00e7\u00e3o Back-End', 
        description: 'Construindo o motor das aplica\u00e7\u00f5es modernas com Node.js.',
        syllabus: ['JavaScript Avan\u00e7ado (ES6+)', 'Node.js e Runtime', 'Express.js e Roteamento', 'REST APIs e Padr\u00f5es', 'Autentica\u00e7\u00e3o (JWT, Sessions)', 'ORM e Query Builders', 'Upload de Arquivos', 'Middleware e Seguran\u00e7a', 'Testes de API', 'Documenta\u00e7\u00e3o com Swagger', 'WebSockets', 'Deploy e CI/CD'],
        hours: { t2: 100, t3: 120, total: 220 } 
      },
      { 
        id: 'frontend',
        name: 'Programa\u00e7\u00e3o Front-End', 
        description: 'Interfaces ricas e reativas com React e Next.js.',
        syllabus: ['JavaScript para o DOM', 'React: Componentes e JSX', 'Props, State e Ciclo de Vida', 'Hooks (useState, useEffect, useContext)', 'React Router e Navega\u00e7\u00e3o', 'Consumo de APIs (fetch/axios)', 'Gerenciamento de Estado', 'Next.js e SSR/SSG', 'Estiliza\u00e7\u00e3o (CSS Modules, Tailwind)', 'Performance e Otimiza\u00e7\u00e3o'],
        hours: { t3: 80, t4: 80, total: 160 } 
      },
      { 
        id: 'mobile',
        name: 'Programa\u00e7\u00e3o para Dispositivos M\u00f3veis', 
        description: 'Desenvolvimento multiplataforma de alta performance.',
        syllabus: ['Fundamentos Mobile (Android/iOS)', 'React Native e Expo', 'Navega\u00e7\u00e3o Mobile', 'Componentes Nativos e UI', 'Consumo de APIs no Mobile', 'Armazenamento Local (AsyncStorage, SQLite)', 'C\u00e2mera, GPS e Sensores', 'Build e Publica\u00e7\u00e3o (Play Store/App Store)'],
        hours: { t3: 60, t4: 60, total: 120 } 
      },
      { 
        id: 'iot-advanced',
        name: 'Internet das Coisas Aplicada', 
        description: 'Projetos avan\u00e7ados de automa\u00e7\u00e3o, telemetria e Edge Computing.',
        syllabus: ['ESP32 e Arduino', 'Sensores e Atuadores', 'Comunica\u00e7\u00e3o Serial e I2C', 'Edge Computing', 'Dashboards de Monitoramento', 'Integra\u00e7\u00e3o com Cloud (AWS IoT, Firebase)', 'Projetos de Automa\u00e7\u00e3o', 'Data Analytics com IoT'],
        hours: { t4: 80, total: 80 } 
      },
    ]
  },
  {
    name: 'M\u00f3dulo Espec\u00edfico II',
    subjects: [
      { 
        id: 'testes',
        name: 'Testes e Qualidade de Software', 
        description: 'Garantindo a qualidade e confiabilidade do seu c\u00f3digo.',
        syllabus: ['Fundamentos de Teste de Software', 'Testes Unit\u00e1rios (Jest)', 'Testes de Integra\u00e7\u00e3o', 'Testes E2E (Cypress/Playwright)', 'TDD - Test Driven Development', 'Code Coverage e M\u00e9tricas', 'Testes de Usabilidade', 'Automa\u00e7\u00e3o de Testes'],
        hours: { t4: 40, total: 40 } 
      },
      { 
        id: 'projetos',
        name: 'Metodologia e Projetos de Software', 
        description: 'Colocando tudo em pr\u00e1tica com metodologias \u00e1geis e projetos reais.',
        syllabus: ['Metodologias \u00c1geis (Scrum, Kanban)', 'Product Discovery e Design Thinking', 'Git e Versionamento de C\u00f3digo', 'Planejamento de Sprint', 'Desenvolvimento de MVP', 'Code Review e Pair Programming', 'Apresenta\u00e7\u00e3o e Pitch', 'Gest\u00e3o de Projetos com Ferramentas (Jira, Trello)'],
        hours: { t2: 40, t3: 40, t4: 40, total: 120 } 
      },
    ]
  }
];
`;

fs.writeFileSync(path.join(__dirname, 'constants.ts'), content, 'utf8');
console.log('constants.ts rewritten with correct encoding');
