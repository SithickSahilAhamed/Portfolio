import { education, resumeHref } from '../content/site';

export default function Education() {
  return (
    <section id="education" className="section-pad" aria-labelledby="education-title">
      <div className="page-shell">
        <div className="section-heading">
          <h2 id="education-title">Education &amp; leadership</h2>
          {resumeHref && <a className="text-link" href={resumeHref} download>Download résumé</a>}
        </div>
        <div className="split-layout education-grid">
          <div className="info-panel">
            <h3>{education.degree}</h3>
            <p className="mt-2">{education.school}</p>
            <p className="education-date">{education.dates}</p>
            <h4 className="mt-5 font-bold">Certifications</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 [color:var(--muted)]">
              {education.certifications.map((certification) => <li key={certification}>{certification}</li>)}
            </ul>
          </div>
          <div className="info-panel">
            <h3>Campus leadership &amp; awards</h3>
            <ul className="info-list">
              {education.leadership.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
