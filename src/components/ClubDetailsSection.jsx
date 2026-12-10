import { useEffect, useRef, useState } from 'react';
import detailsWindowDesktop from '../assets/details-window-desktop.webp';
import detailsWindowMobile from '../assets/details-window-mobile.webp';
import { PARTY_DATA } from '../data/party';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { SparkleIcon } from './Icons';
import { GoldenKeyRelic, HourglassRelic, LanternMapRelic } from './RelicArtefacts';
import './ClubDetailsSection.css';

export function ClubDetailsSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [revealedCount, setRevealedCount] = useState(() => (prefersReducedMotion ? 3 : 0));
  const [pulseId, setPulseId] = useState(null);

  const relics = [
    {
      id: 'date-time',
      RelicIcon: HourglassRelic,
      relicTitle: 'The Hourglass',
      label: 'Date & Time',
      value: PARTY_DATA.dateDisplay,
      subvalue: PARTY_DATA.timeDisplay,
      glowTone: 'amber',
    },
    {
      id: 'location',
      RelicIcon: LanternMapRelic,
      relicTitle: 'The Lantern Map',
      label: 'Location',
      value: PARTY_DATA.location.area,
      subvalue: PARTY_DATA.location.privacyNote,
      glowTone: 'emerald',
    },
    {
      id: 'entry',
      RelicIcon: GoldenKeyRelic,
      relicTitle: 'The Golden Key',
      label: 'Pass & Entry',
      value: PARTY_DATA.entry.status,
      subvalue: PARTY_DATA.entry.note,
      glowTone: 'gold',
    },
  ];

  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealedCount(3);
      return undefined;
    }

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealedCount(3);
      return undefined;
    }

    const timers = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        [1, 2, 3].forEach((count, index) => {
          const id = window.setTimeout(() => setRevealedCount(count), 140 + index * 220);
          timers.push(id);
        });
      },
      { threshold: 0.22 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReducedMotion]);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 11;
    const ry = (px - 0.5) * 13;

    card.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
    card.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
    card.style.setProperty('--glow-x', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--glow-y', `${(py * 100).toFixed(1)}%`);
  };

  const resetTilt = (e) => {
    const card = e.currentTarget;
    card.style.setProperty('--tilt-rx', '0deg');
    card.style.setProperty('--tilt-ry', '0deg');
  };

  const handleTapMelt = (id) => {
    setRevealedCount(3);
    setPulseId(id);
    window.setTimeout(() => {
      setPulseId((prev) => (prev === id ? null : prev));
    }, 650);
  };

  return (
    <section
      ref={sectionRef}
      id="details"
      className="club-section relics-section"
      aria-labelledby="details-heading"
    >
      {/* Frosted winter window scenic backdrop */}
      <div className="relics-scene" aria-hidden="true">
        <picture className="relics-scene__picture">
          <source media="(min-width: 768px)" srcSet={detailsWindowDesktop} />
          <img
            src={detailsWindowMobile}
            alt=""
            className="relics-scene__img"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="relics-scene__frost-vignette" />
        <div className="relics-scene__seam relics-scene__seam--top" />
        <div className="relics-scene__seam relics-scene__seam--bottom" />
      </div>

      <div className="club-container relics-container">
        <div className="section-header" data-reveal>
          <p className="section-eyebrow">
            <SparkleIcon size={12} />
            <span>Frosted Window · Member Dossier</span>
          </p>
          <h2 id="details-heading" className="section-title gold-foil-text">
            The Three Relics
          </h2>
          <p className="section-subtitle">
            Warm frost fades from the glass to unveil the night’s essential coordinates.
          </p>
          <div className="gold-rule" />
        </div>

        <div className="relics-grid">
          {relics.map((item, idx) => {
            const Icon = item.RelicIcon;
            const isMelted = revealedCount > idx;
            const isPulsing = pulseId === item.id;

            return (
              <article
                key={item.id}
                className={`relic-plaque relic-plaque--${item.glowTone} ${
                  isMelted ? 'is-melted' : 'is-frosted'
                } ${isPulsing ? 'is-pulsing' : ''}`}
                onPointerMove={handlePointerMove}
                onPointerLeave={resetTilt}
                onPointerUp={resetTilt}
                onClick={() => handleTapMelt(item.id)}
                data-reveal
              >
                <div className="relic-plaque__inner">
                  {/* Ornate corner brackets */}
                  <span className="relic-corner relic-corner--tl" aria-hidden="true" />
                  <span className="relic-corner relic-corner--tr" aria-hidden="true" />
                  <span className="relic-corner relic-corner--bl" aria-hidden="true" />
                  <span className="relic-corner relic-corner--br" aria-hidden="true" />

                  {/* Crystalline frost overlay that melts away */}
                  <div className="relic-frost-layer" aria-hidden="true">
                    <span className="relic-frost-crystals" />
                    <span className="relic-melt-glow" />
                  </div>

                  {/* Interactive cursor/touch specular sheen */}
                  <div className="relic-specular" aria-hidden="true" />

                  <div className="relic-plaque__head">
                    <span className="relic-emblem">
                      <Icon size={46} />
                    </span>
                    <span className="relic-caption">{item.relicTitle}</span>
                  </div>

                  <h3 className="relic-plaque__label">{item.label}</h3>
                  <p className="relic-plaque__value">{item.value}</p>
                  <p className="relic-plaque__sub">{item.subvalue}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
