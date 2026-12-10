import { useEffect, useRef, useState } from 'react';
import heroNocturneDesktop from '../assets/hero-nocturne-desktop.webp';
import heroNocturneMobile from '../assets/hero-nocturne-mobile.webp';
import { PARTY_DATA } from '../data/party';
import { useIsMobile } from '../hooks/useIsMobile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { HeroAtmosphereCanvas } from './HeroAtmosphereCanvas';
import { ArrowDownIcon, ArrowUpRightIcon, CalendarIcon, InstagramIcon, MapPinIcon } from './Icons';
import './HeroSection.css';

function OrnateHairlineCrest({ value }) {
  return (
    <div className="poster-crest" aria-hidden="true">
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none">
        <polygon
          points="32,3 54,14 61,32 54,50 32,61 10,50 3,32 10,14"
          stroke="url(#posterCrestGold)"
          strokeWidth="1.15"
        />
        <polygon
          points="32,8 50,17 56,32 50,47 32,56 14,47 8,32 14,17"
          stroke="url(#posterCrestGold)"
          strokeOpacity="0.4"
          strokeWidth="0.75"
        />
        <defs>
          <linearGradient id="posterCrestGold" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF2C6" />
            <stop offset="50%" stopColor="#F2C14E" />
            <stop offset="100%" stopColor="#8F6218" />
          </linearGradient>
        </defs>
      </svg>
      <span className="poster-crest__value">{value}</span>
    </div>
  );
}

export function HeroSection() {
  const heroRef = useRef(null);
  const bgParallaxRef = useRef(null);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });

  const isMobile = useIsMobile(768);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  // Track visibility so atmospheric canvas pauses off-screen
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const onVisibilityChange = () => setIsTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  // Smooth parallax tracking (pointer + subtle scroll depth)
  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    let rafId = null;

    const onPointerMove = (e) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerTargetRef.current.x = (e.clientX / w - 0.5) * 2;
      pointerTargetRef.current.y = (e.clientY / h - 0.5) * 2;
    };

    const onTouchMove = (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerTargetRef.current.x = (touch.clientX / w - 0.5) * 1.5;
      pointerTargetRef.current.y = (touch.clientY / h - 0.5) * 1.5;
    };

    const onPointerLeave = () => {
      pointerTargetRef.current.x = 0;
      pointerTargetRef.current.y = 0;
    };

    const animateParallax = () => {
      const cur = pointerCurrentRef.current;
      const tgt = pointerTargetRef.current;
      cur.x += (tgt.x - cur.x) * 0.06;
      cur.y += (tgt.y - cur.y) * 0.06;

      if (bgParallaxRef.current) {
        const scrollRatio = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight || 800)));
        const moveX = (-cur.x * 14).toFixed(2);
        const moveY = (-cur.y * 9 + scrollRatio * 28).toFixed(2);
        bgParallaxRef.current.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(1.06)`;
      }

      if (isHeroVisible && isTabVisible) {
        rafId = window.requestAnimationFrame(animateParallax);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    if (isHeroVisible && isTabVisible) {
      rafId = window.requestAnimationFrame(animateParallax);
    }

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, isHeroVisible, isTabVisible]);

  const handleScrollTo = (targetId) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const isAtmosphereActive = isHeroVisible && isTabVisible && !prefersReducedMotion;

  return (
    <section
      ref={heroRef}
      id="hero"
      className="poster-hero poster-hero--nocturne"
      aria-label={`${PARTY_DATA.clubName} Hero Poster`}
    >
      {/* Layer 0: Parallax Bespoke Artwork (<picture> serves lightweight mobile WebP) */}
      <div className="poster-hero__art-stage" aria-hidden="true">
        <div ref={bgParallaxRef} className="poster-hero__art-parallax">
          <picture className="poster-hero__picture">
            <source media="(max-width: 767px)" srcSet={heroNocturneMobile} type="image/webp" />
            <img
              src={heroNocturneDesktop}
              alt="Candlelit winter manor hall with emerald hearth, floating candles, deep wine drapery, and a golden Christmas tree"
              className="poster-hero__img"
              decoding="async"
              fetchPriority="high"
            />
          </picture>
        </div>
      </div>

      {/* Layer 1: Dramatic Chiaroscuro Glow + Palette Scrims */}
      <div className="poster-hero__glow" aria-hidden="true" />
      <div className="poster-hero__scrim" aria-hidden="true" />

      {/* Layer 2: Floating Wax Candles, Depth Snow & Embers */}
      <HeroAtmosphereCanvas
        isMobile={isMobile}
        active={isAtmosphereActive}
        reducedMotion={prefersReducedMotion}
        pointerOffsetRef={pointerCurrentRef}
        variant="nocturne"
      />

      {/* Layer 3: Fine Cinema Film Grain */}
      <div className="poster-hero__grain" aria-hidden="true" />

      {/* Layer 4: Ornate Double-Hairline Poster Border & Corner Filigree */}
      <div className="poster-hero__frame" aria-hidden="true">
        <span className="poster-hero__corner poster-hero__corner--tl" />
        <span className="poster-hero__corner poster-hero__corner--tr" />
        <span className="poster-hero__corner poster-hero__corner--bl" />
        <span className="poster-hero__corner poster-hero__corner--br" />
      </div>

      {/* Bottom Atmospheric Seam Blend into Invitation */}
      <div className="poster-hero__bottom-mist" aria-hidden="true" />

      {/* Layer 5: Locked Nocturne Asymmetric Editorial Layout */}
      <div className="poster-nocturne-layout">
        <header className="nocturne-masthead">
          <span className="nocturne-masthead__item">{PARTY_DATA.seasonLabel}</span>
          <span className="nocturne-masthead__rule" aria-hidden="true" />
        </header>

        <div className="nocturne-editorial-rail">
          <div className="nocturne-rail-badge">
            <OrnateHairlineCrest value={PARTY_DATA.temperatureBadge} />
            <span className="nocturne-rail-badge__text">{PARTY_DATA.invitation.eyebrow}</span>
          </div>

          <h1 className="nocturne-title">
            <span className="nocturne-title__kicker">WINTER EDITION</span>
            <span className="nocturne-title__display gold-foil-text">{PARTY_DATA.clubName}</span>
          </h1>

          <p className="nocturne-tagline">“{PARTY_DATA.tagline}”</p>

          <div className="nocturne-colophon">
            <div className="nocturne-colophon__block">
              <span className="nocturne-colophon__label">Hosted By</span>
              <strong className="nocturne-colophon__value">{PARTY_DATA.hosts}</strong>
            </div>
            <span className="nocturne-colophon__divider" aria-hidden="true" />
            <div className="nocturne-colophon__block">
              <span className="nocturne-colophon__label">Date</span>
              <strong className="nocturne-colophon__value nocturne-colophon__loc">
                <CalendarIcon size={13} />
                <span>{PARTY_DATA.dateDisplay}</span>
              </strong>
            </div>
            <span className="nocturne-colophon__divider" aria-hidden="true" />
            <div className="nocturne-colophon__block">
              <span className="nocturne-colophon__label">Location</span>
              <strong className="nocturne-colophon__value nocturne-colophon__loc">
                <MapPinIcon size={13} />
                <span>{PARTY_DATA.location.area}</span>
              </strong>
            </div>
          </div>

          <div className="nocturne-actions">
            <a
              href={PARTY_DATA.rsvp.instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-poster-primary"
            >
              <InstagramIcon size={16} />
              <span>{PARTY_DATA.rsvp.ctaLabel}</span>
              <ArrowUpRightIcon size={15} />
            </a>

            <button
              type="button"
              className="btn-poster-ghost"
              onClick={() => handleScrollTo('invitation')}
            >
              <span>Open Invitation</span>
              <ArrowDownIcon size={15} />
            </button>
          </div>

          <p className="nocturne-footnote">{PARTY_DATA.location.privacyNote}</p>
        </div>
      </div>
    </section>
  );
}
