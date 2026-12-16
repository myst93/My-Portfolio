const skills = [
  ['Search & retrieval', 'LangChain, LangGraph, Sentence Transformers, BM25, FAISS, ChromaDB'],
  ['Models & evaluation', 'PyTorch, Hugging Face Transformers, LoRA, RAGAS, LangSmith'],
  ['Application development', 'Python, Java, TypeScript, JavaScript, React, FastAPI, Node.js, Express, Socket.IO'],
  ['Data & deployment', 'SQL, PostgreSQL, Redis, MongoDB, Docker Compose, AWS EC2'],
];

export default function SkillsSection() {
  return (
    <section id="skills">
      <h2>Skills &amp; <em>education</em></h2>
      <div className="skills">
        {skills.map(([title, tools]) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{tools}</p>
          </div>
        ))}
        <div>
          <h3>VIT Bhopal</h3>
          <p>B.Tech. in Computer Science and Engineering (AI &amp; ML)</p>
          <small>2023 – Present · CGPA 8.56/10</small>
        </div>
        <div>
          <h3>Beyond coursework</h3>
          <p>I’ve solved 300+ algorithm problems and ranked among the top 300 coders across four VIT campuses.</p>
          <a href="https://tinyurl.com/5xh96b2v">AWS Cloud Practitioner ↗</a>
        </div>
      </div>
    </section>
  );
}
