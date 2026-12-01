import { useEffect, useRef, useState } from 'react';
import { Code2, Menu, X } from 'lucide-react';
import { profile } from '../content/site';

const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Let’s talk' },
];

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="site-header">
      <div className="page-shell nav-bar">
        <a href="#top" className="brand" aria-label={profile.name + ' home'} onClick={() => setIsMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true"><Code2 size={22} /></span>
          <span>Sithick Sahil</span>
        </a>
        <button
          ref={menuButtonRef}
          type="button"
          className="menu-toggle"
          aria-expanded={isMenuOpen}
          aria-controls="page-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>
        <nav id="page-navigation" className={isMenuOpen ? 'page-nav is-open' : 'page-nav'} aria-label="Page">
          {navItems.map((item) => (
            <a key={item.id} href={'#' + item.id} className={item.id === 'contact' ? 'nav-contact' : undefined} onClick={() => setIsMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
