import { CurriculumModule } from './types';

// Currículo do curso (sem dados de exemplo: conteúdo real vem do Supabase)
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
