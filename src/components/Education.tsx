import { education } from '../content/site';

const Education = () => {
  return (
    <section id="education" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-page px-5 py-16 sm:px-8 lg:py-24">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Education and leadership</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">{education.degree}</h3>
            <p className="mt-2 text-lg">{education.school}</p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-accent">
              {education.dates}
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{education.summary}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{education.certifications}</p>
          </div>
          <ul className="space-y-6">
            {education.leadership.map((item) => (
              <li key={item.title} className="border-t border-line pt-4">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Education;
