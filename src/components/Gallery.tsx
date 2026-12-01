import { useEffect, useRef, useState } from 'react';
import { Expand, Linkedin, X } from 'lucide-react';
import { gallery } from '../content/gallery';
import { profile } from '../content/site';

export default function Gallery() {
  const [selected, setSelected] = useState<(typeof gallery)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [selected]);

  return (
    <section id="gallery" className="section-pad gallery-section" aria-labelledby="gallery-title">
      <div className="page-shell">
        <div className="section-heading">
          <div>
            <h2 id="gallery-title">From LinkedIn</h2>
            <p>Snapshots from campus and what I’m learning.</p>
          </div>
          <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} aria-hidden="true" /> LinkedIn profile
          </a>
        </div>
        <ul className="gallery-grid">
          {gallery.map((item) => (
            <li key={item.src} className="gallery-card">
              <button type="button" className="gallery-thumbnail" onClick={() => setSelected(item)} aria-label={'Enlarge ' + item.title}>
                <img src={item.src} width={item.width} height={item.height} alt={item.alt} loading="lazy" decoding="async" />
                <span aria-hidden="true"><Expand size={18} /></span>
              </button>
              <div className="gallery-caption">
                <h3>{item.title}</h3>
                <p>{item.caption}</p>
                <a className="text-link" href={item.post} target="_blank" rel="noreferrer" aria-label={'View LinkedIn post: ' + item.title}>
                  View post
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <dialog ref={dialogRef} className="gallery-dialog" aria-labelledby="gallery-dialog-title" onClose={() => setSelected(null)}>
        {selected && (
          <div className="gallery-dialog-content">
            <div className="gallery-dialog-header">
              <h3 id="gallery-dialog-title">{selected.title}</h3>
              <form method="dialog">
                <button className="gallery-close" type="submit" aria-label="Close photo"><X size={22} aria-hidden="true" /></button>
              </form>
            </div>
            <img src={selected.src} width={selected.width} height={selected.height} alt={selected.alt} />
          </div>
        )}
      </dialog>
    </section>
  );
}
