import { about, skills } from '../content/site';

const About = () => {
  return (
    <section id="about" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto grid max-w-page gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:py-24">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{about.heading}</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {skills.map((skill) => (
            <li key={skill.name} className="grid gap-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
              <p className="font-semibold">{skill.name}</p>
              <p className="text-muted">{skill.evidence}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
