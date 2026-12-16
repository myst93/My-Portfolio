import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { RESUME_URL } from '../data/skills';

export default function HeroSection() {
  return (
    <header id="home">
      <nav aria-label="Main">
        <a className="mark" href="#home" aria-label="Parth Oberai">PO<span>.</span></a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact <ArrowUpRight /></a>
      </nav>
      <div className="hero">
        <div className="intro">
          <div className="label">AI &amp; Full-Stack Engineer</div>
          <h1>Parth <em>Oberai</em></h1>
          <p>I’m a final-year computer science student at VIT Bhopal. I build tools that help people trace an AI answer back to a page, ask questions on WhatsApp, and write code together.</p>
          <div className="actions">
            <a className="primary" href="#projects">View projects <ArrowDown /></a>
            <a href={RESUME_URL}>Résumé <ArrowUpRight /></a>
            <a href="https://github.com/myst93" aria-label="GitHub"><Github /></a>
            <a href="https://www.linkedin.com/in/parth-oberai/" aria-label="LinkedIn"><Linkedin /></a>
          </div>
        </div>
        <div className="portrait">
          <img src="/ppimage.png" alt="Parth Oberai" />
        </div>
      </div>
    </header>
  );
}
