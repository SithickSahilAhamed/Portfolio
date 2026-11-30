import { profile } from '../content/site';

const Footer = () => {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-2 px-5 py-8 text-sm text-muted sm:px-8 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Full-stack developer, {profile.location}</p>
      </div>
    </footer>
  );
};

export default Footer;
