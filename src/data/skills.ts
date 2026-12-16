export interface Skill {
  name: string;
  level?: string;
  featured?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const RESUME_URL = 'https://drive.google.com/file/d/1ptaQxqCGm_wmYMxXaLrDcnkAcDhdGRxz/view?usp=sharing';

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript (ES6+)', featured: true },
      { name: 'TypeScript', featured: true },
      { name: 'Java', featured: true },
      { name: 'Python', featured: true },
      { name: 'C / C++' },
      { name: 'SQL' },
      { name: 'HTML5 & CSS3' },
    ],
  },
  {
    title: 'Frontend Development',
    skills: [
      { name: 'React.js', featured: true },
      { name: 'Next.js', featured: true },
      { name: 'Tailwind CSS', featured: true },
      { name: 'Framer Motion' },
      { name: 'Redux Toolkit' },
      { name: 'Vite & Webpack' },
    ],
  },
  {
    title: 'Backend & APIs',
    skills: [
      { name: 'FastAPI', featured: true },
      { name: 'Node.js', featured: true },
      { name: 'Express.js', featured: true },
      { name: 'RESTful APIs', featured: true },
      { name: 'GraphQL' },
      { name: 'WebSockets (Real-time)' },
    ],
  },
  {
    title: 'AI & Retrieval',
    skills: [
      { name: 'Retrieval-Augmented Generation (RAG)', featured: true },
      { name: 'LangChain', featured: true },
      { name: 'FAISS & ChromaDB' },
      { name: 'Sentence Transformers' },
      { name: 'BM25 & reranking' },
      { name: 'Gemini & Groq APIs' },
    ],
  },
  {
    title: 'Databases & Cloud',
    skills: [
      { name: 'MongoDB', featured: true },
      { name: 'PostgreSQL / MySQL', featured: true },
      { name: 'Docker', featured: true },
      { name: 'AWS (S3, EC2)', featured: true },
      { name: 'Redis' },
    ],
  },
  {
    title: 'Tools & Practices',
    skills: [
      { name: 'Git & GitHub', featured: true },
      { name: 'Data Structures & Algorithms', featured: true },
      { name: 'Postman & API Testing' },
      { name: 'CI / CD Pipelines' },
      { name: 'Linux / Bash' },
    ],
  },
];
