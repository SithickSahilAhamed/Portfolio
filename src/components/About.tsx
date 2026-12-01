import { about, skills } from '../content/site';

export default function About() {
  return (
    <section id="about" className="section-pad about-section" aria-labelledby="about-title">
      <div className="page-shell split-layout">
        <div>
          <h2 id="about-title" className="section-title">About me</h2>
          <div className="section-copy">
            {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <div className="info-panel">
          <h3>Skills in practice</h3>
          <ul className="info-list">
            {skills.map((skill) => (
              <li key={skill.name}>
                <strong>{skill.name}</strong>
                <p>{skill.evidence}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
