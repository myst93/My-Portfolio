export interface Project {
  number: string;
  name: string;
  category: 'Client' | 'Personal';
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
  link?: string;
}

export const projects: Project[] = [
  {
    number: '01',
    name: 'CodeFusion- AI Code Collabrative',
    category: 'Client',
    col1Image1:'P1-3.png',
    col1Image2:'P1-2.png',
    col2Image:'P1-1.png',
    link: 'https://ai-code-collaborator.vercel.app/',
  },
  {
    number: '02',
    name: 'Habitrek',
    category: 'Personal',
    col1Image1:'P2-3.png',   
    col1Image2:'P2-1.png',    
    col2Image:'P2-2.png',
    link: 'https://habi-trek.vercel.app/',
  },
  {
    number: '03',
    name: 'PC Inventory Management System',
    category: 'Client',
    col1Image1:'P4-3.png',   
    col1Image2:'P4-1.png',    
    col2Image:'P4-2.png',
    link: 'https://it-mangement-system-liart.vercel.app/',
  },
  {
    number: '04',
    name: 'ASR Avaition-2',
    category: 'Client',
    col1Image1:'P3-3.png',   
    col1Image2:'P3-1.png',    
    col2Image:'P3-2.png',
    link: '#',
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
