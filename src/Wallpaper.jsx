import { useEffect, useState } from 'react';
import './Wallpaper.css';
import useScrollReveal from './useScrollReveal.js';

export const wallpaperFiles = [
  {
    name: 'Dusk — Golden Sunset & Water Reflection Wallpaper (High-Res)',
    files: ['photo-16.jpg'],
    alt: ['Golden sunset reflected across rippled water'],
    mood: 'COASTAL / CALM',
    price: 'Freebie',
    downloadable: true,
    freeDownload: true,
    productUrl: '',
  },
  {
    name: 'Ember — Minimal Dark Candle Mobile Wallpaper (High-Res)',
    files: ['photo-15.jpg'],
    alt: ['Candle flame glowing against a dark background'],
    mood: 'NATURE / SOFT',
    price: '₹29',
    downloadable: false,
    productUrl: 'https://mintlink.in/m/ember-minimal-dark-candle-mobile-wallpaper-high-res-4152e092',
  },
  {
    name: 'Dew Duo — 2-in-1 Monochrome & Emerald Raindrop Leaf Wallpapers (High-Res)',
    files: ['photo-13.jpg', 'photo-14.jpg'],
    alt: [
      'Raindrops on a monochrome leaf',
      'Raindrops on a vivid green leaf',
    ],
    mood: 'BOTANICAL / FRESH',
    price: '₹49',
    downloadable: false,
    productUrl: 'https://mintlink.in/m/dew-duo-2-in-1-monochrome-emerald-leaf-wallpapers-78fd8732',
  },
  {
    name: 'Drift — Peaceful Backwater Boat Mobile Wallpaper (High-Res)',
    files: ['photo-17.jpg'],
    alt: ['Boat travelling through a calm mangrove channel'],
    mood: 'COASTAL / CALM',
    price: '₹10',
    downloadable: false,
    productUrl: 'https://mintlink.in/m/drift-peaceful-backwater-boat-mobile-wallpaper-high-res-272f4226',
  },
  {
    name: 'Bloom — Aesthetic Water Lilies Mobile Wallpaper (High-Res)',
    files: ['photo-03.jpg'],
    alt: ['White water lilies surrounded by green leaves'],
    mood: 'COASTAL / CALM',
    price: '₹19',
    downloadable: false,
    productUrl: 'https://mintlink.in/m/bloom-aesthetic-water-lilies-mobile-wallpaper-7b164654',
  },
  {
    name: 'Afterglow',
    files: ['IMG_20260902_211706.jpg'],
    alt: ['A warm, atmospheric mobile wallpaper'],
    mood: 'GOLDEN / WARM',
    price: 'not available rn',
    downloadable: false,
    productUrl: '',
  }
];

export const wallpapers = wallpaperFiles.map((wallpaper, index) => ({
  ...wallpaper,
  id: `wallpaper-${index + 1}`,
  category: 'Wallpaper',
  images: wallpaper.files.map((file, imageIndex) => ({
    file,
    alt: wallpaper.alt[imageIndex],
    src: `${import.meta.env.BASE_URL}Wallpaper/${encodeURIComponent(file)}`,
  })),
}));

export function WallpaperPreview({ wallpaper, index, onSelect }) {
  const isPack = wallpaper.images.length > 1;

  return (
    <article
      className={`wallpaper-phone-item scroll-reveal-item${isPack ? ' wallpaper-phone-item-pack' : ''}`}
      style={{ '--scroll-reveal-delay': `${(index % 4) * 70}ms` }}
    >
      <button
        className="wallpaper-phone-open"
        type="button"
        onClick={() => onSelect(wallpaper)}
        aria-label={`View ${wallpaper.name}${isPack ? `, ${wallpaper.images.length} wallpapers` : ''}`}
      >
        <div className={`wallpaper-preview-screens${isPack ? ' wallpaper-preview-screens-pack' : ''}`}>
          {wallpaper.images.map((image, imageIndex) => (
            <div className={`wallpaper-phone wallpaper-phone-${index + 1}`} key={image.file}>
              <div className="wallpaper-phone-screen">
                <img src={image.src} alt="" loading="lazy" />
                <span className="wallpaper-phone-time">9:41</span>
                <span className="wallpaper-phone-date">MONDAY, JUNE 16</span>
                <span className="wallpaper-phone-dock" aria-hidden="true">
                  <i /><i /><i /><i />
                </span>
              </div>
              <span className="wallpaper-phone-camera" aria-hidden="true" />
              {isPack && <span className="wallpaper-pack-number">{imageIndex + 1}</span>}
            </div>
          ))}
          {isPack && (
            <span className="wallpaper-pack-label">
              {wallpaper.images.length} WALLPAPERS
            </span>
          )}
        </div>
      </button>
      <div className="wallpaper-phone-caption">
        <div className="wallpaper-phone-product-heading">
          <div>
            <span>{String(index + 1).padStart(2, '0')} / {wallpaper.mood}</span>
            <strong>{wallpaper.name}</strong>
            <span className="wallpaper-download-meta">
              {wallpaper.downloadable ? 'DIGITAL DOWNLOAD' : 'NOT DOWNLOADABLE'}
              {isPack ? ` · ${wallpaper.images.length} WALLPAPERS` : ''}
            </span>
          </div>
          <strong>{wallpaper.price}</strong>
        </div>
        {wallpaper.freeDownload && wallpaper.downloadable ? (
          <a
            className="wallpaper-order-button"
            href={wallpaper.images[0].src}
            download={wallpaper.images[0].file}
          >
            Download <span>↓</span>
          </a>
        ) : wallpaper.productUrl ? (
          <a
            className="wallpaper-order-button"
            href={wallpaper.productUrl}
            target="_blank"
            rel="noreferrer"
          >
            {isPack ? 'Get wallpaper pack' : 'Get wallpaper'} <span>↗</span>
          </a>
        ) : (
          <button className="wallpaper-order-button wallpaper-order-button-empty" type="button" disabled>
            Add product link
          </button>
        )}
      </div>
    </article>
  );
}

function WallpaperFullscreen({ wallpaper, onClose }) {
  const isPack = wallpaper.images.length > 1;

  return (
    <div
      className={`wallpaper-fullscreen${isPack ? ' wallpaper-fullscreen-pack' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`Full wallpaper preview: ${wallpaper.name}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        className="wallpaper-fullscreen-close"
        type="button"
        onClick={onClose}
        aria-label="Close full wallpaper preview"
      >
        ×
      </button>
      {wallpaper.images.map((image, index) => (
        <figure key={image.file}>
          <img src={image.src} alt={image.alt} />
          <figcaption>
            {isPack ? `${wallpaper.name} · ${index + 1}` : wallpaper.name}
            <span>{wallpaper.price} · MOBILE WALLPAPER</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function WallpaperPage({ onBack }) {
  const [screenSize, setScreenSize] = useState('standard');
  const [selectedWallpaper, setSelectedWallpaper] = useState(null);
  const pageRef = useScrollReveal();

  const scrollToSection = (event, sectionId) => {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    if (!selectedWallpaper) return undefined;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedWallpaper(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedWallpaper]);

  return (
    <main className="snapshot-site wallpaper-store-page" ref={pageRef}>
      <header className="site-header">
        <button className="wordmark wallpaper-wordmark" onClick={onBack} aria-label="Back to Snap-shot home">
          <img
            className="wordmark-logo"
            src={`${import.meta.env.BASE_URL}watermark/site-logo.png`}
            alt="Snap-shot"
          />
        </button>
        <nav className="main-nav" aria-label="Wallpaper store navigation">
          <button onClick={onBack}>Portfolio</button>
          <a href="#wallpaper-collection" onClick={(event) => scrollToSection(event, 'wallpaper-collection')}>Shop wallpapers</a>
          <a href="#wallpaper-preview" onClick={(event) => scrollToSection(event, 'wallpaper-preview')}>On your screen</a>
        </nav>
        <button className="outline-button header-cta" onClick={onBack}>
          Back to site <span>↗</span>
        </button>
      </header>

      <section className="wallpaper-store-hero">
        <div className="wallpaper-store-copy scroll-reveal-item">
          <div className="eyebrow"><span /> THE SNAPSHOT EDIT / WALLPAPER STUDIO</div>
          <h1>A little art<br />for your <em>everyday.</em></h1>
          <p>Thoughtfully captured moments, made into high-resolution wallpapers for the screen you carry everywhere.</p>
          <a className="outline-button" href="#wallpaper-collection" onClick={(event) => scrollToSection(event, 'wallpaper-collection')}>
            Explore the collection <span>↓</span>
          </a>
        </div>
      </section>

      <section className="wallpaper-preview-section section-rule" id="wallpaper-collection">
        <div className="section-topline scroll-reveal-item">
          <span>01 / THE COLLECTION</span>
          <span>
            {wallpapers.length} PRODUCTS · {wallpapers.reduce((count, wallpaper) => count + wallpaper.images.length, 0)} WALLPAPERS
          </span>
        </div>
        <div className="wallpaper-preview-heading scroll-reveal-item">
          <div>
            <div className="section-topline" id="wallpaper-preview"><span>02 / MADE FOR YOUR SCREEN</span></div>
            <h2>Find your <em>favourite.</em></h2>
          </div>
          <div className="wallpaper-preview-tools">
            <p>Swipe to explore. Select a size, then tap a screen to see the full photo.</p>
            <div className="wallpaper-size-picker" role="group" aria-label="Phone preview size">
              {[
                { id: 'compact', label: 'S' },
                { id: 'standard', label: 'M' },
                { id: 'large', label: 'L' },
              ].map((size) => (
                <button
                  key={size.id}
                  type="button"
                  className={screenSize === size.id ? 'active' : ''}
                  aria-pressed={screenSize === size.id}
                  aria-label={`${size.id} phone preview`}
                  onClick={() => setScreenSize(size.id)}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={`wallpaper-phone-scroller wallpaper-screen-size-${screenSize}`} aria-label="Horizontally scrolling mobile wallpaper previews">
          {wallpapers.map((wallpaper, index) => (
            <WallpaperPreview
              key={wallpaper.id}
              wallpaper={wallpaper}
              index={index}
              onSelect={setSelectedWallpaper}
            />
          ))}
        </div>
        <div className="wallpaper-scroll-hint scroll-reveal-item"><span>←</span> SCROLL TO EXPLORE <span>→</span></div>
      </section>

      {selectedWallpaper && (
        <WallpaperFullscreen
          wallpaper={selectedWallpaper}
          onClose={() => setSelectedWallpaper(null)}
        />
      )}

      <footer className="site-footer scroll-reveal-item">
        <span>© {new Date().getFullYear()} SNAPSHOT. MADE WITH FEELING.</span>
        <button onClick={onBack}>BACK TO PORTFOLIO ↑</button>
      </footer>
    </main>
  );
}