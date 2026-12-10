import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import duelArenaDesktop from '../assets/duel-arena-desktop.webp';
import duelArenaMobile from '../assets/duel-arena-mobile.webp';
import duelDumbledoreDesktop from '../assets/duel-dumbledore-desktop.webp';
import duelDumbledoreMobile from '../assets/duel-dumbledore-mobile.webp';
import duelVoldemortDesktop from '../assets/duel-voldemort-desktop.webp';
import duelVoldemortMobile from '../assets/duel-voldemort-mobile.webp';
import { useHousePreference } from '../context/HouseContext';
import { useIsMobile } from '../hooks/useIsMobile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { SparkleIcon } from './Icons';
import './FrostVsEmberSection.css';

const DuelFxCanvas = lazy(() =>
  import('./duel/DuelFxCanvas').then((m) => ({ default: m.DuelFxCanvas }))
);

function ReplayIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function FrostCrystalIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2v20M4.93 6.5l14.14 11M19.07 6.5L4.93 17.5" />
      <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5" />
    </svg>
  );
}

function EmberFlameIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3c2.5 3.6 6 6.2 6 10.5a6 6 0 1 1-12 0c0-2.6 1.2-5 3-6.8.2 1.8 1.2 2.8 2.4 3.3C11.2 7.2 11.4 5 12 3z" />
    </svg>
  );
}

const PHASE_COPY = {
  eyes: 'In the dark, twin wands ignite...',
  emerge: 'Albus Dumbledore and Lord Voldemort step through the mist...',
  charge: 'Blue arcane lightning and crimson dark fire gather across the hall...',
  clash: 'Spells collide in the centre — shockwave, embers, and crackling lightning!',
};

export function FrostVsEmberSection() {
  const sectionRef = useRef(null);
  const battlefieldRef = useRef(null);
  const wolfRef = useRef(null);
  const dragonRef = useRef(null);
  const wolfArtRef = useRef(null);
  const dragonArtRef = useRef(null);
  const wolfEyeRef = useRef(null);
  const dragonEyeRef = useRef(null);

  const isMobile = useIsMobile(768);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { chosenHouse, setChosenHouse } = useHousePreference();

  const [isInView, setIsInView] = useState(false);
  const [hasStarted, setHasStarted] = useState(() => prefersReducedMotion);
  const [phase, setPhase] = useState(() => (prefersReducedMotion ? 'idle' : 'eyes'));
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      setHasStarted(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleReplay = () => {
    if (prefersReducedMotion) return;
    setPhase('eyes');
    setHasStarted(true);
    setReplayKey((prev) => prev + 1);
  };

  const toggleHouse = (house) => {
    setChosenHouse((prev) => (prev === house ? null : house));
  };

  const statusCaption =
    chosenHouse === 'frost'
      ? 'Dumbledore surges forward — blue arcane lightning overpowers the curse and shifts the night.'
      : chosenHouse === 'ember'
        ? 'Voldemort surges forward — crimson dark fire overpowers the spell and ignites the night.'
        : prefersReducedMotion || phase === 'idle'
          ? 'Both wizards hold the midnight line. Choose Dumbledore or Voldemort below to tip the duel.'
          : PHASE_COPY[phase] || PHASE_COPY.clash;

  return (
    <section
      ref={sectionRef}
      id="frost-vs-ember"
      className={`club-section duel-section ${chosenHouse ? `duel-section--${chosenHouse}` : ''}`}
      aria-labelledby="duel-heading"
    >
      {/* Seamless nocturnal battle backdrop */}
      <div className="duel-scene" aria-hidden="true">
        <picture className="duel-scene__picture">
          <source media="(min-width: 768px)" srcSet={duelArenaDesktop} />
          <img
            src={duelArenaMobile}
            alt=""
            className="duel-scene__img"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="duel-scene__vignette" />
        <div className="duel-scene__seam duel-scene__seam--top" />
        <div className="duel-scene__seam duel-scene__seam--bottom" />
      </div>

      {/* Section Title Header */}
      <div className="club-container duel-header-wrap">
        <div className="section-header" data-reveal>
          <p className="section-eyebrow">
            <SparkleIcon size={12} />
            <span>Winter Solstice Convergence</span>
          </p>
          <h2 id="duel-heading" className="section-title gold-foil-text">
            Frost vs Ember
          </h2>
          <p className="section-subtitle">
            Sapphire arcane lightning meets crimson dark fire at 12°C. Choose a side to shift the night’s glow.
          </p>
          <div className="gold-rule" />
        </div>
      </div>

      {/* Full-width unboxed immersive battleground */}
      <div className="duel-stage-outer">
        <div ref={battlefieldRef} className="duel-battlefield">
          {/* Albus Dumbledore (left on desktop, top-left on mobile) */}
          <div ref={wolfRef} className="duel-creature duel-creature--wolf">
            <picture ref={wolfArtRef} className="duel-creature__art">
              <source media="(min-width: 768px)" srcSet={duelDumbledoreDesktop} />
              <img
                src={duelDumbledoreMobile}
                alt="Albus Dumbledore channeling blue arcane magic and lightning facing right"
                className="duel-creature__img"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <span
              ref={wolfEyeRef}
              className="duel-eye-flare duel-eye-flare--frost"
              aria-hidden="true"
            />
          </div>

          {/* Lord Voldemort (right on desktop, bottom-right on mobile) */}
          <div ref={dragonRef} className="duel-creature duel-creature--dragon">
            <picture ref={dragonArtRef} className="duel-creature__art">
              <source media="(min-width: 768px)" srcSet={duelVoldemortDesktop} />
              <img
                src={duelVoldemortMobile}
                alt="Lord Voldemort unleashing dark red and fiery orange magic facing left"
                className="duel-creature__img"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <span
              ref={dragonEyeRef}
              className="duel-eye-flare duel-eye-flare--ember"
              aria-hidden="true"
            />
          </div>

          {/* Spells, lightning, fire aura, shockwave & sparks */}
          <Suspense fallback={null}>
            <DuelFxCanvas
              battlefieldRef={battlefieldRef}
              wolfRef={wolfRef}
              dragonRef={dragonRef}
              wolfArtRef={wolfArtRef}
              dragonArtRef={dragonArtRef}
              wolfEyeRef={wolfEyeRef}
              dragonEyeRef={dragonEyeRef}
              isMobile={isMobile}
              isVisible={isInView}
              hasStarted={hasStarted}
              replayKey={replayKey}
              chosenHouse={chosenHouse}
              prefersReducedMotion={prefersReducedMotion}
              onPhaseChange={setPhase}
            />
          </Suspense>

          {/* Subtle corner crest badges */}
          <div className="duel-corner-labels" aria-hidden="true">
            <span className="duel-tag duel-tag--frost">Albus Dumbledore</span>
            <span className="duel-tag duel-tag--ember">Lord Voldemort</span>
          </div>
        </div>
      </div>

      {/* Caption, Replay & Elemental Side Selection */}
      <div className="club-container duel-controls-wrap">
        <div className="duel-status-bar" data-reveal>
          <p className="duel-status-bar__caption">{statusCaption}</p>
          <button
            type="button"
            className="btn-poster-ghost duel-replay-btn"
            onClick={handleReplay}
            disabled={prefersReducedMotion}
            title={prefersReducedMotion ? 'Reduced motion is enabled' : 'Replay elemental clash'}
          >
            <ReplayIcon size={15} />
            <span>Replay Clash</span>
          </button>
        </div>

        <div className="allegiance-row" role="group" aria-label="Choose your elemental side" data-reveal>
          <button
            type="button"
            className={`allegiance-card allegiance-card--frost ${
              chosenHouse === 'frost' ? 'is-chosen' : ''
            }`}
            onClick={() => toggleHouse('frost')}
            aria-pressed={chosenHouse === 'frost'}
          >
            <span className="allegiance-card__sigil" aria-hidden="true">
              <FrostCrystalIcon />
            </span>
            <div className="allegiance-card__copy">
              <span className="allegiance-card__kicker">Blue Arcane Aura</span>
              <span className="allegiance-card__title">Choose Dumbledore</span>
              <span className="allegiance-card__sub">Dumbledore surges forward &amp; shifts page glow to sapphire blue</span>
            </div>
          </button>

          <button
            type="button"
            className={`allegiance-card allegiance-card--ember ${
              chosenHouse === 'ember' ? 'is-chosen' : ''
            }`}
            onClick={() => toggleHouse('ember')}
            aria-pressed={chosenHouse === 'ember'}
          >
            <span className="allegiance-card__sigil" aria-hidden="true">
              <EmberFlameIcon />
            </span>
            <div className="allegiance-card__copy">
              <span className="allegiance-card__kicker">Dark Crimson Fire</span>
              <span className="allegiance-card__title">Choose Voldemort</span>
              <span className="allegiance-card__sub">Voldemort surges forward &amp; shifts page glow to fiery crimson</span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
