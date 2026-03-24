import { Resource, User, CurriculumModule, NewsItem, ForumTopic, SocialPost } from './types';

export const TECH_NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: 'React 19 Beta: O que há de novo para os Devs',
    category: 'Frameworks',
    date: 'Hoje',
    summary: 'Novos hooks como useActionState e suporte nativo para meta-tags chegam para simplificar o desenvolvimento.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'n2',
    title: 'Node.js 22 agora é LTS',
    category: 'Backend',
    date: 'Ontem',
    summary: 'A nova versão traz melhorias de performance no V8 e suporte estável para require() em módulos ESM.',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'n3',
    title: 'Tailwind CSS v4 Alpha: Engine de alto desempenho',
    category: 'CSS',
    date: '2 dias atrás',
    summary: 'Uma reconstrução completa focada em velocidade de build e zero configuração via Rust.',
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800'
  }
];

export const MOCK_SOCIAL_POSTS: SocialPost[] = [
  {
    id: 's1',
    author: 'felipe.dev',
    avatar: '',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
    caption: 'Foco total no módulo de Backend! Clean Code sempre. 💻🚀 #backend #cleanarchitecture',
    likes: 124,
    comments: 18,
    timeAgo: '2h'
  },
  {
    id: 's2',
    author: 'ana_codes',
    avatar: '',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600',
    caption: 'Meu novo setup finalizado! Agora os projetos de React vão voar. ✨ #setup #frontend',
    likes: 356,
    comments: 42,
    timeAgo: '5h'
  },
  {
    id: 's3',
    author: 'dev_moura',
    avatar: '',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600',
    caption: 'Aquele café e muito código na madrugada. Quem mais? ☕️☕️ #devlife #coffee',
    likes: 89,
    comments: 12,
    timeAgo: '12h'
  },
  {
    id: 's4',
    author: 'julia.cloud',
    avatar: '',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=600',
    caption: 'Certificação AWS conquistada! Próximo passo: Terraform. ☁️💪 #cloud #aws #career',
    likes: 512,
    comments: 67,
    timeAgo: '1d'
  }
];

export const FORUM_TOPICS: ForumTopic[] = [
  {
    id: 't1',
    title: 'Dúvida sobre Rotas no Next.js App Router',
    author: 'Lucas Silva',
    authorAvatar: '',
    category: 'Frontend',
    replies: 12,
    views: 156,
    lastActivity: '15min atrás',
    isSolved: true
  },
  {
    id: 't2',
    title: 'Melhor estratégia de Caching para API em Go',
    author: 'Mariana Costa',
    authorAvatar: '',
    category: 'Backend',
    replies: 5,
    views: 89,
    lastActivity: '1h atrás',
    isSolved: false
  },
  {
    id: 't3',
    title: 'Docker: Erro ao subir container no Windows 11',
    author: 'Ricardo Oliveira',
    authorAvatar: '',
    category: 'DevOps',
    replies: 24,
    views: 312,
    lastActivity: '3h atrás',
    isSolved: true
  }
];

export const RESOURCE_CATEGORIES = [
  { id: 'logica', name: 'Lógica de Programação', icon: 'psychology' },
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
    title: 'Introdução à Lógica de Programação',
    description: 'Apostila completa com exercícios sobre variáveis, tipos de dados, operadores e estruturas de decisão.',
    category: 'logica',
    type: 'Material',
    level: 'Iniciante',
    duration: 'PDF - 60 pág',
    thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910auj9?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Eduardo', avatar: 'https://github.com/Eduardo1985S.png', role: 'Professor' }
  },
  {
    id: 'logica-2',
    title: 'Algoritmos de Ordenação em Portugol',
    description: 'Vídeo-aula explicando Bubble Sort, Selection Sort e Insertion Sort passo a passo.',
    category: 'logica',
    type: 'Video',
    level: 'Intermediário',
    duration: '45 min',
    thumbnail: 'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 3 },
    author: { name: 'Prof. Antonio', avatar: '', role: 'Professor' }
  },
  {
    id: 'so-1',
    title: 'Guia Prático de Comandos Linux',
    description: 'Referência rápida com os comandos essenciais do terminal Linux para o dia a dia do desenvolvedor.',
    category: 'so',
    type: 'Material',
    level: 'Iniciante',
    duration: 'PDF - 25 pág',
    thumbnail: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Leandro', avatar: '', role: 'Professor' }
  },
  {
    id: 'so-2',
    title: 'Laboratório: Docker e Containers',
    description: 'Atividade prática para criar, gerenciar e orquestrar containers Docker do zero.',
    category: 'so',
    type: 'Lab',
    level: 'Intermediário',
    duration: '2h de prática',
    thumbnail: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Felipe', avatar: '', role: 'Professor' }
  },
  {
    id: 'req-1',
    title: 'Como Escrever User Stories',
    description: 'Material teórico-prático sobre técnicas de escrita de User Stories com critérios de aceite.',
    category: 'requisitos',
    type: 'Material',
    level: 'Iniciante',
    duration: 'PDF - 18 pág',
    thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Odair', avatar: '', role: 'Professor' }
  },
  {
    id: 'redes-1',
    title: 'Modelo OSI e TCP/IP Explicados',
    description: 'Vídeo-aula ilustrada sobre as camadas de rede, protocolos e como os dados trafegam na internet.',
    category: 'iot-redes',
    type: 'Video',
    level: 'Iniciante',
    duration: '35 min',
    thumbnail: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 2 },
    author: { name: 'Prof. Antonio', avatar: '', role: 'Professor' }
  },
  {
    id: 'db-1',
    title: 'SQL do Zero ao Avançado',
    description: 'Apostila com exemplos práticos de DDL, DML, joins, subqueries e otimização de consultas.',
    category: 'db',
    type: 'Material',
    level: 'Iniciante',
    duration: 'PDF - 80 pág',
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Eduardo', avatar: 'https://github.com/Eduardo1985S.png', role: 'Professor' }
  },
  {
    id: 'db-2',
    title: 'Laboratório: Modelagem ER com MySQL',
    description: 'Atividade prática de modelagem de banco de dados relacional para um sistema de e-commerce.',
    category: 'db',
    type: 'Lab',
    level: 'Intermediário',
    duration: '1h30 de prática',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Eduardo', avatar: 'https://github.com/Eduardo1985S.png', role: 'Professor' }
  },
  {
    id: 'html-1',
    title: 'HTML5 Semântico na Prática',
    description: 'Guia de tags semânticas do HTML5 com exemplos de acessibilidade e SEO.',
    category: 'html-css',
    type: 'Material',
    level: 'Iniciante',
    duration: 'PDF - 30 pág',
    thumbnail: 'https://images.unsplash.com/photo-1621839673705-6617adf9e890?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Felipe', avatar: '', role: 'Professor' }
  },
  {
    id: 'html-2',
    title: 'Flexbox e Grid: Layout Moderno',
    description: 'Vídeo-aula com exemplos interativos de Flexbox e CSS Grid para layouts responsivos.',
    category: 'html-css',
    type: 'Video',
    level: 'Intermediário',
    duration: '50 min',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 4 },
    author: { name: 'Prof. Felipe', avatar: '', role: 'Professor' }
  },
  {
    id: 'back-1',
    title: 'API REST com Node.js e Express',
    description: 'Curso completo para construir APIs RESTful com boas práticas, autenticação JWT e documentação.',
    category: 'backend',
    type: 'Video',
    level: 'Intermediário',
    duration: '3h de vídeo',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 12 },
    author: { name: 'Prof. Eduardo', avatar: 'https://github.com/Eduardo1985S.png', role: 'Professor' }
  },
  {
    id: 'back-2',
    title: 'Guia de Estilo: Arquitetura Limpa',
    description: 'Material de apoio sobre padrões de projeto e Clean Architecture aplicado a projetos reais.',
    category: 'backend',
    type: 'Material',
    level: 'Avançado',
    duration: 'PDF - 45 pág',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Leandro', avatar: '', role: 'Professor' }
  },
  {
    id: 'front-1',
    title: 'React: Hooks e Componentes',
    description: 'Entenda useState, useEffect e useContext com exemplos práticos do dia a dia.',
    category: 'frontend',
    type: 'Video',
    level: 'Intermediário',
    duration: '1h30 de vídeo',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 8 },
    author: { name: 'Prof. Eduardo', avatar: 'https://github.com/Eduardo1985S.png', role: 'Professor' }
  },
  {
    id: 'front-2',
    title: 'Next.js: SSR e Rotas Dinâmicas',
    description: 'Material sobre renderização no servidor, rotas dinâmicas e server actions no Next.js 15.',
    category: 'frontend',
    type: 'Material',
    level: 'Avançado',
    duration: 'PDF - 35 pág',
    thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Eduardo', avatar: 'https://github.com/Eduardo1985S.png', role: 'Professor' }
  },
  {
    id: 'mobile-1',
    title: 'React Native com Expo: Primeiros Passos',
    description: 'Configuração do ambiente, criação do primeiro app e navegação com React Navigation.',
    category: 'mobile',
    type: 'Video',
    level: 'Iniciante',
    duration: '1h de vídeo',
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 6 },
    author: { name: 'Prof. Felipe', avatar: '', role: 'Professor' }
  },
  {
    id: 'iot-1',
    title: 'Laboratório: ESP32 com Sensores',
    description: 'Montagem prática de circuito com ESP32, sensor DHT22 e envio de dados via MQTT.',
    category: 'iot-advanced',
    type: 'Lab',
    level: 'Intermediário',
    duration: '2h de prática',
    thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Antonio', avatar: '', role: 'Professor' }
  },
  {
    id: 'testes-1',
    title: 'Testes Unitários com Jest',
    description: 'Aprenda a escrever testes unitários robustos com Jest, mocks e coverage.',
    category: 'testes',
    type: 'Material',
    level: 'Intermediário',
    duration: 'PDF - 28 pág',
    thumbnail: 'https://images.unsplash.com/photo-1576444356170-66073fbf1c44?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Leandro', avatar: '', role: 'Professor' }
  },
  {
    id: 'proj-1',
    title: 'Scrum na Prática: Do Backlog ao Sprint Review',
    description: 'Guia visual e prático sobre como aplicar Scrum em projetos de software reais.',
    category: 'projetos',
    type: 'Material',
    level: 'Iniciante',
    duration: 'PDF - 22 pág',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
    author: { name: 'Prof. Odair', avatar: '', role: 'Professor' }
  },
  {
    id: 'proj-2',
    title: 'Git e GitHub: Versionamento Profissional',
    description: 'Vídeo-aula sobre branches, merge, rebase, pull requests e fluxo GitFlow.',
    category: 'projetos',
    type: 'Video',
    level: 'Iniciante',
    duration: '55 min',
    thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=800',
    stats: { lessons: 5 },
    author: { name: 'Prof. Eduardo', avatar: 'https://github.com/Eduardo1985S.png', role: 'Professor' }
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
    { name: 'Lógica', level: 'Avançado', percentage: 85, color: 'bg-accent-blue' },
    { name: 'SQL', level: 'Intermediário', percentage: 60, color: 'bg-emerald-400' },
    { name: 'HTML/CSS', level: 'Avançado', percentage: 92, color: 'bg-amber-500' }
  ]
};

export const WEEKS_PER_TERM = 20;

export const CURRICULUM_DATA: CurriculumModule[] = [
  {
    name: 'Módulo Básico',
    subjects: [
      { 
        id: 'logica',
        name: 'Lógica de Programação e Algoritmos', 
        description: 'Fundamentos essenciais para a construção de software robusto.',
        syllabus: ['Variáveis e Tipos de Dados', 'Operadores e Expressões', 'Estruturas de Decisão (if/else, switch)', 'Laços de Repetição (for, while, do-while)', 'Arrays e Matrizes', 'Funções e Procedimentos', 'Algoritmos de Ordenação e Busca', 'Resolução de Problemas'],
        hours: { t1: 80, total: 80 } 
      },
      { 
        id: 'so',
        name: 'Sistemas Operacionais', 
        description: 'Entendendo o funcionamento interno dos computadores e servidores.',
        syllabus: ['Introdução aos Sistemas Operacionais', 'Kernel e User Space', 'Gerenciamento de Processos e Threads', 'Gerenciamento de Memória', 'Sistemas de Arquivos', 'Linha de Comando (Linux/Windows)', 'Virtualização e Containers', 'Administração Básica de Servidores'],
        hours: { t1: 80, total: 80 } 
      },
      { 
        id: 'requisitos',
        name: 'Levantamento de Requisitos de Software', 
        description: 'A arte de transformar necessidades de negócio em especificações técnicas.',
        syllabus: ['Engenharia de Requisitos', 'User Stories e Critérios de Aceite', 'Diagramas de Caso de Uso (UML)', 'Requisitos Funcionais e Não-Funcionais', 'Prototipação de Interfaces', 'Documentação Técnica', 'Técnicas de Elicitação', 'Validação de Requisitos'],
        hours: { t1: 60, total: 60 } 
      },
      { 
        id: 'iot-redes',
        name: 'Arquitetura de Redes com IoT', 
        description: 'Conectando o mundo físico à internet de forma segura e eficiente.',
        syllabus: ['Modelo OSI e TCP/IP', 'Endereçamento IP e Sub-redes', 'Protocolos de Rede (HTTP, DNS, DHCP)', 'Redes Sem Fio e Mobilidade', 'Introdução ao IoT', 'Protocolos IoT (MQTT, CoAP)', 'Segurança em Redes', 'Monitoramento de Redes'],
        hours: { t1: 80, total: 80 } 
      },
    ]
  },
  {
    name: 'Módulo Específico I',
    subjects: [
      { 
        id: 'db',
        name: 'Banco de Dados', 
        description: 'Modelagem e manipulação de dados relacionais e não-relacionais.',
        syllabus: ['Modelagem Entidade-Relacionamento', 'SQL: DDL, DML, DQL', 'Normalização (1FN, 2FN, 3FN)', 'Joins, Subqueries e Views', 'Índices e Otimização de Consultas', 'Stored Procedures e Triggers', 'Introdução ao NoSQL (MongoDB)', 'Backup e Recuperação'],
        hours: { t2: 80, total: 80 } 
      },
      { 
        id: 'html-css',
        name: 'Linguagem de Marcação (HTML/CSS)', 
        description: 'A base visual e estrutural da web moderna.',
        syllabus: ['HTML5 Semântico', 'CSS3: Seletores e Especificidade', 'Flexbox e Grid Layout', 'Design Responsivo e Mobile First', 'Formulários e Validação', 'Animações e Transições CSS', 'Acessibilidade Web (WCAG)', 'Frameworks CSS (Tailwind/Bootstrap)'],
        hours: { t2: 80, total: 80 } 
      },
      { 
        id: 'backend',
        name: 'Programação Back-End', 
        description: 'Construindo o motor das aplicações modernas com Node.js.',
        syllabus: ['JavaScript Avançado (ES6+)', 'Node.js e Runtime', 'Express.js e Roteamento', 'REST APIs e Padrões', 'Autenticação (JWT, Sessions)', 'ORM e Query Builders', 'Upload de Arquivos', 'Middleware e Segurança', 'Testes de API', 'Documentação com Swagger', 'WebSockets', 'Deploy e CI/CD'],
        hours: { t2: 100, t3: 120, total: 220 } 
      },
      { 
        id: 'frontend',
        name: 'Programação Front-End', 
        description: 'Interfaces ricas e reativas com React e Next.js.',
        syllabus: ['JavaScript para o DOM', 'React: Componentes e JSX', 'Props, State e Ciclo de Vida', 'Hooks (useState, useEffect, useContext)', 'React Router e Navegação', 'Consumo de APIs (fetch/axios)', 'Gerenciamento de Estado', 'Next.js e SSR/SSG', 'Estilização (CSS Modules, Tailwind)', 'Performance e Otimização'],
        hours: { t3: 80, t4: 80, total: 160 } 
      },
      { 
        id: 'mobile',
        name: 'Programação para Dispositivos Móveis', 
        description: 'Desenvolvimento multiplataforma de alta performance.',
        syllabus: ['Fundamentos Mobile (Android/iOS)', 'React Native e Expo', 'Navegação Mobile', 'Componentes Nativos e UI', 'Consumo de APIs no Mobile', 'Armazenamento Local (AsyncStorage, SQLite)', 'Câmera, GPS e Sensores', 'Build e Publicação (Play Store/App Store)'],
        hours: { t3: 60, t4: 60, total: 120 } 
      },
      { 
        id: 'iot-advanced',
        name: 'Internet das Coisas Aplicada', 
        description: 'Projetos avançados de automação, telemetria e Edge Computing.',
        syllabus: ['ESP32 e Arduino', 'Sensores e Atuadores', 'Comunicação Serial e I2C', 'Edge Computing', 'Dashboards de Monitoramento', 'Integração com Cloud (AWS IoT, Firebase)', 'Projetos de Automação', 'Data Analytics com IoT'],
        hours: { t4: 80, total: 80 } 
      },
    ]
  },
  {
    name: 'Módulo Específico II',
    subjects: [
      { 
        id: 'testes',
        name: 'Testes e Qualidade de Software', 
        description: 'Garantindo a qualidade e confiabilidade do seu código.',
        syllabus: ['Fundamentos de Teste de Software', 'Testes Unitários (Jest)', 'Testes de Integração', 'Testes E2E (Cypress/Playwright)', 'TDD - Test Driven Development', 'Code Coverage e Métricas', 'Testes de Usabilidade', 'Automação de Testes'],
        hours: { t4: 40, total: 40 } 
      },
      { 
        id: 'projetos',
        name: 'Metodologia e Projetos de Software', 
        description: 'Colocando tudo em prática com metodologias ágeis e projetos reais.',
        syllabus: ['Metodologias Ágeis (Scrum, Kanban)', 'Product Discovery e Design Thinking', 'Git e Versionamento de Código', 'Planejamento de Sprint', 'Desenvolvimento de MVP', 'Code Review e Pair Programming', 'Apresentação e Pitch', 'Gestão de Projetos com Ferramentas (Jira, Trello)'],
        hours: { t2: 40, t3: 40, t4: 40, total: 120 } 
      },
    ]
  }
];
