import { ArrowUpRight, FileText, MessageCircle, Plus } from 'lucide-react';
import { projects } from '../data/projects';

function ProjectPreview({ name }: { name: string }) {
  if (name === 'Atlas') {
    return (
      <div className="mock">
        <strong><FileText /> Atlas</strong>
        <span>How does hybrid search work?</span>
        <div>It combines keyword matches with semantic similarity.</div>
        <small>Retrieval notes.pdf · p. 12</small>
      </div>
    );
  }
  if (name === 'Jeevo') {
    return (
      <div className="mock chat" lang="hi">
        <strong><MessageCircle /> Jeevo</strong>
        <span>क्या हम हिंदी में बात कर सकते हैं?</span>
        <div>हाँ, बिल्कुल! आप क्या पूछना चाहेंगे?</div>
      </div>
    );
  }
  return <img loading="lazy" src={name === 'CodeFusion' ? '/P1-1.png' : '/P2-1.png'} alt={name + ' homepage'} />;
}

export default function ProjectsSection() {
  return (
    <section id="projects">
      <h2>Selected work</h2>
      <div className="gallery">
        {projects.map(project => (
          <article key={project.name}>
            <div className={'preview ' + project.name} aria-hidden="true">
              <ProjectPreview name={project.name} />
            </div>
            <div className="project-title">
              <h3>{project.name}</h3>
              {project.href && <a href={project.href}>GitHub <ArrowUpRight /></a>}
              {project.demo && <a href={project.demo}>Live <ArrowUpRight /></a>}
            </div>
            <small>{project.type} · {project.stack}</small>
            <p>{project.overview}</p>
            <details>
              <summary>Engineering notes <Plus /></summary>
              <p>{project.detail}</p>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
