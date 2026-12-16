import { ArrowUpRight, Plus } from 'lucide-react';
import { projects } from '../data/projects';

export default function ProjectsSection() {
  return (
    <section id="projects">
      <h2>Selected <em>projects</em></h2>
      {projects.map(project => (
        <article key={project.name}>
          <div>
            <h3>{project.name}</h3>
            <small>{project.type}</small>
          </div>
          <div>
            <p>{project.overview}</p>
            <small>{project.stack}</small>
            <details>
              <summary>How I built it <Plus /></summary>
              <p>{project.detail}</p>
            </details>
          </div>
          <div className="links">
            {project.href && <a href={project.href}>GitHub <ArrowUpRight /></a>}
            {project.demo && <a href={project.demo}>Live demo <ArrowUpRight /></a>}
          </div>
        </article>
      ))}
    </section>
  );
}
