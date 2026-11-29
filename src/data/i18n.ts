import type { Language } from '../types/portfolio';

export interface TranslationDict {
  navHome: string;
  navSkills: string;
  navProjects: string;
  navExp: string;
  navContact: string;
  heroBadge: string;
  heroGreeting: string;
  heroPrefix: string;
  heroBio: string;
  heroCtaProjects: string;
  heroCtaEmail: string;
  heroCopied: string;
  statProductionLabel: string;
  statProductionSub: string;
  statBenchLabel: string;
  statBenchSub: string;
  statLakeLabel: string;
  statLakeSub: string;
  statReposLabel: string;
  statReposSub: string;
  skillsPrefix: string;
  skillsHighlight: string;
  skillsSub: string;
  filterAll: string;
  filterBackend: string;
  filterFrontend: string;
  filterInfra: string;
  projectsPrefix: string;
  projectsHighlight: string;
  projectsSub: string;
  proj1Type: string;
  proj1Desc: string;
  proj2Type: string;
  proj2Desc: string;
  proj3Type: string;
  proj3Desc: string;
  btnCode: string;
  btnDetails: string;
  modalArchitecture: string;
  modalHighlights: string;
  modalStack: string;
  modalClose: string;
  moreProjects: string;
  expHighlight: string;
  expSuffix: string;
  expSub: string;
  expPwdevDate: string;
  expPwdevRole: string;
  expPwdevOrg: string;
  expPwdevDesc: string;
  exp1Date: string;
  exp1Role: string;
  exp1Org: string;
  exp1Desc: string;
  exp2Date: string;
  exp2Role: string;
  exp2Org: string;
  exp2Desc: string;
  exp3Date: string;
  exp3Role: string;
  exp3Org: string;
  exp3Desc: string;
  contactKicker: string;
  contactTitle: string;
  contactDesc: string;
  contactSend: string;
  publicRepos: string;
  footerNote: string;
  backTop: string;
  toastCopied: string;
  toastLight: string;
  toastDark: string;
  toastLang: string;
  cmdPlaceholder: string;
  cmdEmpty: string;
  cmdGroupNav: string;
  cmdGroupActions: string;
  cmdGroupSocial: string;
  cmdToggleTheme: string;
  cmdToggleLang: string;
  cmdCopyEmail: string;
  cmdHint: string;
  roles: string[];
}

export const I18N: Record<Language, TranslationDict> = {
  pt: {
    navHome: 'Início',
    navSkills: 'Habilidades',
    navProjects: 'Projetos',
    navExp: 'Experiências',
    navContact: 'Contato',
    heroBadge: 'Arapiraca, AL · Aberto a colaborações',
    heroGreeting: 'Oi, eu sou',
    heroPrefix: 'Eu sou',
    heroBio:
      'Desenvolvedor Full Stack na PWDEV, desenvolvedor de software na Prefeitura de Arapiraca e estudante de Ciência da Computação na UFAL. Construo APIs RESTful e plataformas digitais com Laravel, Vue, React, TypeScript e Docker, transformando requisitos complexos em software limpo e funcional.',
    heroCtaProjects: 'Ver Projetos',
    heroCtaEmail: 'Copiar E-mail',
    heroCopied: 'E-mail Copiado!',
    statProductionLabel: 'Em Produção',
    statProductionSub: 'PWDEV · Pref. Arapiraca',
    statBenchLabel: 'Linhas em Benchmark',
    statBenchSub: 'PostgreSQL · Mongo · Cassandra',
    statLakeLabel: 'Municípios no Data Lake',
    statLakeSub: 'Arquitetura Medalhão + IBGE',
    statReposLabel: 'Repos Públicos',
    statReposSub: 'GitHub · @Deivisson-dev',
    skillsPrefix: 'Minhas',
    skillsHighlight: 'Habilidades',
    skillsSub:
      'Tecnologias e ferramentas que utilizo no dia a dia para desenvolver, escalar e manter aplicações web.',
    filterAll: 'Todas',
    filterBackend: 'Backend',
    filterFrontend: 'Frontend',
    filterInfra: 'Dados & Infra',
    projectsPrefix: 'Meus',
    projectsHighlight: 'Projetos',
    projectsSub:
      'Seleção de projetos que combinam engenharia de dados, bancos em escala e visão computacional.',
    proj1Type: 'Engenharia de Dados · Arquitetura Medalhão',
    proj1Desc:
      'Data lake completo em arquitetura medalhão (Bronze → Prata → Ouro) rodando em contêineres Docker: armazenamento S3 com MinIO, catálogo Hive Metastore, motor SQL Trino, orquestração Airflow e dashboards no Superset integrando emendas parlamentares aos dados do IBGE (5.571 municípios).',
    proj2Type: 'Performance & Banco de Dados · 1,5M linhas',
    proj2Desc:
      'Estudo comparativo de modelagem e performance entre PostgreSQL, MongoDB e Cassandra sobre um dataset público real em duas escalas (15 mil e 1,54 milhão de linhas), 8 consultas e 5 modelagens — demonstrando variação de até 40× guiada pela escolha de modelagem.',
    proj3Type: 'Visão Computacional · UFAL',
    proj3Desc:
      'Pipeline completo de detecção e quantificação de doenças em folhas utilizando exclusivamente técnicas clássicas de Processamento Digital de Imagens — sem deep learning — com extração explícita de cor, textura e morfologia sobre o dataset PlantVillage (38 classes).',
    btnCode: 'Código',
    btnDetails: 'Ver detalhes',
    modalArchitecture: 'Arquitetura & Abordagem',
    modalHighlights: 'Destaques de Engenharia',
    modalStack: 'Stack utilizada',
    modalClose: 'Fechar detalhes',
    moreProjects: 'Explorar todos os repositórios no GitHub',
    expHighlight: 'Experiências',
    expSuffix: '& Formação',
    expSub:
      'Trajetória profissional em desenvolvimento full stack, setor público, formação acadêmica e projetos open source.',
    expPwdevDate: 'Mai 2025 — Atual',
    expPwdevRole: 'Desenvolvedor Full Stack',
    expPwdevOrg: 'PWDEV · Meio período · Remoto',
    expPwdevDesc:
      'Desenvolvimento Full Stack com foco na criação de APIs RESTful em Laravel, integração com interfaces modernas em Vue.js, TypeScript e Tailwind CSS, modelagem e manutenção de banco de dados PostgreSQL, gerenciamento de ambientes com Docker e versionamento com Git/GitHub seguindo boas práticas de arquitetura e documentação.',
    exp1Date: 'Atual',
    exp1Role: 'Software Developer',
    exp1Org: 'Prefeitura de Arapiraca · Arapiraca, AL',
    exp1Desc:
      'Desenvolvimento e manutenção de plataformas digitais que atendem a administração pública municipal, utilizando Laravel, Inertia, Vue.js, PostgreSQL, Docker e automações de CI/CD.',
    exp2Date: 'Em andamento',
    exp2Role: 'Ciência da Computação',
    exp2Org: 'Universidade Federal de Alagoas (UFAL) · Campus Arapiraca',
    exp2Desc:
      'Graduação em Ciência da Computação com projetos práticos em Processamento Digital de Imagens, Compiladores (Flex & Bison), Modelagem e Performance de Bancos de Dados e Engenharia de Software.',
    exp3Date: '2021 — Atual',
    exp3Role: 'Projetos Web & Open Source',
    exp3Org: 'GitHub · @Deivisson-dev',
    exp3Desc:
      'Construção contínua de aplicações full-stack, APIs REST, interfaces responsivas e ferramentas de produtividade em código aberto com PHP, TypeScript, React, Vue e Python.',
    contactKicker: 'Vamos conversar',
    contactTitle: 'Tem um projeto ou ideia em mente?',
    contactDesc:
      'Aberto a colaborações em open source, projetos de impacto e conexões na área de tecnologia.',
    contactSend: 'Enviar E-mail',
    publicRepos: 'repos públicos',
    footerNote: 'Feito com React, TypeScript, Tailwind & Framer Motion.',
    backTop: 'Voltar ao topo ↑',
    toastCopied: 'E-mail copiado para a área de transferência!',
    toastLight: 'Tema claro ativado',
    toastDark: 'Tema escuro ativado',
    toastLang: 'Idioma alterado para Português',
    cmdPlaceholder: 'Buscar seção, ação ou link...',
    cmdEmpty: 'Nenhum comando encontrado.',
    cmdGroupNav: 'Navegação',
    cmdGroupActions: 'Ações rápidas',
    cmdGroupSocial: 'Links externos',
    cmdToggleTheme: 'Alternar tema (Claro / Escuro)',
    cmdToggleLang: 'Alternar idioma (PT / EN)',
    cmdCopyEmail: 'Copiar e-mail profissional',
    cmdHint: '↑↓ navegar · Enter selecionar · Esc fechar',
    roles: [
      'Desenvolvedor Full-Stack @ PWDEV',
      'Software Developer @ Arapiraca',
      'Estudante de Computação @ UFAL',
      'Entusiasta de Open Source',
    ],
  },
  en: {
    navHome: 'Home',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navExp: 'Experience',
    navContact: 'Contact',
    heroBadge: 'Arapiraca, Brazil · Open to collaborations',
    heroGreeting: "Hi, I'm",
    heroPrefix: "I'm a",
    heroBio:
      'Full-Stack Developer at PWDEV, Software Developer at Prefeitura de Arapiraca, and Computer Science student at UFAL. I build RESTful APIs and digital platforms with Laravel, Vue, React, TypeScript, and Docker, turning complex requirements into clean, functional software.',
    heroCtaProjects: 'View Projects',
    heroCtaEmail: 'Copy Email',
    heroCopied: 'Email Copied!',
    statProductionLabel: 'In Production',
    statProductionSub: 'PWDEV · City of Arapiraca',
    statBenchLabel: 'Benchmarked Rows',
    statBenchSub: 'PostgreSQL · Mongo · Cassandra',
    statLakeLabel: 'Municipalities Joined',
    statLakeSub: 'Medallion Data Lake + IBGE',
    statReposLabel: 'Public Repos',
    statReposSub: 'GitHub · @Deivisson-dev',
    skillsPrefix: 'My',
    skillsHighlight: 'Skills',
    skillsSub:
      'Technologies and tools I use daily to architect, build, and ship reliable web applications.',
    filterAll: 'All',
    filterBackend: 'Backend',
    filterFrontend: 'Frontend',
    filterInfra: 'Data & Infra',
    projectsPrefix: 'Featured',
    projectsHighlight: 'Projects',
    projectsSub:
      'Selected projects blending data engineering, database benchmarking at scale, and computer vision.',
    proj1Type: 'Data Engineering · Medallion Architecture',
    proj1Desc:
      'End-to-end medallion data lake (Bronze → Silver → Gold) running in Docker containers: MinIO S3 storage, Hive Metastore, Trino SQL engine, Airflow DAG orchestration, and Superset dashboards integrating federal parliamentary amendments with IBGE data (5,571 municipalities).',
    proj2Type: 'Database Performance · 1.5M rows',
    proj2Desc:
      'Comparative data modeling and performance benchmark across PostgreSQL, MongoDB, and Cassandra on a real public dataset at two scales (15K and 1.54M rows), 8 queries, and 5 models — proving up to 40× latency swings driven by modeling choices.',
    proj3Type: 'Computer Vision · UFAL',
    proj3Desc:
      'End-to-end plant leaf disease detection and quantification pipeline using exclusively classical Digital Image Processing — no deep learning — with explicit color, texture, and morphology features on PlantVillage (38 classes).',
    btnCode: 'Code',
    btnDetails: 'Case study',
    modalArchitecture: 'Architecture & Approach',
    modalHighlights: 'Engineering Highlights',
    modalStack: 'Tech Stack',
    modalClose: 'Close details',
    moreProjects: 'Explore all repositories on GitHub',
    expHighlight: 'Experience',
    expSuffix: '& Education',
    expSub:
      'Professional full-stack engineering, public administration platforms, CS degree, and ongoing open-source builds.',
    expPwdevDate: 'May 2025 — Present',
    expPwdevRole: 'Full-Stack Developer',
    expPwdevOrg: 'PWDEV · Part-time · Remote',
    expPwdevDesc:
      'Full-stack development focused on building Laravel RESTful APIs, integrating modern Vue.js, TypeScript, and Tailwind CSS interfaces, PostgreSQL modeling and maintenance, Dockerized environments, and Git/GitHub workflows following architecture and documentation best practices.',
    exp1Date: 'Present',
    exp1Role: 'Software Developer',
    exp1Org: 'Prefeitura de Arapiraca · Arapiraca, AL',
    exp1Desc:
      'Building and maintaining municipal digital platforms serving public administration using Laravel, Inertia, Vue.js, PostgreSQL, Docker, and CI/CD pipelines.',
    exp2Date: 'In progress',
    exp2Role: 'B.Sc. in Computer Science',
    exp2Org: 'Federal University of Alagoas (UFAL) · Arapiraca Campus',
    exp2Desc:
      'Undergraduate Computer Science student working on Digital Image Processing, Compilers (Flex & Bison), Database Modeling & Performance, and Software Engineering.',
    exp3Date: '2021 — Present',
    exp3Role: 'Web & Open-Source Projects',
    exp3Org: 'GitHub · @Deivisson-dev',
    exp3Desc:
      'Continuously shipping full-stack apps, REST APIs, responsive interfaces, and open-source developer tools across PHP, TypeScript, React, Vue, and Python.',
    contactKicker: "Let's talk",
    contactTitle: 'Have a project or idea in mind?',
    contactDesc:
      'Open to open-source collaborations, impactful engineering challenges, and connecting with fellow builders.',
    contactSend: 'Send Email',
    publicRepos: 'public repos',
    footerNote: 'Built with React, TypeScript, Tailwind & Framer Motion.',
    backTop: 'Back to top ↑',
    toastCopied: 'Email copied to clipboard!',
    toastLight: 'Light theme enabled',
    toastDark: 'Dark theme enabled',
    toastLang: 'Language switched to English',
    cmdPlaceholder: 'Search section, action, or link...',
    cmdEmpty: 'No matching command found.',
    cmdGroupNav: 'Navigation',
    cmdGroupActions: 'Quick Actions',
    cmdGroupSocial: 'External Links',
    cmdToggleTheme: 'Toggle theme (Light / Dark)',
    cmdToggleLang: 'Switch language (PT / EN)',
    cmdCopyEmail: 'Copy professional email',
    cmdHint: '↑↓ navigate · Enter select · Esc close',
    roles: [
      'Full-Stack Developer @ PWDEV',
      'Software Developer @ Arapiraca',
      'CS Student @ UFAL',
      'Open-Source Enthusiast',
    ],
  },
};
