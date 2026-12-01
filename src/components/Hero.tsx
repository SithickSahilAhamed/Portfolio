import { Code2, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { profile, resumeHref } from '../content/site';

const coreStack = ['React', 'Node.js', 'Firebase', 'MongoDB'];

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="page-shell hero-layout">
        <div className="hero-copy">
          <p className="hero-name">{profile.name}</p>
          <h1 id="hero-title">Full-stack<br /><em>web</em> developer</h1>
          <p className="hero-intro">{profile.introduction}</p>
          <ul className="hero-stack" aria-label="Core technologies">
            {coreStack.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work</a>
            {resumeHref && (
              <a className="button button-outline" href={resumeHref} download>
                <Download size={17} aria-hidden="true" /> Download résumé
              </a>
            )}
          </div>
          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} aria-hidden="true" /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden="true" /> LinkedIn</a>
          </div>
        </div>
        <div className="portrait-stage">
          <figure className="portrait-panel">
            <img src={profile.portrait} alt={profile.portraitAlt} width={400} height={400} />
            <figcaption><MapPin size={17} aria-hidden="true" /> {profile.location}</figcaption>
          </figure>
          <div className="portrait-code" aria-hidden="true"><Code2 size={25} /></div>
        </div>
      </div>
    </section>
  );
}
