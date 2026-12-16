import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { aiProjects, projects, type Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
}

function ProjectCard({ project, index, total }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={cardRef}
      id={project.slug}
      className="min-h-[560px] lg:sticky lg:h-[85vh]"
      style={{ top: `${index * 16}px` }}
    >
      <motion.div
        style={{ scale }}
        className="h-full min-h-[560px] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-6 origin-top"
      >
        {/* Top row */}
        <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
          <span
            className="font-black text-[#D7E2EA] leading-none"
            style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
          >
            {project.number}
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-[#D7E2EA] uppercase tracking-widest text-xs sm:text-sm opacity-60">
              {project.category}
            </span>
            <h3 className="text-[#D7E2EA] font-medium uppercase text-xl sm:text-2xl md:text-3xl">
              {project.name}
            </h3>
          </div>
          <div className="ml-auto">
            {project.link ? <LiveProjectButton href={project.link} /> : (
              <a className="text-white underline" href="#contact">Ask about this project ↓</a>
            )}
          </div>
        </div>

        {/* Bottom row - image grid */}
        <div className="flex gap-3 flex-1 min-h-0">
          <div className="flex flex-col gap-3" style={{ width: '40%' }}>
            <img
              src={project.col1Image1}
              alt={`${project.name} preview 1`}
              className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
              loading="lazy"
            />
            <img
              src={project.col1Image2}
              alt={`${project.name} preview 2`}
              className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] flex-1"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
              loading="lazy"
            />
          </div>
          <div style={{ width: '60%' }}>
            <img
              src={project.col2Image}
              alt={`${project.name} main preview`}
              className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const work = [...aiProjects, ...projects];

export default function ProjectsSection() {
  const [query, setQuery] = useState('');
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = work.filter(item => {
    const text = [item.name, ...item.stack, item.summary, item.detail].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });
  const galleries = projects.filter(item => matches.includes(item));

  return (
    <section
      id="projects"
      className="relative bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={30}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 10vw, 150px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      <div className="max-w-6xl mx-auto mb-16 text-[#D7E2EA]">
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <input
            type="search"
            aria-label="Search projects by name or technology"
            placeholder="Search projects or skills"
            value={query}
            onChange={event => setQuery(event.target.value)}
            className="min-w-0 w-full sm:w-auto flex-auto rounded-full border border-white/40 bg-transparent px-5 py-3 placeholder:text-slate-400"
          />
          {['All', 'RAG', 'React', 'FastAPI', 'MongoDB'].map(label => {
            const value = label === 'All' ? '' : label;
            return (
              <button key={label} type="button" aria-pressed={query === value}
                onClick={() => setQuery(value)}
                className="rounded-full border border-white/30 px-4 py-2 hover:border-white aria-pressed:bg-[#D7E2EA] aria-pressed:text-black">
                {label}
              </button>
            );
          })}
        </div>
        <p role="status" className="mb-5 text-sm text-slate-300">
          {matches.length ? `${matches.length} of ${work.length} projects` : 'No matches. Choose All to reset your search.'}
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {matches.map(item => (
            <article key={item.slug} className="flex flex-col rounded-3xl border border-white/20 bg-white/5 p-6 gap-4">
              <h3 className="text-2xl font-medium">{item.name}</h3>
              <p>{item.summary}</p>
              <ul className="flex flex-wrap gap-2 text-sm text-slate-300">
                {item.stack.map(skill => (
                  <li key={skill} className="bg-white/10 rounded-lg px-2 py-1">{skill}</li>
                ))}
              </ul>
              <details>
                <summary className="cursor-pointer">How it works</summary>
                <p className="mt-2 text-slate-300">{item.detail}</p>
              </details>
              <div className="mt-auto pt-4 border-t border-white/15 flex gap-6">
                {item.publicCode && <a aria-label={item.name + ' on GitHub'} className="hover:underline"
                  href={`https://github.com/myst93/${item.slug}`} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
                {'number' in item && (
                  <a href={`#${item.slug}`} className="hover:underline">View gallery ↓</a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-7">
        {galleries.map((project, i) => (
          <ProjectCard key={project.number} project={project} index={i} total={galleries.length} />
        ))}
      </div>
    </section>
  );
}
