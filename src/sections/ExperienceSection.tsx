import FadeIn from '../components/FadeIn';
import { experience } from '../data/experience';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={30}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Experience
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {experience.map((item, i) => (
          <FadeIn key={`${item.company}-${item.period}`} delay={i * 0.1} y={30}>
            <div
              className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-10 py-8 sm:py-10 md:py-12"
              style={{ borderBottom: '1px solid rgba(215, 226, 234, 0.15)' }}
            >
              <span
                className="text-[#D7E2EA] font-light uppercase tracking-widest opacity-60 flex-shrink-0 sm:w-[160px] md:w-[200px]"
                style={{ fontSize: 'clamp(0.8rem, 1.4vw, 1.1rem)' }}
              >
                {item.period}
              </span>
              <div className="flex flex-col gap-3">
                <h3
                  className="text-[#D7E2EA] font-medium uppercase"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {item.role}
                  <span className="opacity-50"> -- {item.company}</span>
                </h3>
                <p
                  className="text-[#D7E2EA] font-light leading-relaxed max-w-2xl opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
