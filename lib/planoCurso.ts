// Plano de Curso oficial do Técnico em Desenvolvimento de Sistemas
// (SENAI em parceria com o SESI), trazido do Portal SENAI DS, onde as
// capacidades foram auditadas item a item contra o PDF oficial
// Plano_de_Curso_TDS_2024-2025__1.PDF. Não editar à mão sem conferir o PDF:
// 17 registros de UC, 300h por semestre, 1.200h no total. Unidades divididas
// em partes mantêm a numeração original das capacidades técnicas; as
// socioemocionais valem para a unidade inteira e se repetem em cada parte.
// O mapa de 20 semanas é a previsão base dos semestres 1 a 3; o 4º semestre
// está em construção (semanas: []).

export const PLANO_PDF_URL =
  'https://portal-senai-ds.vercel.app/Plano_de_Curso_TDS_2024-2025__1.PDF';

export interface CapacidadeTecnica { numero: number; texto: string; pagina: number }
export interface CapacidadeSocioemocional { texto: string; pagina: number }
export interface UnidadeCurricular {
  slug: string;
  /** Disciplina correspondente em subjects (material/fórum), 12 no total. */
  subjectId: string;
  nome: string;
  parte: string | null;
  semestre: 1 | 2 | 3 | 4;
  horas: number;
  paginaPlano: number;
  ementa: string;
  topicos: string[];
  notaCapacidades: string | null;
  tecnicas: CapacidadeTecnica[];
  socioemocionais: CapacidadeSocioemocional[];
  /** Previsão das 20 semanas; vazio = em construção (4º semestre). */
  semanas: string[];
}

export const UNIDADES: UnidadeCurricular[] = [
  {
    "slug": "logica-de-programacao",
    "subjectId": "logica",
    "nome": "Lógica de Programação e Algoritmos",
    "parte": null,
    "semestre": 1,
    "horas": 75,
    "paginaPlano": 29,
    "ementa": "A base de tudo: pensar como programador antes de escrever código. Algoritmos e fluxogramas, variáveis, decisões e repetições primeiro em Visualg e depois em JavaScript, até vetores, matrizes, funções e um projeto final de lógica.",
    "topicos": [
      "Algoritmos, fluxogramas e português estruturado",
      "Variáveis, tipos, operadores e entrada/saída",
      "Estruturas de decisão e repetição",
      "Vetores, matrizes e funções",
      "Transição do Visualg para o JavaScript"
    ],
    "notaCapacidades": "Capacidades oficiais do Plano de Curso do SENAI-SP para esta unidade: 14 básicas e 4 socioemocionais. É o que você deve conseguir fazer ao final dela.",
    "tecnicas": [
      {
        "numero": 1,
        "texto": "Identificar a sequência lógica de passos em um algoritmo",
        "pagina": 29
      },
      {
        "numero": 2,
        "texto": "Utilizar tomada de decisão para elaboração do algoritmo",
        "pagina": 29
      },
      {
        "numero": 3,
        "texto": "Criar estruturas de repetição para executar um conjunto de instruções várias vezes",
        "pagina": 29
      },
      {
        "numero": 4,
        "texto": "Representar algoritmos por meio de fluxogramas, seguindo as convenções de símbolos e conexões",
        "pagina": 29
      },
      {
        "numero": 5,
        "texto": "Utilizar variáveis para armazenar valores durante a execução de um programa",
        "pagina": 29
      },
      {
        "numero": 6,
        "texto": "Utilizar operadores aritméticos para realizar cálculos em expressões numéricas",
        "pagina": 29
      },
      {
        "numero": 7,
        "texto": "Aplicar operadores lógicos para avaliar e combinar condições booleanas",
        "pagina": 29
      },
      {
        "numero": 8,
        "texto": "Utilizar estruturas condicionais para executar instruções com base em uma condição",
        "pagina": 29
      },
      {
        "numero": 9,
        "texto": "Utilizar lógica de programação para a resolução de problemas",
        "pagina": 29
      },
      {
        "numero": 10,
        "texto": "Utilizar vetores e matrizes na elaboração do programa",
        "pagina": 30
      },
      {
        "numero": 11,
        "texto": "Aplicar técnicas de código limpo (clean code)",
        "pagina": 30
      },
      {
        "numero": 12,
        "texto": "Manipular os diferentes tipos de dados na elaboração de programas",
        "pagina": 30
      },
      {
        "numero": 13,
        "texto": "Utilizar o ambiente integrado de desenvolvimento (IDE)",
        "pagina": 30
      },
      {
        "numero": 14,
        "texto": "Criar repositórios Git locais e remotos para controle de versionamento",
        "pagina": 30
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 30
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 30
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 30
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 30
      }
    ],
    "semanas": [
      "O que é um algoritmo?",
      "Variáveis, tipos e entrada/saída (Visualg)",
      "Operadores",
      "Condicional: o programa decide",
      "Condicional encadeada e escolha-caso",
      "Repetição: enquanto e repita",
      "Repetição: para, contador e acumulador",
      "Vetores",
      "Matrizes",
      "Funções, procedimentos e código limpo",
      "Transição: do Visualg para o JavaScript",
      "JS: operadores e template literals",
      "JS: condicionais",
      "JS: laços (for, while)",
      "JS: arrays — introdução",
      "JS: funções e escopo",
      "JS: objetos — introdução",
      "JS: métodos de array I (push, pop, map, filter)",
      "Desafio integrador: sistema de notas em JS (console)",
      "Avaliação final + Git/GitHub"
    ]
  },
  {
    "slug": "sistemas-operacionais",
    "subjectId": "so",
    "nome": "Sistemas Operacionais",
    "parte": null,
    "semestre": 1,
    "horas": 90,
    "paginaPlano": 38,
    "ementa": "Como o computador funciona por dentro: o papel do sistema operacional, Windows x Linux, instalação em máquina virtual, arquivos, usuários, permissões, terminal e os serviços que um desenvolvedor precisa dominar.",
    "topicos": [
      "Windows x Linux e instalação em VM",
      "Arquivos, pastas, usuários e permissões",
      "Terminal e comandos essenciais",
      "Processos, memória e serviços",
      "Redes e segurança no sistema operacional"
    ],
    "notaCapacidades": "Capacidades oficiais do Plano de Curso do SENAI-SP para esta unidade: 10 básicas e 4 socioemocionais. É o que você deve conseguir fazer ao final dela.",
    "tecnicas": [
      {
        "numero": 1,
        "texto": "Identificar as características técnicas dos sistemas de arquivo, tendo em vista a utilização de sistemas operacionais",
        "pagina": 38
      },
      {
        "numero": 2,
        "texto": "Instalar sistemas operacionais em máquinas virtuais",
        "pagina": 38
      },
      {
        "numero": 3,
        "texto": "Operar sistemas operacionais por meio de linha de comando e interface gráfica",
        "pagina": 38
      },
      {
        "numero": 4,
        "texto": "Configurar sistemas operacionais considerando variáveis de ambiente, memória, disco, serviço, usuários e permissões",
        "pagina": 38
      },
      {
        "numero": 5,
        "texto": "Compartilhar unidades e pastas em rede",
        "pagina": 38
      },
      {
        "numero": 6,
        "texto": "Mapear unidades e pastas compartilhadas em rede",
        "pagina": 38
      },
      {
        "numero": 7,
        "texto": "Utilizar VPN (Virtual Private Network) para comunicação entre serviços de rede",
        "pagina": 38
      },
      {
        "numero": 8,
        "texto": "Identificar medidas de proteção e prevenção de ataques cibernéticos",
        "pagina": 38
      },
      {
        "numero": 9,
        "texto": "Configurar firewall",
        "pagina": 38
      },
      {
        "numero": 10,
        "texto": "Seguir políticas, procedimentos e legislação de segurança da informação",
        "pagina": 38
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 38
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 38
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 38
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 38
      }
    ],
    "semanas": [
      "O que é um SO, Windows x Linux",
      "Instalação em VM",
      "CLI Windows: navegar, criar, copiar",
      "CLI Linux: navegar, criar, copiar",
      "Arquivos e permissões",
      "Usuários e grupos",
      "Compartilhar pastas em rede",
      "Mapear unidades de rede",
      "Firewall nativo (Windows/Linux)",
      "VPN — conceito e uso",
      "Segurança: ameaças e vulnerabilidades",
      "Engenharia social e credenciais",
      "Política de Segurança (PSI)",
      "LGPD e Marco Civil",
      "Backup e recuperação",
      "Monitoramento e logs",
      "Automação de tarefas no SO",
      "Revisão + laboratório",
      "Revisão + laboratório",
      "Avaliação final"
    ]
  },
  {
    "slug": "levantamento-de-requisitos",
    "subjectId": "requisitos",
    "nome": "Levantamento de Requisitos",
    "parte": null,
    "semestre": 1,
    "horas": 60,
    "paginaPlano": 32,
    "ementa": "Antes de codar, entender o problema: briefing, requisitos funcionais e não funcionais, histórias de usuário, casos de uso, prototipação e documentação que transforma conversa com cliente em software.",
    "topicos": [
      "Briefing e requisitos funcionais x não funcionais",
      "Histórias de usuário e casos de uso",
      "Diagramas e prototipação (wireframes)",
      "Metodologias ágeis e Scrum",
      "Documentação e validação com o cliente"
    ],
    "notaCapacidades": "Capacidades oficiais do Plano de Curso do SENAI-SP para esta unidade: 5 básicas e 4 socioemocionais. É o que você deve conseguir fazer ao final dela.",
    "tecnicas": [
      {
        "numero": 1,
        "texto": "Aplicar técnicas para levantamento de necessidades do cliente considerando regras de negócios.",
        "pagina": 32
      },
      {
        "numero": 2,
        "texto": "Registrar requisitos funcionais e não funcionais, de acordo com as informações coletadas com o cliente.",
        "pagina": 32
      },
      {
        "numero": 3,
        "texto": "Identificar práticas ágeis de acordo com as características e requisitos do projeto",
        "pagina": 32
      },
      {
        "numero": 4,
        "texto": "Aplicar Design Thinking para processos complexos com foco no desenvolvimento de soluções inovadoras",
        "pagina": 32
      },
      {
        "numero": 5,
        "texto": "Aplicar ferramentas de metodologias ágeis na gestão de projetos e desenvolvimento de produtos",
        "pagina": 32
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 32
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 32
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 32
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 32
      }
    ],
    "semanas": [
      "O que é requisito, briefing",
      "Requisitos funcionais x não funcionais",
      "Técnicas: entrevista, brainstorming",
      "Regras de negócio e restrições",
      "Documentação de requisitos",
      "Scrum: papéis e cerimônias",
      "Kanban: quadro, fluxo, WIP",
      "Design Thinking: empatia e ideação",
      "Prototipação e teste (DT)",
      "Validação e gestão de mudanças",
      "Estudo de caso: briefing real",
      "Entrevista simulada com cliente",
      "Registro de requisitos do caso",
      "User stories e backlog",
      "Priorização (MoSCoW)",
      "Protótipo em papel / Figma",
      "Validação com o cliente",
      "Documentação final do caso",
      "Apresentação do caso",
      "Avaliação final"
    ]
  },
  {
    "slug": "arquitetura-de-redes-com-iot",
    "subjectId": "iot-redes",
    "nome": "Arquitetura de Redes com IoT",
    "parte": null,
    "semestre": 1,
    "horas": 75,
    "paginaPlano": 35,
    "ementa": "Como os computadores conversam: topologias, modelo cliente-servidor, endereçamento IP, protocolos, Wi-Fi e a ponte para a Internet das Coisas, preparando o terreno para o ESP32 do último semestre.",
    "topicos": [
      "Topologias e meios de transmissão",
      "Modelo OSI, TCP/IP e endereçamento IP",
      "DNS, DHCP, HTTP e serviços de rede",
      "Wi-Fi, segurança e cabeamento",
      "Introdução à IoT e dispositivos conectados"
    ],
    "notaCapacidades": "Capacidades oficiais do Plano de Curso do SENAI-SP para esta unidade: 5 básicas e 4 socioemocionais. É o que você deve conseguir fazer ao final dela.",
    "tecnicas": [
      {
        "numero": 1,
        "texto": "Identificar as topologias empregadas nas redes de computadores",
        "pagina": 35
      },
      {
        "numero": 2,
        "texto": "Identificar modelos e protocolo TCP/IP de rede e suas aplicações na comunicação entre sistemas computacionais",
        "pagina": 35
      },
      {
        "numero": 3,
        "texto": "Utilizar ativos e passivos que compõem uma rede de computadores",
        "pagina": 35
      },
      {
        "numero": 4,
        "texto": "Aplicar arquitetura de hardware em IoT",
        "pagina": 35
      },
      {
        "numero": 5,
        "texto": "Configurar os tipos de serviços fundamentais de redes",
        "pagina": 35
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 35
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 35
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 35
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 35
      }
    ],
    "semanas": [
      "O que é rede, topologias",
      "Cliente-servidor, P2P, meios de transmissão",
      "TCP/IP, IPv4, portas",
      "IPv6, HTTP/HTTPS",
      "Roteador, switch, access point",
      "Gateway, firewall",
      "MQTT — conceito e aplicação",
      "Hardware IoT: I/O, sensores, memória",
      "Serviços de rede: FTP, HTTP, RDP",
      "Revisão + prática de rede local",
      "Avaliação prática de redes",
      "Projeto de rede — planejamento",
      "Projeto de rede — execução",
      "Apresentação do projeto de rede",
      "Revisão geral Redes",
      "Revisão geral SO",
      "Revisão geral Requisitos",
      "Revisão geral Lógica",
      "Simulado / recuperação",
      "Avaliação final"
    ]
  },
  {
    "slug": "banco-de-dados",
    "subjectId": "db",
    "nome": "Banco de Dados",
    "parte": null,
    "semestre": 2,
    "horas": 75,
    "paginaPlano": 41,
    "ementa": "Guardar dados do jeito certo: modelagem relacional, DER, normalização e SQL no PostgreSQL, do CREATE TABLE às consultas com JOIN e GROUP BY, sempre com o banco da cantina como exemplo.",
    "topicos": [
      "Modelo relacional, DER e normalização",
      "PostgreSQL e pgAdmin na prática",
      "DDL e DML: criar, inserir, atualizar, apagar",
      "SELECT, filtros, JOIN e GROUP BY",
      "Transações, índices e boas práticas"
    ],
    "notaCapacidades": "Capacidades oficiais do Plano de Curso do SENAI-SP para esta unidade: 13 técnicas e 4 socioemocionais. É o que você deve conseguir fazer ao final dela.",
    "tecnicas": [
      {
        "numero": 1,
        "texto": "Identificar as características de banco de dados relacionais e não-relacionais",
        "pagina": 41
      },
      {
        "numero": 2,
        "texto": "Configurar o ambiente para utilização de banco de dados relacional",
        "pagina": 41
      },
      {
        "numero": 3,
        "texto": "Utilizar tipos de dados para definição dos atributos do banco de dados",
        "pagina": 41
      },
      {
        "numero": 4,
        "texto": "Elaborar diagramas de modelagem do banco de dados de acordo com a arquitetura definida",
        "pagina": 41
      },
      {
        "numero": 5,
        "texto": "Utilizar relacionamentos entre as tabelas do banco de dados",
        "pagina": 41
      },
      {
        "numero": 6,
        "texto": "Normalizar a estrutura do banco de dados",
        "pagina": 41
      },
      {
        "numero": 7,
        "texto": "Documentar a estrutura do banco de dados por meio de dicionário de dados",
        "pagina": 41
      },
      {
        "numero": 8,
        "texto": "Configurar usuário e permissões de acesso ao banco de dados",
        "pagina": 41
      },
      {
        "numero": 9,
        "texto": "Utilizar linguagem de definição de dados (DDL)",
        "pagina": 41
      },
      {
        "numero": 10,
        "texto": "Utilizar linguagem de manipulação de dados (DML)",
        "pagina": 41
      },
      {
        "numero": 11,
        "texto": "Utilizar funções nativas do banco de dados",
        "pagina": 41
      },
      {
        "numero": 12,
        "texto": "Aplicar programação em banco de dados utilizando functions, stored procedures, triggers e eventos",
        "pagina": 41
      },
      {
        "numero": 13,
        "texto": "Executar importação e exportação da base de dados",
        "pagina": 41
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 41
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 41
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 41
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 41
      }
    ],
    "semanas": [
      "O que é banco de dados, relacional x não relacional",
      "PostgreSQL: instalar, pgAdmin, criar banco de dados",
      "Tipos de dados, DDL: CREATE TABLE",
      "MER e DER",
      "Normalização (1FN, 2FN, 3FN)",
      "DML: INSERT, UPDATE, DELETE",
      "SELECT, WHERE, ORDER BY, LIMIT",
      "Funções: string, data, agregação",
      "GROUP BY, HAVING, UNION",
      "JOIN: INNER, LEFT, RIGHT, CROSS",
      "Subconsultas: IN, EXISTS, ALL/ANY",
      "VIEW",
      "Stored procedures e functions (PL/pgSQL)",
      "Triggers",
      "TCL: COMMIT, ROLLBACK, SAVEPOINT",
      "Usuários e permissões (GRANT/REVOKE)",
      "Importação/exportação de dados",
      "Revisão + banco do projeto",
      "Avaliação prática: modelar + SQL",
      "Avaliação final"
    ]
  },
  {
    "slug": "linguagem-de-marcacao",
    "subjectId": "html-css",
    "nome": "Linguagem de Marcação",
    "parte": null,
    "semestre": 2,
    "horas": 75,
    "paginaPlano": 44,
    "ementa": "A cara da web: HTML semântico validado, CSS do zero até Flexbox, layout responsivo, formulários e acessibilidade, construindo páginas reais semana a semana.",
    "topicos": [
      "HTML semântico e validação W3C",
      "CSS: seletores, box model e cores",
      "Flexbox e layout responsivo",
      "Formulários, tabelas e mídia",
      "Acessibilidade e boas práticas"
    ],
    "notaCapacidades": "Capacidades oficiais do Plano de Curso do SENAI-SP para esta unidade: 9 técnicas e 4 socioemocionais. É o que você deve conseguir fazer ao final dela.",
    "tecnicas": [
      {
        "numero": 1,
        "texto": "Identificar as características e tipos de linguagem de marcação",
        "pagina": 44
      },
      {
        "numero": 2,
        "texto": "Desenhar leiautes de tela para ambientes web",
        "pagina": 44
      },
      {
        "numero": 3,
        "texto": "Utilizar linguagem de marcação para desenvolvimento de páginas web",
        "pagina": 44
      },
      {
        "numero": 4,
        "texto": "Codificar leiautes de página web",
        "pagina": 44
      },
      {
        "numero": 5,
        "texto": "Utilizar semântica de linguagem de marcação conforme normas",
        "pagina": 44
      },
      {
        "numero": 6,
        "texto": "Elaborar formulários de página web",
        "pagina": 44
      },
      {
        "numero": 7,
        "texto": "Aplicar técnicas de estilização de páginas web",
        "pagina": 44
      },
      {
        "numero": 8,
        "texto": "Utilizar ferramentas gráficas para interface web e mobile",
        "pagina": 44
      },
      {
        "numero": 9,
        "texto": "Otimizar imagens para aplicação em ambientes web e mobile",
        "pagina": 44
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 44
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 44
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 44
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 44
      }
    ],
    "semanas": [
      "WWW, hospedagem e wireframe",
      "HTML: estrutura, semântica e validação W3C",
      "Textos, títulos, listas e links",
      "Imagens, cores e tabelas",
      "Formulários: inputs, select e validação",
      "CSS: seletores, cores e fontes",
      "Box model: margin, border, padding",
      "Display, position, float e z-index",
      "Flexbox I: container, direção e wrap",
      "Flexbox II: justify, align e gap",
      "Flexbox III: layout de página completa",
      "Pseudo-classes, transition e efeitos",
      "Responsivo com Flex e media queries",
      "Projeto: site completo em HTML e CSS Flex",
      "Projeto: formulários e validação",
      "Acessibilidade e ARIA — básico",
      "Otimização de imagens e performance",
      "Revisão e site do projeto",
      "Avaliação prática: site responsivo em Flexbox",
      "Avaliação final e Git/GitHub"
    ]
  },
  {
    "slug": "back-end-1",
    "subjectId": "backend",
    "nome": "Programação Back-End",
    "parte": "Parte 1",
    "semestre": 2,
    "horas": 105,
    "paginaPlano": 48,
    "ementa": "JavaScript moderno e o servidor: Node.js com Express, rotas, APIs REST consumidas e criadas, e o padrão MVC já nesta parte, com CRUD persistido em arquivo JSON, sem banco de dados ainda.",
    "topicos": [
      "JavaScript moderno: arrow, spread, desestruturação",
      "Assíncrono: promises, async/await e fetch",
      "Node.js, npm, nodemon e ES Modules",
      "Express: rotas, middlewares e API REST",
      "MVC com CRUD em JSON"
    ],
    "notaCapacidades": "No Plano de Curso, esta unidade é uma só, de 225h. Aqui no portal ela é dividida em partes: esta página mostra as capacidades técnicas da Parte 1 (capacidades 1 a 8, de 14); as demais estão nas outras partes da unidade. As socioemocionais valem para a unidade inteira.",
    "tecnicas": [
      {
        "numero": 1,
        "texto": "Utilizar o paradigma da programação orientada a objetos",
        "pagina": 48
      },
      {
        "numero": 2,
        "texto": "Elaborar diagramas de classe",
        "pagina": 48
      },
      {
        "numero": 3,
        "texto": "Aplicar técnicas de código limpo (clean code)",
        "pagina": 48
      },
      {
        "numero": 4,
        "texto": "Identificar as características de programação back-end em ambiente web",
        "pagina": 48
      },
      {
        "numero": 5,
        "texto": "Preparar o ambiente necessário ao desenvolvimento back-end para a plataforma web",
        "pagina": 48
      },
      {
        "numero": 6,
        "texto": "Definir os elementos de entrada, processamento e saída para a programação da aplicação web",
        "pagina": 48
      },
      {
        "numero": 7,
        "texto": "Utilizar design patterns no desenvolvimento da aplicação web",
        "pagina": 48
      },
      {
        "numero": 8,
        "texto": "Definir os frameworks a serem utilizados no desenvolvimento da aplicação web",
        "pagina": 48
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 49
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 49
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 49
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 49
      }
    ],
    "semanas": [
      "JS moderno I: let/const, arrow, desestruturação",
      "JS moderno II: template literals, spread/rest",
      "Métodos de array I: map, filter, find",
      "Métodos de array II: reduce, sort, some/every",
      "Métodos de array III: prática — relatórios",
      "Objetos: classes, métodos, JSON",
      "Assíncrono I: callbacks e Promise",
      "Assíncrono II: async/await",
      "Fetch I: consumir API pública (ViaCEP, JSONPlaceholder)",
      "Fetch II: tratar erros, loading, JSON",
      "Node I: o que é, npm, package.json",
      "Node II: ES Modules (import/export)",
      "Node III: módulos nativos (fs, path, http)",
      "Express I: primeiro servidor, rotas GET",
      "Express II: rotas POST/PUT/DELETE, req/res",
      "Express III: nodemon, estrutura de pastas, middlewares, JSON, status HTTP",
      "MVC I: conceito — Model, View (JSON), Controller",
      "MVC II: CRUD em memória com MVC (routes/controllers/models)",
      "MVC III: CRUD persistido em JSON (fs) em MVC",
      "Avaliação final + API do projeto"
    ]
  },
  {
    "slug": "projetos-de-software-1",
    "subjectId": "projetos",
    "nome": "Projetos de Software",
    "parte": "Parte 1",
    "semestre": 2,
    "horas": 45,
    "paginaPlano": 63,
    "ementa": "Projeto de verdade em equipe: briefing com cliente, formação de times, backlog, sprints, prototipação e a primeira entrega navegável do sistema da turma.",
    "topicos": [
      "Equipes, papéis e briefing com cliente",
      "Backlog, sprints e Kanban",
      "Prototipação e identidade visual",
      "Desenvolvimento iterativo com entregas",
      "Apresentação e retrospectiva"
    ],
    "notaCapacidades": "No Plano de Curso, esta unidade é uma só, de 135h. Aqui no portal ela é dividida em partes: esta página mostra as capacidades técnicas da Parte 1 (capacidades 1 a 4, de 11); as demais estão nas outras partes da unidade. As socioemocionais valem para a unidade inteira.",
    "tecnicas": [
      {
        "numero": 1,
        "texto": "Definir a sequência das atividades para desenvolvimento dos componentes, de acordo com os requisitos do sistema",
        "pagina": 63
      },
      {
        "numero": 2,
        "texto": "Definir a infraestrutura física a ser utilizada no desenvolvimento dos componentes",
        "pagina": 63
      },
      {
        "numero": 3,
        "texto": "Projetar os componentes do sistema considerando as plataformas computacionais",
        "pagina": 63
      },
      {
        "numero": 4,
        "texto": "Definir os recursos humanos e materiais para o desenvolvimento dos componentes",
        "pagina": 63
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 63
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 63
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 63
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 64
      },
      {
        "texto": "Demonstrar resiliência emocional",
        "pagina": 64
      },
      {
        "texto": "Trabalhar em equipe",
        "pagina": 64
      },
      {
        "texto": "Demonstrar criatividade e inovação",
        "pagina": 64
      }
    ],
    "semanas": [
      "Apresentação do projeto, formação de equipes",
      "Briefing com cliente (simulado/real)",
      "Levantamento de requisitos do projeto",
      "Requisitos funcionais e não funcionais",
      "Modelagem: DER do projeto",
      "Dicionário de dados do projeto",
      "Protótipo de telas (Figma/papel)",
      "Validação do protótipo",
      "Revisão de requisitos + DER",
      "Sprint 1 — planejamento (Scrum/Kanban)",
      "Sprint 1 — execução",
      "Sprint 1 — revisão",
      "Sprint 2 — planejamento",
      "Sprint 2 — execução",
      "Sprint 2 — revisão",
      "Documentação parcial",
      "Apresentação parcial",
      "Integração: front estático + API",
      "Retrospectiva do semestre",
      "Entrega parcial do projeto (0-100, mínimo 50)"
    ]
  },
  {
    "slug": "back-end-2",
    "subjectId": "backend",
    "nome": "Programação Back-End",
    "parte": "Parte 2",
    "semestre": 3,
    "horas": 120,
    "paginaPlano": 48,
    "ementa": "O back-end profissional: o CRUD em JSON migra para o PostgreSQL, a arquitetura ganha services e repository, e entram autenticação com JWT, upload de arquivos, testes e deploy.",
    "topicos": [
      "PostgreSQL migrando o CRUD JSON",
      "Services, repository e separação de camadas",
      "Autenticação e autorização com JWT",
      "Upload, validação e tratamento de erros",
      "Testes e deploy da API"
    ],
    "notaCapacidades": "No Plano de Curso, esta unidade é uma só, de 225h. Aqui no portal ela é dividida em partes: esta página mostra as capacidades técnicas da Parte 2 (capacidades 9 a 14, de 14); as demais estão nas outras partes da unidade. As socioemocionais valem para a unidade inteira.",
    "tecnicas": [
      {
        "numero": 9,
        "texto": "Utilizar interações com base de dados para desenvolvimento de sistemas web",
        "pagina": 48
      },
      {
        "numero": 10,
        "texto": "Transferir arquivos entre cliente e servidor por meio da aplicação web",
        "pagina": 48
      },
      {
        "numero": 11,
        "texto": "Estabelecer envio de notificações entre cliente e servidor por meio de aplicação web",
        "pagina": 48
      },
      {
        "numero": 12,
        "texto": "Desenvolver API (web services) para integração de dados entre plataformas",
        "pagina": 48
      },
      {
        "numero": 13,
        "texto": "Desenvolver sistemas web de acordo com as regras de negócio estabelecidas",
        "pagina": 49
      },
      {
        "numero": 14,
        "texto": "Publicar a aplicação web",
        "pagina": 49
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 49
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 49
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 49
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 49
      }
    ],
    "semanas": [
      "Postgres I: primeiro contato — migrar o CRUD JSON para o Postgres",
      "MVC já dominado — avançar: services, repository, separação Model/Controller",
      "Validação de dados (entrada)",
      "Tratamento de erros centralizado",
      "Autenticação I: hash de senha (bcrypt)",
      "Autenticação II: JWT, login, rotas protegidas",
      "Upload de arquivos (multer)",
      "Relatórios: filtros, paginação",
      "Documentação de API (Swagger/Postman)",
      "Testes de API (manuais + automatizados — intro)",
      "Segurança: variáveis de ambiente, CORS",
      "Deploy I: variáveis, build, Render/VPS",
      "Deploy II: Postgres na nuvem",
      "Refatoração: MVC → services/repository, código limpo",
      "Projeto: API completa do projeto (cantina)",
      "Revisão + laboratório",
      "Avaliação prática: API REST",
      "Recuperação / reforço",
      "Simulado integrador",
      "Avaliação final"
    ]
  },
  {
    "slug": "front-end-1",
    "subjectId": "frontend",
    "nome": "Programação Front-End",
    "parte": "Parte 1",
    "semestre": 3,
    "horas": 75,
    "paginaPlano": 52,
    "ementa": "JavaScript no navegador: DOM, eventos e consumo da API da cantina com fetch, e depois do CSS puro, o Tailwind para montar interfaces rápidas e bonitas.",
    "topicos": [
      "DOM, eventos e manipulação de elementos",
      "Fetch consumindo a API do back-end",
      "Formulários, validação e estados da tela",
      "Tailwind CSS na prática",
      "Projeto front integrado à API"
    ],
    "notaCapacidades": "No Plano de Curso, esta unidade é uma só, de 150h. Aqui no portal ela é dividida em partes: esta página mostra as capacidades técnicas da Parte 1 (capacidades 1 a 5, de 9); as demais estão nas outras partes da unidade. As socioemocionais valem para a unidade inteira.",
    "tecnicas": [
      {
        "numero": 1,
        "texto": "Utilizar semântica de linguagem de marcação conforme normas",
        "pagina": 52
      },
      {
        "numero": 2,
        "texto": "Elaborar formulários de página web",
        "pagina": 52
      },
      {
        "numero": 3,
        "texto": "Utilizar ferramentas gráficas para interface web e mobile",
        "pagina": 52
      },
      {
        "numero": 4,
        "texto": "Adequar a interface web para diferentes dispositivos de acesso",
        "pagina": 52
      },
      {
        "numero": 5,
        "texto": "Desenvolver interfaces web interativas com linguagem de programação",
        "pagina": 52
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 52
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 52
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 52
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 52
      }
    ],
    "semanas": [
      "JS no navegador: DOM, eventos",
      "Manipular elementos, criar/remover",
      "Formulários: ler, validar, enviar",
      "Fetch: GET e exibir lista (tabela/cards)",
      "Fetch: POST/PUT/DELETE (CRUD completo)",
      "CSS: revisão Flex + responsivo",
      "Tailwind I: instalar, classes utilitárias",
      "Tailwind II: Flex no Tailwind, responsivo",
      "UX/UI: usabilidade, fluxos",
      "Acessibilidade, ARIA, performance",
      "Projeto front: consumir a própria API",
      "Projeto front: CRUD completo",
      "Revisão + refatoração do front",
      "Tailwind III: componentes, dark — básico",
      "Projeto: front completo do projeto",
      "Revisão + laboratório",
      "Avaliação prática: front + API",
      "Recuperação / reforço",
      "Simulado integrador",
      "Avaliação final"
    ]
  },
  {
    "slug": "dispositivos-moveis-1",
    "subjectId": "mobile",
    "nome": "Programação para Dispositivos Móveis",
    "parte": "Parte 1",
    "semestre": 3,
    "horas": 60,
    "paginaPlano": 55,
    "ementa": "Aplicativos com React Native em JavaScript puro e Expo: componentes, StyleSheet, navegação, listas e consumo de API, construindo o app da cantina.",
    "topicos": [
      "Expo e o panorama mobile",
      "Componentes, props, estado e StyleSheet",
      "Navegação entre telas",
      "Listas, formulários e AsyncStorage",
      "Consumo de API no app"
    ],
    "notaCapacidades": "No Plano de Curso, esta unidade é uma só, de 120h. Aqui no portal ela é dividida em partes: esta página mostra as capacidades técnicas da Parte 1 (capacidades 1 a 7, de 11); as demais estão nas outras partes da unidade. As socioemocionais valem para a unidade inteira.",
    "tecnicas": [
      {
        "numero": 1,
        "texto": "Identificar as características de programação de dispositivos móveis",
        "pagina": 55
      },
      {
        "numero": 2,
        "texto": "Preparar o ambiente necessário ao desenvolvimento do sistema para a plataforma mobile",
        "pagina": 55
      },
      {
        "numero": 3,
        "texto": "Interpretar os requisitos do sistema, tendo em vista a elaboração dos componentes em ambiente mobile",
        "pagina": 55
      },
      {
        "numero": 4,
        "texto": "Definir os elementos de entrada, processamento e saída para a codificação das funcionalidades mobile",
        "pagina": 55
      },
      {
        "numero": 5,
        "texto": "Projetar interfaces para dispositivos móveis",
        "pagina": 55
      },
      {
        "numero": 6,
        "texto": "Implementar o código respeitando as características da linguagem na plataforma mobile",
        "pagina": 55
      },
      {
        "numero": 7,
        "texto": "Persistir dados em dispositivos móveis",
        "pagina": 55
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 55
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 55
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 55
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 55
      }
    ],
    "semanas": [
      "Mobile: panorama, Expo, criar projeto",
      "Componentes: View, Text, StyleSheet",
      "Props e estado (useState)",
      "Listas: FlatList, dados da API",
      "Navegação: Stack Navigator",
      "Navegação: passar parâmetros",
      "Formulários mobile, validação",
      "Consumo de API no app (fetch/axios)",
      "Persistência local: AsyncStorage",
      "Câmera, GPS — intro (Expo)",
      "Projeto mobile: telas do MVP",
      "Projeto mobile: CRUD completo",
      "Revisão + refatoração do app",
      "Publicação: build APK (Expo)",
      "Projeto: app completo do projeto",
      "Revisão + laboratório",
      "Avaliação prática: app + API",
      "Recuperação / reforço",
      "Simulado integrador",
      "Avaliação final"
    ]
  },
  {
    "slug": "projetos-de-software-2",
    "subjectId": "projetos",
    "nome": "Projetos de Software",
    "parte": "Parte 2",
    "semestre": 3,
    "horas": 45,
    "paginaPlano": 63,
    "ementa": "O MVP sai do papel: revisão do projeto, backlog priorizado, sprints de desenvolvimento com front, back e mobile integrados, testes com usuários e apresentação do produto mínimo viável.",
    "topicos": [
      "Backlog do MVP e planejamento de sprints",
      "Integração front, back e mobile",
      "Testes com usuários e ajustes",
      "Qualidade, correções e polimento",
      "Apresentação do MVP"
    ],
    "notaCapacidades": "No Plano de Curso, esta unidade é uma só, de 135h. Aqui no portal ela é dividida em partes: esta página mostra as capacidades técnicas da Parte 2 (capacidades 5 a 9, de 11); as demais estão nas outras partes da unidade. As socioemocionais valem para a unidade inteira.",
    "tecnicas": [
      {
        "numero": 5,
        "texto": "Elaborar cronograma das etapas sequenciadas do desenvolvimento dos componentes, considerando a integração com outros profissionais envolvidos no projeto",
        "pagina": 63
      },
      {
        "numero": 6,
        "texto": "Definir o custo estimado para o desenvolvimento dos componentes",
        "pagina": 63
      },
      {
        "numero": 7,
        "texto": "Definir os softwares a serem utilizados no desenvolvimento do sistema",
        "pagina": 63
      },
      {
        "numero": 8,
        "texto": "Definir as dependências de software considerando os componentes do sistema, para a sua implantação",
        "pagina": 63
      },
      {
        "numero": 9,
        "texto": "Elaborar documentação técnica do sistema",
        "pagina": 63
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 63
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 63
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 63
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 64
      },
      {
        "texto": "Demonstrar resiliência emocional",
        "pagina": 64
      },
      {
        "texto": "Trabalhar em equipe",
        "pagina": 64
      },
      {
        "texto": "Demonstrar criatividade e inovação",
        "pagina": 64
      }
    ],
    "semanas": [
      "Revisão do projeto, backlog do MVP",
      "Sprint 3 — planejamento",
      "Sprint 3 — execução (API)",
      "Sprint 3 — revisão",
      "Sprint 4 — planejamento",
      "Sprint 4 — execução (front)",
      "Sprint 4 — revisão",
      "Integração web + mobile + API",
      "Testes manuais do MVP",
      "Correções do MVP",
      "Documentação do MVP",
      "Apresentação do MVP",
      "Retrospectiva",
      "Planejamento do Sem. 4",
      "Sprint 5 — início",
      "Sprint 5 — execução",
      "Sprint 5 — revisão",
      "Ajustes finais do MVP",
      "Ensaio da apresentação",
      "Entrega do MVP (0-100, mínimo 50)"
    ]
  },
  {
    "slug": "front-end-2",
    "subjectId": "frontend",
    "nome": "Programação Front-End",
    "parte": "Parte 2",
    "semestre": 4,
    "horas": 75,
    "paginaPlano": 52,
    "ementa": "React com JavaScript: componentes, estado, rotas e consumo de API em uma aplicação completa, fechando a trilha front-end do curso.",
    "topicos": [
      "React com JavaScript",
      "Componentes, props e estado",
      "Rotas e consumo de API",
      "Formulários e autenticação no front",
      "Build e deploy da aplicação"
    ],
    "notaCapacidades": "No Plano de Curso, esta unidade é uma só, de 150h. Aqui no portal ela é dividida em partes: esta página mostra as capacidades técnicas da Parte 2 (capacidades 6 a 9, de 9); as demais estão nas outras partes da unidade. As socioemocionais valem para a unidade inteira.",
    "tecnicas": [
      {
        "numero": 6,
        "texto": "Aplicar técnicas de estilização de páginas web",
        "pagina": 52
      },
      {
        "numero": 7,
        "texto": "Desenvolver interfaces web utilizando frameworks",
        "pagina": 52
      },
      {
        "numero": 8,
        "texto": "Desenvolver interfaces web consumindo API",
        "pagina": 52
      },
      {
        "numero": 9,
        "texto": "Diferenciar os aspectos de aplicabilidade entre as experiências do usuário (UX) e a interface do usuário (UI)",
        "pagina": 52
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 52
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 52
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 52
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 52
      }
    ],
    "semanas": []
  },
  {
    "slug": "dispositivos-moveis-2",
    "subjectId": "mobile",
    "nome": "Programação para Dispositivos Móveis",
    "parte": "Parte 2",
    "semestre": 4,
    "horas": 60,
    "paginaPlano": 55,
    "ementa": "O app amadurece: recursos nativos do aparelho, sensores, notificações, publicação e o fechamento do aplicativo do projeto.",
    "topicos": [
      "Recursos nativos e sensores",
      "Notificações e permissões",
      "Persistência e sincronização",
      "Publicação do app",
      "Projeto mobile final"
    ],
    "notaCapacidades": "No Plano de Curso, esta unidade é uma só, de 120h. Aqui no portal ela é dividida em partes: esta página mostra as capacidades técnicas da Parte 2 (capacidades 8 a 11, de 11); as demais estão nas outras partes da unidade. As socioemocionais valem para a unidade inteira.",
    "tecnicas": [
      {
        "numero": 8,
        "texto": "Realizar a integração de dispositivos móveis aos serviços web",
        "pagina": 55
      },
      {
        "numero": 9,
        "texto": "Realizar os testes unitários nos componentes do sistema mobile",
        "pagina": 55
      },
      {
        "numero": 10,
        "texto": "Publicar aplicativos para a plataforma mobile",
        "pagina": 55
      },
      {
        "numero": 11,
        "texto": "Utilizar os elementos da programação orientada a objetos em aplicações para dispositivos móveis",
        "pagina": 55
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 55
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 55
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 55
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 55
      }
    ],
    "semanas": []
  },
  {
    "slug": "internet-das-coisas",
    "subjectId": "iot-advanced",
    "nome": "Internet das Coisas",
    "parte": null,
    "semestre": 4,
    "horas": 75,
    "paginaPlano": 58,
    "ementa": "Hardware conectado: ESP32, sensores e atuadores, protocolos de comunicação e um projeto IoT que conversa com a web.",
    "topicos": [
      "ESP32 e o ecossistema IoT",
      "Sensores, atuadores e GPIO",
      "Wi-Fi, HTTP e MQTT",
      "Dashboard e integração com a API",
      "Projeto IoT final"
    ],
    "notaCapacidades": "Capacidades oficiais do Plano de Curso do SENAI-SP para esta unidade: 6 técnicas e 4 socioemocionais. É o que você deve conseguir fazer ao final dela.",
    "tecnicas": [
      {
        "numero": 1,
        "texto": "Identificar as diferenças entre as aplicações do IoT e IIoT",
        "pagina": 58
      },
      {
        "numero": 2,
        "texto": "Identificar os tipos de hardwares e soluções disponíveis",
        "pagina": 58
      },
      {
        "numero": 3,
        "texto": "Configurar ambientes de desenvolvimento",
        "pagina": 58
      },
      {
        "numero": 4,
        "texto": "Implementar protocolos de comunicação",
        "pagina": 58
      },
      {
        "numero": 5,
        "texto": "Integrar a automação em plataforma na nuvem",
        "pagina": 58
      },
      {
        "numero": 6,
        "texto": "Conectar as aplicações gráficas",
        "pagina": 58
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 58
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 58
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 58
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 58
      }
    ],
    "semanas": []
  },
  {
    "slug": "teste-de-software",
    "subjectId": "testes",
    "nome": "Teste de Software",
    "parte": null,
    "semestre": 4,
    "horas": 45,
    "paginaPlano": 61,
    "ementa": "Qualidade como hábito: tipos de teste, casos de teste, testes automatizados e o processo que garante que o sistema funciona antes de chegar ao usuário.",
    "topicos": [
      "Fundamentos e tipos de teste",
      "Casos de teste e plano de testes",
      "Testes automatizados",
      "Testes de API e de interface",
      "Qualidade no processo ágil"
    ],
    "notaCapacidades": "Capacidades oficiais do Plano de Curso do SENAI-SP para esta unidade: 6 técnicas e 4 socioemocionais. É o que você deve conseguir fazer ao final dela.",
    "tecnicas": [
      {
        "numero": 1,
        "texto": "Definir as técnicas de testes a serem utilizadas no roteiro de testes do sistema",
        "pagina": 61
      },
      {
        "numero": 2,
        "texto": "Elaborar cenários de testes, considerando os pontos do sistema a serem testados e as técnicas definidas",
        "pagina": 61
      },
      {
        "numero": 3,
        "texto": "Configurar o ambiente de teste de acordo com o cenário elaborado",
        "pagina": 61
      },
      {
        "numero": 4,
        "texto": "Executar os testes de acordo com o cenário elaborado",
        "pagina": 61
      },
      {
        "numero": 5,
        "texto": "Validar os cenários estabelecidos de acordo com os resultados de testes",
        "pagina": 61
      },
      {
        "numero": 6,
        "texto": "Elaborar relatório dos resultados da validação do software",
        "pagina": 61
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 61
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 61
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 61
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 61
      }
    ],
    "semanas": []
  },
  {
    "slug": "projetos-de-software-3",
    "subjectId": "projetos",
    "nome": "Projetos de Software",
    "parte": "Parte 3",
    "semestre": 4,
    "horas": 45,
    "paginaPlano": 63,
    "ementa": "A reta final: o projeto completo, documentado, testado e apresentado para a banca, do briefing do primeiro ano ao produto entregue.",
    "topicos": [
      "Fechamento do escopo e backlog final",
      "Sprints finais e correções",
      "Documentação do projeto",
      "Preparação da apresentação",
      "Defesa do projeto final"
    ],
    "notaCapacidades": "No Plano de Curso, esta unidade é uma só, de 135h. Aqui no portal ela é dividida em partes: esta página mostra as capacidades técnicas da Parte 3 (capacidades 10 e 11, de 11); as demais estão nas outras partes da unidade. As socioemocionais valem para a unidade inteira.",
    "tecnicas": [
      {
        "numero": 10,
        "texto": "Implementar as funcionalidades de acordo com os requisitos definidos",
        "pagina": 63
      },
      {
        "numero": 11,
        "texto": "Pesquisar em diversas fontes de informação tendo em vista as melhores práticas de mercado considerando, inclusive, a performance e a qualidade de software",
        "pagina": 63
      }
    ],
    "socioemocionais": [
      {
        "texto": "Demonstrar autogestão",
        "pagina": 63
      },
      {
        "texto": "Demonstrar pensamento analítico",
        "pagina": 63
      },
      {
        "texto": "Demonstrar inteligência emocional",
        "pagina": 63
      },
      {
        "texto": "Demonstrar autonomia",
        "pagina": 64
      },
      {
        "texto": "Demonstrar resiliência emocional",
        "pagina": 64
      },
      {
        "texto": "Trabalhar em equipe",
        "pagina": 64
      },
      {
        "texto": "Demonstrar criatividade e inovação",
        "pagina": 64
      }
    ],
    "semanas": []
  }
];

export const TOTAL_HORAS = UNIDADES.reduce((acc, u) => acc + u.horas, 0);
export const horasDoSemestre = (semestre: number) =>
  UNIDADES.filter((u) => u.semestre === semestre).reduce((acc, u) => acc + u.horas, 0);
export const unidadesDoSemestre = (semestre: number) =>
  UNIDADES.filter((u) => u.semestre === semestre);
export const unidadePorSlug = (slug: string) => UNIDADES.find((u) => u.slug === slug);
export const unidadesDaDisciplina = (subjectId: string) =>
  UNIDADES.filter((u) => u.subjectId === subjectId);
export const tituloUnidade = (u: UnidadeCurricular) =>
  u.parte ? `${u.nome} — ${u.parte}` : u.nome;
