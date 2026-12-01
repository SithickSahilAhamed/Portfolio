import { CalendarDays, CheckCircle2, CreditCard, Github } from 'lucide-react';
import { profile, projects, type Project } from '../content/site';

const bookingIcons = [CalendarDays, CreditCard, CheckCircle2];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" aria-labelledby={project.id}>
      {project.image && (
        <div className="project-media">
          <img src={project.image.src} alt={project.image.alt} loading="lazy" decoding="async" />
        </div>
      )}
      {project.aside && (
        <div className="project-media booking-media">
          <div className="booking-preview">
            <p>{project.aside.title}</p>
            <ol>
              {project.aside.lines.map((line, index) => {
                const Icon = bookingIcons[index];
                return <li key={line}>{Icon && <Icon size={17} aria-hidden="true" />}{line}</li>;
              })}
            </ol>
          </div>
        </div>
      )}
      <div className="project-content">
        <p className="project-status">{project.status}</p>
        <h3 id={project.id}>{project.title}</h3>
        <p className="project-description">{project.summary}</p>
        <ul className="tech-list" aria-label="Technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-links">
          {project.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="section-pad" aria-labelledby="work-title">
      <div className="page-shell">
        <div className="section-heading">
          <div>
            <h2 id="work-title">Selected work</h2>
            <p>From a client website to a court-booking flow with online payments.</p>
          </div>
          <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
            <Github size={18} aria-hidden="true" /> Explore my GitHub
          </a>
        </div>
        <div className="project-grid featured-grid">
          {projects.filter((project) => project.featured).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <h3 className="subsection-heading">More projects</h3>
        <div className="project-grid more-grid">
          {projects.filter((project) => !project.featured).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
