import { useState } from 'react';
import FadeIn from '../components/FadeIn';
import ResumeButton from '../components/ResumeButton';
import { SKILLS_DATA } from '../data/skills';
import { Code2, Terminal, Cpu, Database, Wrench, Sparkles, CheckCircle2 } from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  Languages: Code2,
  'Frontend Development': Terminal,
  'Backend & APIs': Cpu,
  'Databases & Cloud': Database,
  'Tools & Practices': Wrench,
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...SKILLS_DATA.map((cat) => cat.title)];

  const filteredData =
    activeCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((cat) => cat.title === activeCategory);

  return (
    <section
      id="skills"
      className="relative bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 overflow-hidden"
    >
      {/* Decorative ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-12 sm:mb-16">
          <FadeIn delay={0} y={30}>
            <span className="text-[#D7E2EA] font-light uppercase tracking-[0.3em] text-xs sm:text-sm opacity-60">
              Technical Competencies
            </span>
          </FadeIn>

          <FadeIn delay={0.1} y={30}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
            >
              Skills
            </h2>
          </FadeIn>

          <FadeIn delay={0.2} y={20}>
            <p
              className="text-[#D7E2EA] font-light max-w-xl leading-relaxed opacity-70 mt-2"
              style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.2rem)' }}
            >
              Technologies and tools I use to craft performant, full-stack digital experiences and robust systems.
            </p>
          </FadeIn>
        </div>

        {/* Filter Pills */}
        <FadeIn delay={0.25} y={20}>
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-12 sm:mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium uppercase tracking-wider transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-[#D7E2EA] text-[#0C0C0C] font-semibold shadow-lg scale-105'
                    : 'bg-[#181818] text-[#D7E2EA]/70 hover:text-[#D7E2EA] hover:bg-[#222222] border border-[#D7E2EA]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredData.map((category, index) => {
            const IconComponent = CATEGORY_ICONS[category.title] || Sparkles;
            return (
              <FadeIn
                key={category.title}
                delay={index * 0.1}
                y={30}
                className="h-full"
              >
                <div
                  className="h-full p-6 sm:p-8 rounded-2xl bg-[#121212]/90 border border-[#D7E2EA]/10 hover:border-[#D7E2EA]/30 transition-all duration-300 group flex flex-col justify-between"
                  style={{
                    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)',
                  }}
                >
                  <div>
                    {/* Category Title Header */}
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#D7E2EA]/10">
                      <div className="p-2.5 rounded-xl bg-purple-950/40 border border-purple-500/20 text-[#D7E2EA] group-hover:text-purple-400 transition-colors">
                        <IconComponent size={22} />
                      </div>
                      <h3 className="text-lg sm:text-xl font-medium uppercase tracking-wider text-[#D7E2EA]">
                        {category.title}
                      </h3>
                    </div>

                    {/* Skill Badges */}
                    <div className="flex flex-wrap gap-2.5">
                      {category.skills.map((skill) => (
                        <span
                          key={skill.name}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-light tracking-wide transition-all duration-200 ${
                            skill.featured
                              ? 'bg-[#1E1B2E] text-purple-200 border border-purple-500/30 font-medium'
                              : 'bg-[#1A1A1A] text-[#D7E2EA]/80 border border-[#D7E2EA]/10'
                          }`}
                        >
                          {skill.featured && (
                            <CheckCircle2 size={13} className="text-purple-400" />
                          )}
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Resume Banner */}
        <FadeIn delay={0.4} y={30} className="mt-16 sm:mt-20">
          <div
            className="p-8 sm:p-10 rounded-2xl text-center flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden"
            style={{
              background:
                'linear-gradient(135deg, rgba(24, 1, 31, 0.9) 0%, rgba(18, 18, 18, 0.95) 100%)',
              border: '1px solid rgba(182, 0, 168, 0.3)',
            }}
          >
            <div className="text-left max-w-xl">
              <h4 className="text-xl sm:text-2xl font-bold uppercase tracking-wider text-white mb-2">
                Need a detailed overview?
              </h4>
              <p className="text-sm sm:text-base text-[#D7E2EA]/70 font-light leading-relaxed">
                Download my complete resume for detailed experience, academic achievements, and technical projects.
              </p>
            </div>
            <div className="flex-shrink-0">
              <ResumeButton variant="primary" text="Download Full Resume" />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
