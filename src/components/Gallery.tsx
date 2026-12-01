import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Linkedin, X } from 'lucide-react';
import { gallery, gencodarePost, type GalleryAlbum } from '../content/gallery';
import { profile } from '../content/site';

export default function Gallery() {
  const [album, setAlbum] = useState<GalleryAlbum | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const photo = album?.photos[photoIndex];

  useEffect(() => {
    if (album) dialogRef.current?.showModal();
  }, [album]);

  const openAlbum = (item: GalleryAlbum) => {
    setPhotoIndex(0);
    setAlbum(item);
  };

  const movePhoto = (direction: number) => {
    if (!album) return;
    const total = album.photos.length;
    setPhotoIndex((index) => (index + direction + total) % total);
  };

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
          {gallery.map((item) => {
            const cover = item.photos[0];
            return (
              <li key={item.post} className="gallery-card">
                <button type="button" className="gallery-thumbnail" onClick={() => openAlbum(item)} aria-label={'View photos from ' + item.title}>
                  <img src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} loading="lazy" decoding="async" />
                  <span aria-hidden="true">
                    {item.photos.length > 1 && `${item.photos.length} photos`}
                    <Expand size={18} />
                  </span>
                </button>
                <div className="gallery-caption">
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                  <a className="text-link" href={item.post} target="_blank" rel="noreferrer" aria-label={'View LinkedIn post: ' + item.title}>
                    View post
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
        <article className="gallery-card gallery-post" aria-labelledby="gencodare-title">
          <h3 id="gencodare-title">GENCODARE ’26</h3>
          <p>Parthiban R’s recap of the 24-hour hackathon, where I served as technical lead.</p>
          <details className="gallery-post-embed">
            <summary>Show LinkedIn post</summary>
            <iframe
              src={gencodarePost.embedUrl}
              title="Parthiban R’s LinkedIn post about GENCODARE ’26"
              width={504}
              height={627}
              loading="lazy"
              allowFullScreen
            />
          </details>
          <a className="text-link" href={gencodarePost.url} target="_blank" rel="noreferrer">Open on LinkedIn</a>
        </article>
      </div>
      <dialog
        ref={dialogRef}
        className="gallery-dialog"
        aria-labelledby="gallery-dialog-title"
        onClose={() => setAlbum(null)}
        onKeyDown={(event) => {
          if (!album || album.photos.length < 2) return;
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}
      >
        {album && photo && (
          <div className="gallery-dialog-content">
            <div className="gallery-dialog-header">
              <h3 id="gallery-dialog-title">{album.title}</h3>
              <form method="dialog">
                <button className="gallery-close" type="submit" aria-label="Close photo"><X size={22} aria-hidden="true" /></button>
              </form>
            </div>
            <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} />
            {album.photos.length > 1 && (
              <div className="gallery-controls">
                <button className="gallery-close" type="button" onClick={() => movePhoto(-1)} aria-label="Previous photo"><ChevronLeft size={22} aria-hidden="true" /></button>
                <p role="status">{photoIndex + 1} of {album.photos.length}</p>
                <button className="gallery-close" type="button" onClick={() => movePhoto(1)} aria-label="Next photo"><ChevronRight size={22} aria-hidden="true" /></button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
