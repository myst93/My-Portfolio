import { Instagram, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';
import ResumeButton from '../components/ResumeButton';

const Leetcode = ({ size = 24, className = '' }: { size?: number | string; className?: string; strokeWidth?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.17 5.79a1.374 1.374 0 0 0-.079 1.851.905.905 0 0 0 1.287.059l5.352-5.353 5.353 5.353a.905.905 0 0 0 1.287-.059 1.374 1.374 0 0 0-.079-1.851L14.444.438A1.374 1.374 0 0 0 13.483 0zm-6.02 6.945a.905.905 0 0 0-.643.266L.438 13.593a1.374 1.374 0 0 0 0 1.943l6.382 6.383a1.374 1.374 0 0 0 1.943 0l6.383-6.383a1.374 1.374 0 0 0 0-1.943L8.764 7.211a.905.905 0 0 0-.643-.266zm0 2.574l4.526 4.526-4.526 4.526-4.526-4.526 4.526-4.526zm10.742.668a.905.905 0 0 0-.643.266L13.2 14.814a.905.905 0 0 0 1.28 1.28l4.363-4.361a.905.905 0 0 0 0-1.28.905.905 0 0 0-.643-.266z" />
  </svg>
);

const SOCIALS = [
  { icon: Leetcode, label: "LeetCode", href: "https://leetcode.com/u/PARTHOBERAI/" },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/parth_oberoi13/' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/myst93' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/parth-oberai/' },
  // { icon: Dribbble, label: 'Dribbble', href: 'https://dribbble.com' },
];

const EMAIL = 'parth.oberai39@gmail.com';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-10"
    >
      <div className="flex flex-col items-center text-center gap-8 sm:gap-10 md:gap-12">
        <FadeIn delay={0} y={30}>
          <span className="text-[#D7E2EA] font-light uppercase tracking-[0.3em] text-xs sm:text-sm opacity-60">
            Get in touch
          </span>
        </FadeIn>

        <FadeIn delay={0.1} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 10vw, 140px)' }}
          >
            Let&apos;s Talk
          </h2>
        </FadeIn>

        <FadeIn delay={0.2} y={20}>
          <p
            className="text-[#D7E2EA] font-light max-w-[480px] leading-relaxed"
            style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.25rem)' }}
          >
            Got a project in mind or just want to say hi? My inbox is always
            open -- i&apos;ll get back to you within a day or two.
          </p>
        </FadeIn>

        {/* Email - large clickable link */}
        <FadeIn delay={0.3} y={20}>
          <a
            href={`mailto:${EMAIL}`}
            className="group flex items-center gap-3 sm:gap-4 text-[#D7E2EA] font-medium tracking-tight transition-opacity duration-200 hover:opacity-70"
            style={{ fontSize: 'clamp(1.25rem, 4vw, 2.75rem)' }}
          >
            {EMAIL}
            <ArrowUpRight
              className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              size={28}
              strokeWidth={1.5}
            />
          </a>
        </FadeIn>

        <FadeIn delay={0.4} y={20}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <ContactButton />
            <ResumeButton variant="outline" text="Resume" />
          </div>
        </FadeIn>

        {/* Socials */}
        <FadeIn delay={0.5} y={20}>
          <div className="flex items-center gap-5 sm:gap-7 mt-2">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-[#D7E2EA] opacity-60 transition-opacity duration-200 hover:opacity-100"
              >
                <Icon size={22} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Footer */}
      <FadeIn delay={0.6} y={10}>
        <div
          className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-20 sm:mt-24 md:mt-28 pt-6 sm:pt-8 text-[#D7E2EA] opacity-40 text-xs sm:text-sm uppercase tracking-wider"
          style={{ borderTop: '1px solid rgba(215, 226, 234, 0.15)' }}
        >
          <span>&copy; {new Date().getFullYear()} Parth. All rights reserved.</span>
          {/* <span>Built with care, one render at a time.</span> */}
        </div>
      </FadeIn>
    </section>
  );
}