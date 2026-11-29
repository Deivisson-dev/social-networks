import type {
  ExperienceItem,
  ProjectItem,
  SectionId,
  SkillItem,
  SocialLink,
} from '../types/portfolio';

export const EMAIL = 'deivisson.profissional@gmail.com';
export const GITHUB_USERNAME = 'Deivisson-dev';

export const NAV_SECTIONS: {
  id: SectionId;
  key: 'navHome' | 'navSkills' | 'navProjects' | 'navExp' | 'navContact';
}[] = [
  { id: 'inicio', key: 'navHome' },
  { id: 'habilidades', key: 'navSkills' },
  { id: 'projetos', key: 'navProjects' },
  { id: 'experiencias', key: 'navExp' },
  { id: 'contato', key: 'navContact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/deivisson-rocha741/',
    title: 'LinkedIn',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Deivisson-dev',
    title: 'GitHub',
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/deivisson.dev/',
    title: 'Instagram',
    external: true,
  },
  {
    id: 'email',
    label: 'E-mail',
    href: `mailto:${EMAIL}`,
    title: EMAIL,
    external: false,
  },
];

export const SKILLS: SkillItem[] = [
  // Backend
  { id: 'php', name: 'PHP', sub: { pt: 'Backend', en: 'Backend' }, category: 'backend' },
  {
    id: 'laravel',
    name: 'Laravel',
    sub: { pt: 'Backend · Inertia', en: 'Backend · Inertia' },
    category: 'backend',
  },
  {
    id: 'python',
    name: 'Python',
    sub: { pt: 'Backend · Dados & PDI', en: 'Backend · Data & CV' },
    category: 'backend',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    sub: { pt: 'Runtime · APIs', en: 'Runtime · APIs' },
    category: 'backend',
  },
  // Frontend
  { id: 'vue', name: 'Vue.js', sub: { pt: 'Frontend', en: 'Frontend' }, category: 'frontend' },
  { id: 'react', name: 'React', sub: { pt: 'Frontend', en: 'Frontend' }, category: 'frontend' },
  {
    id: 'typescript',
    name: 'TypeScript',
    sub: { pt: 'Type-safe JS', en: 'Type-safe JS' },
    category: 'frontend',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    sub: { pt: 'ES6+', en: 'ES6+' },
    category: 'frontend',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    sub: { pt: 'UI & Design', en: 'UI & Design' },
    category: 'frontend',
  },
  {
    id: 'htmlcss',
    name: 'HTML5 & CSS3',
    sub: { pt: 'Semântica & A11y', en: 'Semantics & A11y' },
    category: 'frontend',
  },
  // Infra & Data
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    sub: { pt: 'SQL · Performance', en: 'SQL · Performance' },
    category: 'infra',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    sub: { pt: 'Relacional', en: 'Relational' },
    category: 'infra',
  },
  {
    id: 'docker',
    name: 'Docker',
    sub: { pt: 'Containers', en: 'Containers' },
    category: 'infra',
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    sub: { pt: 'Versionamento', en: 'Version Control' },
    category: 'infra',
  },
  {
    id: 'actions',
    name: 'GitHub Actions',
    sub: { pt: 'CI/CD', en: 'CI/CD' },
    category: 'infra',
  },
  {
    id: 'linux',
    name: 'Linux',
    sub: { pt: 'CLI · Servidores', en: 'CLI · Servers' },
    category: 'infra',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'datalake',
    title: 'EMENDAS-DATA-LAKE',
    typeKey: 'proj1Type',
    descKey: 'proj1Desc',
    tags: ['Python', 'MinIO', 'Airflow', 'Trino', 'Hive', 'Superset', 'Docker'],
    repoUrl: 'https://github.com/Deivisson-dev/emendas-data-lake',
    caseStudy: {
      pt: {
        summary:
          'Infraestrutura completa de Data Lake local reproduzindo padrões de produção para cruzamento de emendas parlamentares federais com indicadores municipais do IBGE.',
        architecture:
          'Orquestração via Apache Airflow ingerindo arquivos CSV e a API do IBGE para buckets S3 (MinIO) em Parquet Snappy, catalogados no Hive Metastore e consultados via Trino SQL para alimentar painéis analíticos no Apache Superset.',
        highlights: [
          'Padronização e limpeza na camada Prata atingindo 100% de match com os 5.571 municípios brasileiros.',
          'Modelagem dimensional Star Schema na camada Ouro otimizada para consultas agregadas no Trino.',
          'Stack 100% containerizada com 6 serviços integrados via Docker Compose prontos para execução local.',
        ],
        metrics: [
          { label: 'Municípios integrados', value: '5.571' },
          { label: 'Taxa de match IBGE', value: '100%' },
          { label: 'Camadas Medalhão', value: '3' },
          { label: 'Containers Docker', value: '6' },
        ],
      },
      en: {
        summary:
          'End-to-end local Data Lake infrastructure mirroring production patterns to join federal parliamentary amendments with IBGE municipal indicators.',
        architecture:
          'Apache Airflow orchestrates CSV and IBGE API ingestion into MinIO S3 buckets stored as Snappy Parquet, cataloged in Hive Metastore and queried through Trino SQL powering Apache Superset dashboards.',
        highlights: [
          'Silver layer normalization achieving 100% join coverage across all 5,571 Brazilian municipalities.',
          'Gold layer Star Schema dimensional modeling tuned for fast analytical queries in Trino.',
          'Fully containerized 6-service Docker Compose stack reproducible with a single command.',
        ],
        metrics: [
          { label: 'Municipalities joined', value: '5,571' },
          { label: 'IBGE match rate', value: '100%' },
          { label: 'Medallion layers', value: '3' },
          { label: 'Docker containers', value: '6' },
        ],
      },
    },
  },
  {
    id: 'tresbancos',
    title: 'EMENDAS-TRES-BANCOS',
    typeKey: 'proj2Type',
    descKey: 'proj2Desc',
    tags: ['PostgreSQL', 'MongoDB', 'Cassandra', 'Python', 'Benchmark'],
    repoUrl: 'https://github.com/Deivisson-dev/emendas-tres-bancos',
    caseStudy: {
      pt: {
        summary:
          'Benchmark empírico comparando bancos relacional, orientado a documentos e colunar distribuído sob cargas reais de leitura analítica e escrita em massa.',
        architecture:
          'Pipeline automatizado em Python gerando 5 modelagens distintas (3FN, documentos embutidos, referenciados com $lookup e tabelas orientadas a consulta no Cassandra) avaliadas em 8 queries sobre 15 mil e 1,54 milhão de registros.',
        highlights: [
          'Comprovação prática de variações de latência de até 40× provocadas exclusivamente pela escolha de modelagem.',
          'PostgreSQL em 3FN liderou agregações complexas (144 ms em 1,54M linhas) graças a índices e hash joins.',
          'Cassandra alcançou ~58k writes/s na ingestão em lote, enquanto MongoDB embutido reduziu drasticamente o custo de $lookup.',
        ],
        metrics: [
          { label: 'Escala máxima', value: '1,54M' },
          { label: 'Impacto da modelagem', value: '40×' },
          { label: 'Throughput de escrita', value: '58k/s' },
          { label: 'Modelagens avaliadas', value: '5' },
        ],
      },
      en: {
        summary:
          'Empirical benchmark comparing relational, document-oriented, and wide-column databases under real analytical read and bulk write workloads.',
        architecture:
          'Automated Python benchmark harness evaluating 5 distinct data models (3NF, embedded docs, referenced $lookup, and query-driven Cassandra tables) across 8 queries at 15K and 1.54M row scales.',
        highlights: [
          'Demonstrated up to 40× latency swings driven purely by data modeling decisions.',
          'Normalized PostgreSQL (3NF) led complex aggregations (144 ms at 1.54M rows) via indexes and hash joins.',
          'Cassandra reached ~58k writes/s in bulk ingestion while embedded MongoDB eliminated costly $lookup bottlenecks.',
        ],
        metrics: [
          { label: 'Max dataset scale', value: '1.54M' },
          { label: 'Modeling swing', value: '40×' },
          { label: 'Write throughput', value: '58k/s' },
          { label: 'Data models tested', value: '5' },
        ],
      },
    },
  },
  {
    id: 'pdi',
    title: 'PLANT-DISEASE-PDI',
    typeKey: 'proj3Type',
    descKey: 'proj3Desc',
    tags: ['Python', 'OpenCV', 'scikit-image', 'scikit-learn', 'SVM / RF'],
    repoUrl: 'https://github.com/Deivisson-dev/plant-disease-pdi',
    caseStudy: {
      pt: {
        summary:
          'Sistema explicável de visão computacional clássica para segmentar lesões foliares, quantificar severidade e classificar patologias sem uso de redes neurais profundas.',
        architecture:
          'Pré-processamento e segmentação no espaço HSV com limiarização de Otsu e operações morfológicas, seguido por extração explícita de descritores de cor, textura (GLCM, LBP) e forma alimentando classificadores SVM e Random Forest.',
        highlights: [
          'Pipeline 100% interpretável: cada feature visual corresponde a um atributo físico mensurável da folha.',
          'Quantificação percentual da área lesionada útil para estimativa de severidade agrícola.',
          'Avaliação estruturada sobre o benchmark PlantVillage cobrindo 38 classes distintas.',
        ],
        metrics: [
          { label: 'Classes PlantVillage', value: '38' },
          { label: 'Deep Learning', value: '0%' },
          { label: 'Descritores', value: 'Cor · GLCM · LBP' },
          { label: 'Classificadores', value: 'SVM / RF' },
        ],
      },
      en: {
        summary:
          'Explainable classical computer vision system to segment leaf lesions, quantify disease severity, and classify plant pathologies without deep learning.',
        architecture:
          'HSV color-space segmentation combined with Otsu thresholding and morphological filtering, followed by explicit color, texture (GLCM, LBP), and shape feature extraction feeding SVM and Random Forest classifiers.',
        highlights: [
          'Fully interpretable pipeline where every feature maps directly to measurable visual attributes.',
          'Automated lesion-to-leaf area ratio computation for severity quantification.',
          'Evaluated across the 38-class PlantVillage dataset with reproducible classical preprocessing.',
        ],
        metrics: [
          { label: 'PlantVillage classes', value: '38' },
          { label: 'Deep Learning', value: '0%' },
          { label: 'Feature families', value: 'Color · GLCM · LBP' },
          { label: 'Classifiers', value: 'SVM / RF' },
        ],
      },
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'pwdev',
    side: 'left',
    dateKey: 'expPwdevDate',
    roleKey: 'expPwdevRole',
    orgKey: 'expPwdevOrg',
    descKey: 'expPwdevDesc',
    tags: {
      pt: ['Laravel', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
      en: ['Laravel', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    },
  },
  {
    id: 'arapiraca',
    side: 'right',
    dateKey: 'exp1Date',
    roleKey: 'exp1Role',
    orgKey: 'exp1Org',
    descKey: 'exp1Desc',
    tags: {
      pt: ['Laravel', 'Vue.js', 'Inertia', 'Docker', 'CI/CD'],
      en: ['Laravel', 'Vue.js', 'Inertia', 'Docker', 'CI/CD'],
    },
  },
  {
    id: 'ufal',
    side: 'left',
    dateKey: 'exp2Date',
    roleKey: 'exp2Role',
    orgKey: 'exp2Org',
    descKey: 'exp2Desc',
    tags: {
      pt: ['Algoritmos', 'Banco de Dados', 'PDI', 'Compiladores'],
      en: ['Algorithms', 'Databases', 'Image Processing', 'Compilers'],
    },
  },
  {
    id: 'opensource',
    side: 'right',
    dateKey: 'exp3Date',
    roleKey: 'exp3Role',
    orgKey: 'exp3Org',
    descKey: 'exp3Desc',
    tags: {
      pt: ['Open Source', 'React', 'TypeScript', 'Python'],
      en: ['Open Source', 'React', 'TypeScript', 'Python'],
    },
  },
];
