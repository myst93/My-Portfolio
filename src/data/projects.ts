export interface CaseStudy {
  name: string;
  slug: string;
  publicCode?: boolean;
  stack: string[];
  summary: string;
  detail: string;
}

export const aiProjects: CaseStudy[] = [
  {
    name: 'Atlas',
    publicCode: true, slug: 'Atlas-AI-document-assistant',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'RAG', 'LangChain', 'FAISS', 'BM25'],
    summary: 'Ask a question about a document and check the answer against the original passages.',
    detail: 'Search Lab shows how keyword search and vector search rank the same passages. Compare both lists with the fused and reranked results, then send a passage to chat.',
  },
  {
    name: 'Jeevo',
    publicCode: true, slug: 'Jeevo',
    stack: ['Python', 'FastAPI', 'RAG', 'WhatsApp', 'Groq', 'PostgreSQL', 'Redis', 'Docker'],
    summary: 'A WhatsApp assistant for people who want to ask health questions in a familiar app.',
    detail: 'A FastAPI webhook receives each message. The backend retrieves relevant health references and passes them to the language model before sending a reply through WhatsApp.',
  },
];

export interface Project extends CaseStudy {
  number: string;
  category: 'Client' | 'Personal';
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
  link?: string;
}

export const projects: Project[] = [
  {
    number: '01',
    name: 'CodeFusion',
    publicCode: true, slug: 'AI-Code-Collaborator',
    stack: ['React', 'Node.js', 'Socket.io', 'WebSockets', 'WebRTC', 'MongoDB', 'Gemini'],
    summary: 'Edit and run code together in a shared browser workspace.',
    detail: 'Monaco handles editing while Socket.io sends changes to other participants in the room. Gemini streams explanations alongside the code.',
    category: 'Client',
    col1Image1:'P1-3.png',
    col1Image2:'P1-2.png',
    col2Image:'P1-1.png',
    link: 'https://ai-code-collaborator.vercel.app/',
  },
  {
    number: '02',
    name: 'HabiTrek',
    publicCode: true, slug: 'HabiTrek',
    stack: ['React', 'Express', 'Node.js', 'MongoDB'],
    summary: 'Browse accommodation listings and manage a property from one account.',
    detail: 'Express routes handle listing changes. Mongoose validates property data before it reaches MongoDB.',
    category: 'Personal',
    col1Image1:'P2-3.png',   
    col1Image2:'P2-1.png',    
    col2Image:'P2-2.png',
    link: 'https://habi-trek.vercel.app/',
  },
  {
    number: '03',
    name: 'PC Inventory Management System',
    slug: 'pc-inventory',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    summary: 'Track computers and update asset records from a central dashboard.',
    detail: 'The React dashboard uses REST endpoints to create, look up and update inventory records during asset checks.',
    category: 'Client',
    col1Image1:'P4-3.png',   
    col1Image2:'P4-1.png',    
    col2Image:'P4-2.png',
    link: 'https://it-mangement-system-liart.vercel.app/',
  },
  {
    number: '04',
    name: 'ASR Aviation',
    slug: 'asr-aviation',
    stack: ['React', 'Vite', 'JavaScript'],
    summary: 'Explore aircraft options for a charter booking.',
    detail: 'Reusable React components present four aircraft categories with a consistent layout so visitors can compare options.',
    category: 'Client',
    col1Image1:'P3-3.png',   
    col1Image2:'P3-1.png',    
    col2Image:'P3-2.png',
  }
];

export const services = [
  {
    number: '01',
    name: 'Full-Stack Web Development',
    description:
      'Crafting modern, responsive web applications using React.js, Next.js, and TypeScript with sleek UI/UX and seamless cross-platform performance.',
  },
  {
    number: '02',
    name: 'Backend & API Architecture',
    description:
      'Building scalable server-side systems, RESTful APIs, authentication flows, and structured database architectures with Node.js, Express, MongoDB, and SQL.',
  },
  {
    number: '03',
    name: 'Real-Time & AI Integration',
    description:
      'Developing interactive real-time features using WebSockets and seamlessly integrating AI models & intelligent automation into web apps.',
  },
  {
    number: '04',
    name: 'Cloud & DevOps Deployment',
    description:
      'Containerizing applications using Docker, configuring CI/CD pipelines, and hosting scalable solutions on AWS cloud infrastructure.',
  },
  {
    number: '05',
    name: 'System Design & Optimization',
    description:
      'Structuring clean maintainable codebases, optimizing database query performance, and applying strong Data Structures & Algorithms logic.',
  },
];
