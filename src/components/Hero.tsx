import { Download, Github, Linkedin, MapPin } from 'lucide-react';
import { profile, resumeHref } from '../content/site';

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="page-shell hero-layout">
        <div className="hero-copy">
          <p className="hero-location"><MapPin size={16} aria-hidden="true" /> {profile.location}</p>
          <h1 id="hero-title">{profile.name}<span aria-hidden="true">.</span></h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">{profile.introduction}</p>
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
        <div className="portrait-panel">
          <img src={profile.portrait} alt={profile.portraitAlt} width={400} height={400} />
          <span className="portrait-corner" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
