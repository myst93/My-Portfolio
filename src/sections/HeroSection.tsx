import { ArrowDown, ArrowUpRight, Asterisk, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { RESUME_URL } from '../data/skills';

function Wave() {
  return (
    <svg className="wave" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="thread">
          <stop stopColor="#645aff" />
          <stop offset=".25" stopColor="#a99cff" />
          <stop offset=".7" stopColor="#6876ff" />
          <stop offset="1" stopColor="#cb87ff" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#thread)" strokeWidth=".85">
        {Array.from({ length: 64 }, (_, i) => (
          <path key={i} opacity={0.75 - i * 0.009}
            d={`M -5 ${90 + i * 3.8} C 230 ${425 - i * 6}, 385 ${-180 + i * 9}, 700 255 S 1130 ${-80 + i * 9}, 1450 ${155 - i * 1.9}`} />
        ))}
      </g>
    </svg>
  );
}

export default function HeroSection() {
  return (
    <header id="home">
      <nav aria-label="Main">
        <a className="brand" href="#home"><Asterisk />Parth Oberai</a>
        <div>
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="resume" href={RESUME_URL}><FileDown /> Résumé</a>
      </nav>
      <div className="stage">
        <Wave />
        <h1>Parth Oberai</h1>
        <img className="portrait" src="/ppimage.png" alt="Parth Oberai at his laptop" />
        <div className="intro">
          <h2>AI &amp; Full-Stack<br /> Engineer</h2>
          <p>I’m a final-year CS student at VIT Bhopal. I build document search tools, multilingual assistants and collaborative editors.</p>
        </div>
        <div className="connect">
          <div className="socials">
            <a href="https://github.com/myst93" aria-label="GitHub"><Github /></a>
            <a href="https://www.linkedin.com/in/parth-oberai/" aria-label="LinkedIn"><Linkedin /></a>
            <a href="mailto:parth.oberai39@gmail.com" aria-label="Email"><Mail /></a>
          </div>
          <a className="primary" href="#projects">Explore work <ArrowDown /></a>
          <a href="#contact">Get in touch <ArrowUpRight /></a>
        </div>
      </div>
    </header>
  );
}
