import { experience } from '../data/experience';

export default function ExperienceSection() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {experience.map(item => (
        <article key={item.company}>
          <div>
            <h3>{item.company}</h3>
            <small>{item.role}</small>
            <small>{item.period}</small>
          </div>
          <div>
            <p>{item.description}</p>
            {item.demo && <a href={item.demo}>Inventory demo ↗</a>}
          </div>
          <img src={item.image} loading="lazy" alt={item.alt} />
        </article>
      ))}
    </section>
  );
}
