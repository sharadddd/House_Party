import { useEffect, useRef, useState } from 'react';
import dressLook1 from '../assets/dress-look-1.webp';
import dressLook2 from '../assets/dress-look-2.webp';
import dressLook3 from '../assets/dress-look-3.webp';
import dressLook4 from '../assets/dress-look-4.webp';
import mirrorsHallDesktop from '../assets/mirrors-hall-desktop.webp';
import mirrorsHallMobile from '../assets/mirrors-hall-mobile.webp';
import { PARTY_DATA } from '../data/party';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { SparkleIcon } from './Icons';
import './DressCodeSection.css';

const LOOK_MEDIA = {
  'old-money-winter': {
    image: dressLook1,
    swatches: ['#D4AF6A', '#F3E7CD', '#241812'],
    aura: 'gold',
  },
  'y2k-sparkle': {
    image: dressLook2,
    swatches: ['#E2EAF6', '#98AAC4', '#181E2E'],
    aura: 'frost',
  },
  'streetwear-luxe': {
    image: dressLook3,
    swatches: ['#0C5943', '#16211E', '#E8E3D8'],
    aura: 'emerald',
  },
  'festive-jewel-tones': {
    image: dressLook4,
    swatches: ['#6B162C', '#064E3B', '#F2C14E'],
    aura: 'wine',
  },
};

export function DressCodeSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [selectedTheme, setSelectedTheme] = useState(
    PARTY_DATA.dressCode.themes[0]?.id ?? 'old-money-winter'
  );
  const [mistCleared, setMistCleared] = useState(() => prefersReducedMotion);
  const [rippleState, setRippleState] = useState({ id: null, x: 50, y: 50, seq: 0 });
  const [activeSlide, setActiveSlide] = useState(0);

  const themes = PARTY_DATA.dressCode.themes;

  useEffect(() => {
    if (prefersReducedMotion) {
      setMistCleared(true);
      return undefined;
    }

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMistCleared(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMistCleared(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const handleMirrorTap = (e, themeId, idx) => {
    setMistCleared(true);
    setSelectedTheme(themeId);
    setActiveSlide(idx);

    if (!prefersReducedMotion) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.width ? ((e.clientX - rect.left) / rect.width) * 100 : 50;
      const y = rect.height ? ((e.clientY - rect.top) / rect.height) * 100 : 45;
      setRippleState((prev) => ({ id: themeId, x, y, seq: prev.seq + 1 }));
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || !themes.length) return;
    const cardWidth = track.scrollWidth / themes.length;
    if (!cardWidth) return;
    const idx = Math.round(track.scrollLeft / cardWidth);
    setActiveSlide(Math.max(0, Math.min(themes.length - 1, idx)));
  };

  const scrollToSlide = (idx) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[idx];
    if (card) {
      card.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
    }
    setActiveSlide(idx);
    setSelectedTheme(themes[idx]?.id ?? selectedTheme);
  };

  return (
    <section
      ref={sectionRef}
      id="dress-code"
      className="club-section mirrors-section"
      aria-labelledby="dress-code-heading"
    >
      {/* Candlelit emerald & obsidian mirrored gallery backdrop */}
      <div className="mirrors-scene" aria-hidden="true">
        <picture className="mirrors-scene__picture">
          <source media="(min-width: 768px)" srcSet={mirrorsHallDesktop} />
          <img
            src={mirrorsHallMobile}
            alt=""
            className="mirrors-scene__img"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="mirrors-scene__vignette" />
        <div className="mirrors-scene__seam mirrors-scene__seam--top" />
        <div className="mirrors-scene__seam mirrors-scene__seam--bottom" />
      </div>

      <div className="club-container mirrors-container">
        <div className="section-header" data-reveal>
          <p className="section-eyebrow">
            <SparkleIcon size={12} />
            <span>Attire &amp; Aesthetic · Tap Any Mirror</span>
          </p>
          <h2 id="dress-code-heading" className="section-title gold-foil-text">
            Hall of Mirrors — {PARTY_DATA.dressCode.title}
          </h2>
          <p className="section-subtitle">{PARTY_DATA.dressCode.subtitle}</p>
          <div className="gold-rule" />
        </div>

        {/* Four Tall Ornate Mirrors (Grid on Desktop, Swipeable Carousel on Mobile) */}
        <div
          ref={trackRef}
          className="mirrors-track"
          onScroll={handleTrackScroll}
          aria-label="Midnight Glam dress code inspirations"
        >
          {themes.map((theme, idx) => {
            const media = LOOK_MEDIA[theme.id] ?? LOOK_MEDIA['old-money-winter'];
            const isSelected = selectedTheme === theme.id;
            const isRippling = rippleState.id === theme.id && rippleState.seq > 0;

            return (
              <button
                key={theme.id}
                type="button"
                className={`ornate-mirror ornate-mirror--${media.aura} ${
                  mistCleared ? 'is-cleared' : 'is-misted'
                } ${isSelected ? 'is-selected' : ''}`}
                onClick={(e) => handleMirrorTap(e, theme.id, idx)}
                aria-pressed={isSelected}
              >
                {/* Ornate Crown Arch Crest */}
                <span className="mirror-crown" aria-hidden="true">
                  <SparkleIcon size={12} />
                </span>

                <div className="mirror-frame">
                  {/* Editorial Fashion Portrait */}
                  <img
                    src={media.image}
                    alt={`${theme.name} fashion inspiration`}
                    className="mirror-portrait"
                    loading="lazy"
                    decoding="async"
                  />

                  {/* Clearing Mist Layer */}
                  <div className="mirror-mist-layer" aria-hidden="true" />

                  {/* Mercury Ripple Wave on Tap */}
                  {isRippling && (
                    <span
                      key={rippleState.seq}
                      className="mirror-ripple"
                      style={{
                        '--rx': `${rippleState.x.toFixed(1)}%`,
                        '--ry': `${rippleState.y.toFixed(1)}%`,
                      }}
                      aria-hidden="true"
                    />
                  )}

                  {/* Glass Bevel Reflection & Caption */}
                  <div className="mirror-glass-sheen" aria-hidden="true" />

                  <div className="mirror-caption">
                    <div className="mirror-caption__top">
                      <h3 className="mirror-caption__title">{theme.name}</h3>
                      <div className="mirror-swatches" aria-hidden="true">
                        {media.swatches.map((hex, sIdx) => (
                          <span
                            key={sIdx}
                            className="mirror-swatch"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <ul className="mirror-tags">
                      {theme.items.map((item) => (
                        <li key={item} className="mirror-tag">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile swipe pagination indicator */}
        <div className="mirrors-mobile-dots" role="tablist" aria-label="Mirror slides">
          {themes.map((theme, idx) => (
            <button
              key={theme.id}
              type="button"
              role="tab"
              aria-selected={activeSlide === idx}
              aria-label={`View ${theme.name}`}
              className={`mirrors-dot ${activeSlide === idx ? 'is-active' : ''}`}
              onClick={() => scrollToSlide(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
