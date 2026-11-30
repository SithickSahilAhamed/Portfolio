import { projects, type Project } from '../content/site';

const ProjectEntry = ({ project }: { project: Project }) => {
  const media = project.image ? (
    <figure>
      <img
        src={project.image.src}
        alt={project.image.alt}
        className="w-full border border-line bg-white object-cover object-top"
      />
    </figure>
  ) : project.aside ? (
    <aside className="border border-line bg-white p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
        {project.aside.title}
      </p>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-base leading-relaxed">
        {project.aside.lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ol>
    </aside>
  ) : null;

  return (
    <article
      className={`border-t border-line ${
        project.featured ? 'py-14 lg:py-20' : 'py-10 lg:py-12'
      }`}
    >
      <div className={project.featured || !media ? '' : 'grid gap-8 lg:grid-cols-2 lg:gap-12'}>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
            {project.status}
          </p>
          <h3 className={`mt-3 font-semibold tracking-tight ${project.featured ? 'text-3xl' : 'text-2xl'}`}>
            {project.title}
          </h3>
          <p className="mt-2 text-base text-muted">{project.role}</p>

          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed">
            <p>
              <span className="font-semibold">Who it was for. </span>
              {project.audience}
            </p>
            {project.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <span className="font-semibold">Delivered. </span>
              {project.delivered}
            </p>
          </div>

          <p className="mt-5 text-sm text-muted">{project.technologies.join(' · ')}</p>

          {project.links.length > 0 && (
            <ul className="mt-5 flex flex-col gap-2">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {media && <div className={project.featured ? 'mt-8' : ''}>{media}</div>}
      </div>
    </article>
  );
};

const Work = () => {
  const featured = projects.filter((project) => project.featured);
  const compact = projects.filter((project) => !project.featured);

  return (
    <section id="work" className="scroll-mt-20">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <div className="pt-16 lg:pt-24">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Selected work</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Two projects get the room they need. The three after them are shorter, and each one says who it was for, what I built, and what exists today.
          </p>
        </div>

        {featured.map((project) => (
          <ProjectEntry key={project.id} project={project} />
        ))}

        <div className="pb-4">
          {compact.map((project) => (
            <ProjectEntry key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
