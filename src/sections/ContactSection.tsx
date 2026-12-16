import { ArrowUp, ArrowUpRight } from 'lucide-react';

export default function ContactSection() {
  return (
    <footer id="contact">
      <h2>Get in <em>touch</em></h2>
      <p>I’m based in Agra, India, and looking for opportunities in AI and full-stack engineering.</p>
      <a href="mailto:parth.oberai39@gmail.com">parth.oberai39@gmail.com <ArrowUpRight /></a>
      <div className="actions">
        <a href="https://github.com/myst93">GitHub</a>
        <a href="https://www.linkedin.com/in/parth-oberai/">LinkedIn</a>
        <a href="https://leetcode.com/u/PARTHOBERAI/">LeetCode</a>
        <a href="#home" aria-label="Back to top"><ArrowUp /></a>
      </div>
    </footer>
  );
}
