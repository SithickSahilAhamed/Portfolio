import portrait from '../../image/sahil1.jpg';
import { profile, resumeHref } from '../content/site';

const Hero = () => {
  return (
    <section id="top" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto grid max-w-page items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:gap-16 lg:pb-24 lg:pt-32">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            {profile.location}
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-xl text-ink sm:text-2xl">{profile.role}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {profile.introduction}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#work"
              className="inline-flex items-center justify-center bg-accent px-5 py-3 text-base font-semibold text-paper hover:bg-[#16345e]"
            >
              View selected work
            </a>
            {resumeHref && (
              <a
                href={resumeHref}
                download
                className="inline-flex items-center justify-center border border-ink px-5 py-3 text-base font-semibold hover:bg-ink hover:text-paper"
              >
                Download résumé
              </a>
            )}
          </div>
        </div>

        <figure className="mx-auto w-full max-w-sm lg:max-w-none">
          <img
            src={portrait}
            alt={profile.portraitAlt}
            width={800}
            height={1000}
            className="aspect-[4/5] w-full object-cover object-top"
          />
        </figure>
      </div>
    </section>
  );
};

export default Hero;
