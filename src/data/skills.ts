import type { SkillItem } from './types';

export const skills: SkillItem[] = [
  // Programming
  { id: 'java', name: 'Java', cluster: 'Backend', categoryGroup: 'Programming' },
  { id: 'python', name: 'Python', cluster: 'AI/ML', categoryGroup: 'Programming' },
  { id: 'cpp', name: 'C++', cluster: 'Systems and tools', categoryGroup: 'Programming' },
  { id: 'c', name: 'C', cluster: 'Hardware and IoT', categoryGroup: 'Programming' },
  { id: 'sql', name: 'SQL', cluster: 'Data', categoryGroup: 'Programming' },
  { id: 'javascript', name: 'JavaScript', cluster: 'Backend', categoryGroup: 'Programming' },
  { id: 'typescript', name: 'TypeScript', cluster: 'Backend', categoryGroup: 'Programming' },

  // Frontend
  { id: 'html', name: 'HTML', cluster: 'Systems and tools', categoryGroup: 'Frontend' },
  { id: 'css', name: 'CSS', cluster: 'Systems and tools', categoryGroup: 'Frontend' },
  { id: 'react', name: 'React', cluster: 'Systems and tools', categoryGroup: 'Frontend' },
  { id: 'electron', name: 'Electron', cluster: 'Systems and tools', categoryGroup: 'Frontend' },
  { id: 'responsive-ui', name: 'Responsive UI', cluster: 'Systems and tools', categoryGroup: 'Frontend' },

  // Backend
  { id: 'spring-boot', name: 'Spring Boot', cluster: 'Backend', categoryGroup: 'Backend' },
  { id: 'spring-data-jpa', name: 'Spring Data JPA', cluster: 'Backend', categoryGroup: 'Backend' },
  { id: 'hibernate', name: 'Hibernate', cluster: 'Backend', categoryGroup: 'Backend' },
  { id: 'rest-apis', name: 'REST APIs', cluster: 'Backend', categoryGroup: 'Backend' },
  { id: 'fastapi', name: 'FastAPI', cluster: 'Backend', categoryGroup: 'Backend' },
  { id: 'jdbc', name: 'JDBC', cluster: 'Backend', categoryGroup: 'Backend' },
  { id: 'spring-modulith', name: 'Spring Modulith', cluster: 'Backend', categoryGroup: 'Backend', inProgressOnly: true },
  { id: 'spring-ai', name: 'Spring AI', cluster: 'AI/ML', categoryGroup: 'Backend', inProgressOnly: true },
  { id: 'kafka', name: 'Kafka', cluster: 'Backend', categoryGroup: 'Backend', inProgressOnly: true },
  { id: 'resilience4j', name: 'Resilience4j', cluster: 'Backend', categoryGroup: 'Backend', inProgressOnly: true },

  // Databases & Data
  { id: 'mysql', name: 'MySQL', cluster: 'Data', categoryGroup: 'Databases' },
  { id: 'sqlite', name: 'SQLite', cluster: 'Data', categoryGroup: 'Databases' },
  { id: 'indexeddb', name: 'IndexedDB', cluster: 'Data', categoryGroup: 'Databases' },
  { id: 'postgresql', name: 'PostgreSQL', cluster: 'Data', categoryGroup: 'Databases', inProgressOnly: true },
  { id: 'pandas', name: 'Pandas', cluster: 'Data', categoryGroup: 'Data' },

  // Tools
  { id: 'git', name: 'Git', cluster: 'Systems and tools', categoryGroup: 'Tools' },
  { id: 'github', name: 'GitHub', cluster: 'Systems and tools', categoryGroup: 'Tools' },
  { id: 'linux', name: 'Linux', cluster: 'Systems and tools', categoryGroup: 'Tools' },
  { id: 'docker', name: 'Docker', cluster: 'Systems and tools', categoryGroup: 'Tools' },
  { id: 'docker-compose', name: 'Docker Compose', cluster: 'Systems and tools', categoryGroup: 'Tools' },
  { id: 'github-actions', name: 'GitHub Actions', cluster: 'Systems and tools', categoryGroup: 'Tools' },
  { id: 'maven', name: 'Maven', cluster: 'Systems and tools', categoryGroup: 'Tools' },
  { id: 'postman', name: 'Postman', cluster: 'Systems and tools', categoryGroup: 'Tools' },

  // AI / ML
  { id: 'nlp', name: 'NLP', cluster: 'AI/ML', categoryGroup: 'AI/ML' },
  { id: 'bertopic', name: 'BERTopic', cluster: 'AI/ML', categoryGroup: 'AI/ML' },
  { id: 'vader', name: 'VADER', cluster: 'AI/ML', categoryGroup: 'AI/ML' },
  { id: 'transformers', name: 'Transformers', cluster: 'AI/ML', categoryGroup: 'AI/ML' },
  { id: 'spacy', name: 'spaCy', cluster: 'AI/ML', categoryGroup: 'AI/ML' },
  { id: 'scikit-learn', name: 'scikit-learn', cluster: 'AI/ML', categoryGroup: 'AI/ML' },
  { id: 'random-forest', name: 'Random Forest', cluster: 'AI/ML', categoryGroup: 'AI/ML' },
  { id: 'treeshap', name: 'TreeSHAP', cluster: 'AI/ML', categoryGroup: 'AI/ML' },
  { id: 'streamlit', name: 'Streamlit', cluster: 'AI/ML', categoryGroup: 'AI/ML' },
  { id: 'plotly', name: 'Plotly', cluster: 'AI/ML', categoryGroup: 'AI/ML' },
  { id: 'gemini-api', name: 'Gemini multimodal API', cluster: 'AI/ML', categoryGroup: 'AI/ML' },
  { id: 'machine-learning', name: 'Machine Learning', cluster: 'AI/ML', categoryGroup: 'AI/ML' },

  // Hardware
  { id: 'servo-control', name: 'Servo motor control', cluster: 'Hardware and IoT', categoryGroup: 'Hardware' },
  { id: '3d-printing', name: '3D printing', cluster: 'Hardware and IoT', categoryGroup: 'Hardware' },
  { id: 'embedded-programming', name: 'Embedded programming', cluster: 'Hardware and IoT', categoryGroup: 'Hardware' },
  { id: 'electronics-prototyping', name: 'Electronics prototyping', cluster: 'Hardware and IoT', categoryGroup: 'Hardware' },
  { id: 'edge-computing', name: 'Edge Computing', cluster: 'Hardware and IoT', categoryGroup: 'Hardware' },
  { id: 'iot-systems', name: 'IoT Systems', cluster: 'Hardware and IoT', categoryGroup: 'Hardware' },
];

// Explicit mapping for the interactive Stack Map (keeps project -> skill relationships exact)
export const stackMapSkills: SkillItem[] = skills.filter((s) =>
  [
    'react',
    'typescript',
    'electron',
    'fastapi',
    'sqlite',
    'indexeddb',
    'github-actions',
    'python',
    'bertopic',
    'transformers',
    'spacy',
    'vader',
    'scikit-learn',
    'pandas',
    'random-forest',
    'treeshap',
    'streamlit',
    'plotly',
    'java',
    'spring-boot',
    'spring-data-jpa',
    'hibernate',
    'mysql',
    'docker',
    'docker-compose',
    'maven',
    'html',
    'css',
    'javascript',
    'gemini-api',
    'postgresql',
    'spring-ai',
    'kafka',
    'spring-modulith',
    'resilience4j',
    'servo-control',
    '3d-printing',
    'embedded-programming',
    'electronics-prototyping',
    'nlp',
    'machine-learning',
    'edge-computing',
    'iot-systems',
  ].includes(s.id),
);

export const coreFoundations = [
  'Data structures and algorithms',
  'Object-oriented programming',
  'Database management systems (DBMS)',
  'Operating systems',
  'Computer networks',
  'Relational database design, SQL joins, and transactions',
];
