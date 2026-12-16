import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ContactButton from '../components/ContactButton';
import ResumeButton from '../components/ResumeButton';

const NAV_LINKS = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

const PORTRAIT_URL = '/ppimage.png';

export default function HeroSection() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
    e.preventDefault();
    const id = link.toLowerCase();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex flex-col overflow-hidden">
      {/* Navbar */}
      <FadeIn delay={0} y={-20} as="nav" className="relative z-30">
        <div className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
          <div className="flex gap-4 md:gap-8 lg:gap-12">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={(e) => handleNavClick(e, link)}
                className="text-xs sm:text-sm md:text-lg lg:text-[1.3rem] font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 cursor-pointer"
              >
                {link}
              </a>
            ))}
          </div>
          <div className="hidden sm:block">
            <ResumeButton variant="ghost" text="Resume" />
          </div>
        </div>
      </FadeIn>

      {/* Hero Heading */}
      <div className="mt-6 sm:mt-4 md:mt-2 flex justify-center w-full px-4">
        <FadeIn delay={0.15} y={40} as="div" className="w-full text-center">
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap text-center text-[9vw] sm:text-[10vw] md:text-[11vw] lg:text-[12vw]">
            Hi, i&apos;m Parth
          </h1>
        </FadeIn>
      </div>

      {/* Hero Portrait - Centered & Enlarged */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 z-10 w-[300px] sm:w-[400px] md:w-[500px] lg:w-[600px] xl:w-[640px] pointer-events-none flex justify-center">
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
          className="w-full pointer-events-auto"
        >
          <FadeIn delay={0.6} y={30}>
            <img
              src={PORTRAIT_URL}
              alt="Parth, 3D creator portrait"
              className="w-full h-auto select-none pointer-events-none block mx-auto"
              draggable={false}
            />
          </FadeIn>
        </Magnet>
      </div>

      {/* Bottom bar */}
      <div className="relative z-20 mt-auto flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            A developer driven by turning ideas into impactful digital experiences through code, creativity, and technology.
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20} className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
          <ResumeButton variant="outline" text="Resume" className="hidden md:inline-flex" />
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
