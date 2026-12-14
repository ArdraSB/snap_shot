
import { useState } from 'react';
import './Preset.css';
import useScrollReveal from './useScrollReveal.js';

// Add new presets here. Each object creates one reusable product card.
export const presets = [
  {
    id: 'Lush Botanica / Vivid Nature',
    name: 'Lush Botanica / Vivid Nature',
    subtitle: 'Rich contrast and jewel-toned foliage for dramatic nature photography.',
    description:
      'Bring outdoor shots to life with rich color depth and striking contrast. This preset deepens shadows to create dimension, enhances green foliage to a vibrant jewel-toned finish, and makes natural florals pop. It is ideal for nature, garden, and outdoor landscape photography where you want punchy, high-impact tones.',
    price: 'Freebie',
    rawImage: `${import.meta.env.BASE_URL}Preset/Raw-1.jpg`,
    editImage: `${import.meta.env.BASE_URL}Preset/Edit-1.jpg`,
    includes: 'Lightroom mobile preset',
    checkoutUrl: `${import.meta.env.BASE_URL}resource/Vividnature_preset.zip`,
    download: true,
  },
  {
    id: 'Vintage Film / Film Tone',
    name: 'Vintage Film / Film Tone',
    subtitle: 'Soft analog tones for timeless lifestyle photography.',
    description:
      'Elevate your everyday photos with a timeless, nostalgic aesthetic. This preset softens harsh contrast, adds a subtle film grain texture, and gently mutes greens for an authentic, analog look. Designed to enhance skin tones and maintain natural brightness, it gives your images a warm, effortless storytelling vibe—perfect for lifestyle, portrait, and outdoor shots.',
    price: '₹49',
    rawImage: `${import.meta.env.BASE_URL}Preset/Raw-2.jpg`,
    editImage: `${import.meta.env.BASE_URL}Preset/Edit-2.jpg`,
    includes: 'Lightroom mobile preset',
    checkoutUrl: 'https://mintlink.in/m/vintage-film-analog-lightroom-preset-68d97e16',
    download: false,
  },
  {
    id: 'Paddy & Mist / Moody Greens',
    name: 'Paddy & Mist / Moody Greens',
    subtitle: 'Cool Daylight & Deep Shadow Landscape Preset.',
    description:
    'Cools bright skies and deepens shadows for crisp contrast in wetlands, water, and rural daylight—keeping greens and reflections natural without oversaturation.',
    price: '₹49',
    rawImage: `${import.meta.env.BASE_URL}Preset/Raw-3.jpg`,
    editImage: `${import.meta.env.BASE_URL}Preset/Edit-3.jpg`,
    includes: 'Lightroom mobile preset',
    checkoutUrl:'https://mintlink.in/m/paddy-lush-green-field-lightroom-preset-b91fe1b8',
    download: false,
  },
];

function BeforeAfterSlider({ preset }) {
  const [position, setPosition] = useState(50);

  return (
    <div className="preset-comparison">+
    
      <img
        className="preset-comparison-image"
        src={preset.rawImage}
        alt={`${preset.name} photo before editing`}
        loading="lazy"
        decoding="async"
      />
      <img
        className="preset-comparison-image preset-comparison-edited"
        src={preset.editImage}
        alt={`${preset.name} photo after editing`}
        loading="lazy"
        decoding="async"
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
      />

      <span className="preset-comparison-label preset-comparison-before">
        BEFORE
      </span>
      <span className="preset-comparison-label preset-comparison-after">
        AFTER
      </span>
      <span
        className="preset-comparison-divider"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      >
        <span />
      </span>

      <input
        className="preset-comparison-control"
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(event) => setPosition(Number(event.currentTarget.value))}
        aria-label={`Compare before and after for ${preset.name}`}
        aria-valuetext={`${position}% before, ${100 - position}% after`}
      />
    </div>
  );
}

function PresetCard({ preset, index }) {
  const hasCheckoutLink =
    typeof preset.checkoutUrl === 'string' &&
    !preset.checkoutUrl.includes('YOUR-CHECKOUT-LINK');

  return (
    <article
      className="preset-product-card scroll-reveal-item"
      style={{ '--scroll-reveal-delay': `${(index % 2) * 90}ms` }}
    >
      <div className="preset-product-image-wrap">
        <BeforeAfterSlider preset={preset} />

        <span className="preset-product-number">
          {String(index + 1).padStart(2, '0')}
        </span>

        <span className="preset-product-tag">
          {preset.tag}
        </span>
      </div>

      <div className="preset-product-content">
        <div className="preset-product-heading">
          <div>
            <h3>{preset.name}</h3>
            <p className="preset-product-subtitle">
              {preset.subtitle}
            </p>
          </div>

          <strong className="preset-product-price">
            {preset.price}
          </strong>
        </div>

        <p className="preset-product-description">
          {preset.description}
        </p>

        <div className="preset-product-meta">
          <span>{preset.includes}</span>
          <span>Digital download</span>
        </div>

        {hasCheckoutLink ? (
          <a
            className="preset-buy-button"
            href={preset.checkoutUrl}
            download={preset.download ? true : undefined}
            target={preset.download ? undefined : '_blank'}
            rel={preset.download ? undefined : 'noopener noreferrer'}
          >
            {preset.download ? 'Download preset' : 'Get this preset'} <span>↗</span>
          </a>
        ) : (
          <button
            className="preset-buy-button preset-buy-disabled"
            type="button"
            disabled
          >
            Add checkout link <span>↗</span>
          </button>
        )}
      </div>
    </article>
  );
}

export default function PresetPage({ onBack }) {
  const pageRef = useScrollReveal();

  const scrollToSection = (event, sectionId) => {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="snapshot-site preset-store-page" ref={pageRef}>
      <header className="site-header">
        <button
          className="wordmark preset-wordmark"
          onClick={onBack}
          aria-label="Back to Snapshot portfolio"
        >
          <img
            className="wordmark-logo"
            src={`${import.meta.env.BASE_URL}watermark/site-logo.png`}
            alt="Snap-shot"
          />
        </button>

        <nav
          className="main-nav"
          aria-label="Preset page navigation"
        >
          <button onClick={onBack}>Portfolio</button>
          <a href="#preset-products" onClick={(event) => scrollToSection(event, 'preset-products')}>Shop presets</a>
          <a href="#preset-info" onClick={(event) => scrollToSection(event, 'preset-info')}>Details</a>
        </nav>

        <button
          className="outline-button header-cta"
          onClick={onBack}
        >
          Back to site <span>↗</span>
        </button>
      </header>

      <section className="preset-store-hero">
        <div className="preset-store-landscape" aria-hidden="true">
          <img
            src={presets[0].editImage}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="preset-store-copy scroll-reveal-item">
          <div className="eyebrow">
            <span /> THE SNAPSHOT EDIT / PRESET STORE
          </div>

          <h1>
            A little <em>preset magic.</em>
          </h1>

          <p>
            Editing tools inspired by the colours, light and
            little details I love. Find a look you like and
            make it your own.
          </p>

          <a
            className="outline-button"
            href="#preset-products"
            onClick={(event) => scrollToSection(event, 'preset-products')}
          >
            Explore the collection <span>↓</span>
          </a>
        </div>

      </section>

      <section
        className="preset-products-section section-rule"
        id="preset-products"
      >
        <div className="section-topline scroll-reveal-item">
          <span>01 / THE COLLECTION</span>
          <span>{presets.length} EDITING PRESETS</span>
        </div>

        <div className="preset-products-heading scroll-reveal-item">
          <div className="preset-products-title">
            <h2>
              Find your <em>look.</em>
            </h2>
            <p className="preset-comparison-hint">
              <span aria-hidden="true">↔</span>
              Drag the slider to compare the original photo with the preset edit.
            </p>
          </div>
          <p>
            Choose a preset to explore. Your purchase is
            completed securely on the checkout platform.
          </p>
        </div>

        <div className="preset-products-grid">
          {presets.map((preset, index) => (
            <PresetCard
              key={preset.id}
              preset={preset}
              index={index}
            />
          ))}
        </div>
      </section>

      <section
        className="preset-info-section"
        id="preset-info"
      >
        <div className="scroll-reveal-item">
          <div className="section-topline">
            <span>02 / BEFORE YOU BUY</span>
          </div>

          <h2>
            A starting point for <em>your style.</em>
          </h2>
        </div>

        <div className="preset-info-copy scroll-reveal-item">
          <p>
            Presets are editing starting points, not one-click
            guarantees. Results can vary depending on lighting,
            camera and the original photograph.
          </p>

          <ul>
            <li>
              Check the product details and compatibility
              before purchasing.
            </li>
            <li>
              Download the files after checkout and follow
              the included installation guide.
            </li>
            <li>
              Adjust exposure, white balance and other
              settings to suit each photo.
            </li>
          </ul>
        </div>
      </section>

      <footer className="site-footer scroll-reveal-item">
        <span>
          © {new Date().getFullYear()} SNAPSHOT. MADE WITH FEELING.
        </span>

        <button onClick={onBack}>
          BACK TO PORTFOLIO ↑
        </button>
      </footer>
    </main>
  );
}
