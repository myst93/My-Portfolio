export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
}

export const experience: ExperienceItem[] = [
  {
    period: 'Aug 2025 -- Oct 2025',
    role: 'Full Stack Developer Intern',
    company: 'ASR Aviation',
    description:
      'Worked as a Full Stack Developer at ASR Aviation, where I contributed to the development of a full-stack charter booking platform. My role involved working on both the front-end and back-end of the application, utilizing technologies such as React.js, Node.js, Express.js, MongoDB, and SQL databases.',
  },
  {
    period: 'Apr 2025 -- Jun 2025',
    role: 'Software Developer Trainee',
    company: 'DRDO',
    description:
      'Worked as a Software Developer Trainee at DRDO, where I contributed to the development of various software applications. My role involved working on both the front-end and back-end of the application, utilizing technologies such as Java, JavaScript, TypeScript, React.js, Node.js, Express.js, MongoDB, and SQL databases.',
  },
];
