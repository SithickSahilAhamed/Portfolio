import { profile, resumeHref } from '../content/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-content">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div>
          {resumeHref && <a href={resumeHref} download>Résumé</a>}
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
