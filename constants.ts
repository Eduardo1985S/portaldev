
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
    avatar: 'https://i.pravatar.cc/150?u=felipe',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
    caption: 'Foco total no módulo de Backend! Clean Code sempre. 💻🚀 #backend #cleanarchitecture',
    likes: 124,
    comments: 18,
    timeAgo: '2h'
  },
  {
    id: 's2',
    author: 'ana_codes',
    avatar: 'https://i.pravatar.cc/150?u=ana',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600',
    caption: 'Meu novo setup finalizado! Agora os projetos de React vão voar. ✨ #setup #frontend',
    likes: 356,
    comments: 42,
    timeAgo: '5h'
  },
  {
    id: 's3',
    author: 'dev_moura',
    avatar: 'https://i.pravatar.cc/150?u=moura',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600',
    caption: 'Aquele café e muito código na madrugada. Quem mais? ☕️☕️ #devlife #coffee',
    likes: 89,
    comments: 12,
    timeAgo: '12h'
  },
  {
    id: 's4',
    author: 'julia.cloud',
    avatar: 'https://i.pravatar.cc/150?u=julia',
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
    authorAvatar: 'https://i.pravatar.cc/150?u=lucas',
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
    authorAvatar: 'https://i.pravatar.cc/150?u=mari',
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
    authorAvatar: 'https://i.pravatar.cc/150?u=ricardo',
    category: 'DevOps',
    replies: 24,
    views: 312,
    lastActivity: '3h atrás',
    isSolved: true
  }
];

export const MOCK_RESOURCES: Resource[] = [
  {
    id: '1',
    title: 'Guia de Estilo: Arquitetura Limpa',
    description: 'Material de apoio sobre padrões de projeto e Clean Architecture aplicado a projetos reais.',
    category: 'Backend',
    type: 'Material',
    level: 'Avançado',
    duration: 'PDF - 45 pág',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800',
    isFree: true,
    author: { name: 'Prof. Alex', avatar: 'https://i.pravatar.cc/150?u=alex', role: 'Coordenador Tech' }
  },
  {
    id: '2',
    title: 'Laboratório: Deploy com Terraform',
    description: 'Passo a passo prático para provisionar infraestrutura na AWS usando código.',
    category: 'Cloud',
    type: 'Lab',
    level: 'Intermediário',
    duration: '2h de prática',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800',
    isFree: true,
    author: { name: 'Jane Dev', avatar: 'https://i.pravatar.cc/150?u=jane', role: 'DevOps Lead' }
  }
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

export const CURRICULUM_DATA: CurriculumModule[] = [
  {
    name: 'Módulo Básico',
    subjects: [
      { 
        id: 'logica',
        name: 'Lógica de Programação e Algoritmos', 
        description: 'Fundamentos essenciais para a construção de software robusto.',
        syllabus: ['Variáveis e Tipos', 'Estruturas de Decisão', 'Laços de Repetição', 'Arrays e Objetos'],
        hours: { t1: 75, total: 75 } 
      },
      { 
        id: 'so',
        name: 'Sistemas Operacionais', 
        description: 'Entendendo o funcionamento interno dos computadores e servidores.',
        syllabus: ['Kernel e User Space', 'Gerenciamento de Memória', 'File Systems', 'Processos e Threads'],
        hours: { t1: 90, total: 90 } 
      },
      { 
        id: 'requisitos',
        name: 'Levantamento de Requisitos', 
        description: 'A arte de transformar necessidades de negócio em especificações técnicas.',
        syllabus: ['User Stories', 'Diagramas de Caso de Uso', 'Requisitos Funcionais', 'Documentação'],
        hours: { t1: 60, total: 60 } 
      },
      { 
        id: 'iot-redes',
        name: 'Arquitetura de redes com IoT', 
        description: 'Conectando o mundo físico à internet de forma segura.',
        syllabus: ['Protocolos TCP/IP', 'MQTT', 'Sensores e Atuadores', 'Segurança em Redes'],
        hours: { t1: 75, total: 75 } 
      },
    ]
  },
  {
    name: 'Módulo Específico I',
    subjects: [
      { 
        id: 'db',
        name: 'Banco de Dados', 
        description: 'Modelagem e manipulação de dados em larga escala.',
        syllabus: ['SQL ANSI', 'Normalização', 'Indexação', 'NoSQL Fundamentals'],
        hours: { t2: 75, total: 75 } 
      },
      { 
        id: 'html-css',
        name: 'Linguagem de Marcação', 
        description: 'A base visual da web moderna.',
        syllabus: ['HTML5 Semântico', 'CSS3 Flex/Grid', 'Responsividade', 'Acessibilidade'],
        hours: { t2: 75, total: 75 } 
      },
      { 
        id: 'backend',
        name: 'Programação Back-End', 
        description: 'Construindo o motor das aplicações modernas.',
        syllabus: ['Node.js', 'Express', 'REST APIs', 'Auth & Security'],
        hours: { t2: 105, t3: 120, total: 225 } 
      },
      { 
        id: 'frontend',
        name: 'Programação Front-End', 
        description: 'Interfaces ricas e reativas com frameworks modernos.',
        syllabus: ['React Fundamentals', 'State Management', 'Hooks', 'Next.js'],
        hours: { t3: 75, t4: 75, total: 150 } 
      },
      { 
        id: 'mobile',
        name: 'Programação para Dispositivos Móveis', 
        description: 'Desenvolvimento multiplataforma de alta performance.',
        syllabus: ['React Native', 'Expo', 'Mobile UI Patterns', 'Publishing'],
        hours: { t3: 60, t4: 60, total: 120 } 
      },
      { 
        id: 'iot-advanced',
        name: 'Internet das Coisas (IoT)', 
        description: 'Projetos avançados de automação e telemetria.',
        syllabus: ['Esp32/Arduino', 'Edge Computing', 'Data Analytics', 'Dashboards'],
        hours: { t4: 75, total: 75 } 
      },
    ]
  },
  {
    name: 'Módulo Específico II',
    subjects: [
      { 
        id: 'testes',
        name: 'Testes de Software', 
        description: 'Garantindo a qualidade e confiabilidade do seu código.',
        syllabus: ['Unit Testing', 'Integration Testing', 'Jest/Cypress', 'TDD'],
        hours: { t4: 45, total: 45 } 
      },
      { 
        id: 'projetos',
        name: 'Projetos de Software', 
        description: 'Colocando tudo em prática em um projeto real de mercado.',
        syllabus: ['Metodologias Ágeis', 'Product Discovery', 'MVP Development', 'Final Presentation'],
        hours: { t2: 45, t3: 45, t4: 45, total: 135 } 
      },
    ]
  }
];
