import { useEffect, useRef, useState } from 'react';
import invitationTableDesktop from '../assets/invitation-table-desktop.webp';
import invitationTableMobile from '../assets/invitation-table-mobile.webp';
import { PARTY_DATA } from '../data/party';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './SealedInvitation.css';

const BURST_RAYS = Array.from({ length: 12 }, (_, idx) => {
  const angle = (idx * 360) / 12;
  const dist = idx % 2 === 0 ? 74 : 52;
  return { angle, dist };
});

function WaxSealStamp({ isCracking }) {
  return (
    <div className={`wax-seal-graphic ${isCracking ? 'is-cracking' : ''}`} aria-hidden="true">
      {/* Molten gold burst glow + rays */}
      <div className="wax-seal-burst">
        <span className="wax-seal-burst__flash" />
        {BURST_RAYS.map((ray, i) => (
          <span
            key={i}
            className="wax-seal-burst__ray"
            style={{
              '--ray-angle': `${ray.angle}deg`,
              '--ray-dist': `${ray.dist}px`,
            }}
          />
        ))}
      </div>

      {/* Left & right wax seal SVG halves + animated gold crack fissure */}
      <svg
        className="wax-seal-svg"
        viewBox="0 0 120 120"
        width="98"
        height="98"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="luxWaxBody" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#A62644" />
            <stop offset="48%" stopColor="#6E1329" />
            <stop offset="82%" stopColor="#4A0E1F" />
            <stop offset="100%" stopColor="#26050E" />
          </radialGradient>
          <linearGradient id="luxWaxGold" x1="22" y1="20" x2="98" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0BD" />
            <stop offset="50%" stopColor="#F2C14E" />
            <stop offset="100%" stopColor="#9C6F1C" />
          </linearGradient>
          <linearGradient id="luxWaxSpec" x1="25" y1="14" x2="65" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.45)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
          </linearGradient>
          <clipPath id="waxSplitLeft">
            <path d="M0 0 H64 L54 34 L65 58 L51 86 L62 120 H0 Z" />
          </clipPath>
          <clipPath id="waxSplitRight">
            <path d="M120 0 H64 L54 34 L65 58 L51 86 L62 120 H120 Z" />
          </clipPath>
        </defs>

        <g className="wax-half wax-half--left" clipPath="url(#waxSplitLeft)">
          <path
            d="M60 7 C71 6, 80 12, 89 15 C98 18, 106 27, 108 37 C111 47, 114 57, 111 68 C108 79, 104 89, 96 97 C88 104, 78 110, 67 112 C56 114, 44 112, 35 108 C25 103, 16 95, 11 85 C6 75, 5 64, 7 53 C10 42, 12 31, 20 22 C28 14, 38 10, 49 8 C53 7, 56 7, 60 7 Z"
            fill="url(#luxWaxBody)"
            stroke="#2B0712"
            strokeWidth="1.5"
          />
          <circle cx="60" cy="60" r="36" fill="#4A0E1F" stroke="url(#luxWaxGold)" strokeOpacity="0.62" strokeWidth="1.4" />
          <circle cx="60" cy="60" r="31" fill="none" stroke="#280510" strokeOpacity="0.8" strokeWidth="1.2" />
          <path d="M25 36 C32 21, 50 15, 67 18" stroke="url(#luxWaxSpec)" strokeWidth="4" strokeLinecap="round" />
          <text
            x="60"
            y="67"
            textAnchor="middle"
            fill="url(#luxWaxGold)"
            fontFamily="'Cinzel', 'Cormorant Garamond', Georgia, serif"
            fontWeight="700"
            fontSize="22"
            letterSpacing="0.5"
          >
            {PARTY_DATA.temperatureBadge}
          </text>
        </g>

        <g className="wax-half wax-half--right" clipPath="url(#waxSplitRight)">
          <path
            d="M60 7 C71 6, 80 12, 89 15 C98 18, 106 27, 108 37 C111 47, 114 57, 111 68 C108 79, 104 89, 96 97 C88 104, 78 110, 67 112 C56 114, 44 112, 35 108 C25 103, 16 95, 11 85 C6 75, 5 64, 7 53 C10 42, 12 31, 20 22 C28 14, 38 10, 49 8 C53 7, 56 7, 60 7 Z"
            fill="url(#luxWaxBody)"
            stroke="#2B0712"
            strokeWidth="1.5"
          />
          <circle cx="60" cy="60" r="36" fill="#4A0E1F" stroke="url(#luxWaxGold)" strokeOpacity="0.62" strokeWidth="1.4" />
          <circle cx="60" cy="60" r="31" fill="none" stroke="#280510" strokeOpacity="0.8" strokeWidth="1.2" />
          <path d="M25 36 C32 21, 50 15, 67 18" stroke="url(#luxWaxSpec)" strokeWidth="4" strokeLinecap="round" />
          <text
            x="60"
            y="67"
            textAnchor="middle"
            fill="url(#luxWaxGold)"
            fontFamily="'Cinzel', 'Cormorant Garamond', Georgia, serif"
            fontWeight="700"
            fontSize="22"
            letterSpacing="0.5"
          >
            {PARTY_DATA.temperatureBadge}
          </text>
        </g>

        {/* Glowing gold fracture fissure drawn when tapped */}
        <path
          className="wax-crack-fissure"
          d="M64 11 L54 34 L65 58 L51 86 L62 108 M54 34 L34 45 M65 58 L89 67"
          stroke="#FFF4CC"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function SealedInvitation() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [stage, setStage] = useState(() => (prefersReducedMotion ? 'open' : 'sealed'));
  const [instantReveal, setInstantReveal] = useState(prefersReducedMotion);
  const letterRef = useRef(null);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleUnseal = (skip = false) => {
    clearTimers();

    if (skip || prefersReducedMotion) {
      setInstantReveal(true);
      setStage('open');
      timersRef.current.push(
        window.setTimeout(() => {
          window.dispatchEvent(new Event('club:layout-change'));
          letterRef.current?.focus({ preventScroll: true });
        }, 30)
      );
      return;
    }

    if (stage !== 'sealed') return;

    setInstantReveal(false);
    setStage('cracking');

    timersRef.current.push(
      window.setTimeout(() => {
        setStage('opening');
      }, 460)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setStage('open');
        window.dispatchEvent(new Event('club:layout-change'));
        letterRef.current?.focus({ preventScroll: true });
      }, 1180)
    );
  };

  const handleReset = () => {
    clearTimers();
    setInstantReveal(false);
    setStage('sealed');
    timersRef.current.push(
      window.setTimeout(() => {
        window.dispatchEvent(new Event('club:layout-change'));
      }, 60)
    );
  };

  const handleScrollToRsvp = (e) => {
    e.preventDefault();
    const el = document.getElementById('rsvp');
    el?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const isOpen = stage === 'open';
  const isFlapOpen = stage === 'opening' || stage === 'open';
  const isCracking = stage === 'cracking' || stage === 'opening';

  return (
    <section
      id="invitation"
      className="invitation-table-section"
      aria-labelledby="invitation-heading"
    >
      {/* Bespoke candlelit dark wooden table backdrop with pine & gold baubles */}
      <div className="invitation-table-bg" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet={invitationTableMobile} type="image/webp" />
          <img
            src={invitationTableDesktop}
            alt=""
            className="invitation-table-bg__img"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="invitation-table-bg__candle-glow" />
        <div className="invitation-table-bg__vignette" />
      </div>

      <div className="invitation-film-grain" aria-hidden="true" />
      <div className="invitation-seam-top" aria-hidden="true" />
      <div className="invitation-seam-bottom" aria-hidden="true" />

      <div className="club-container invitation-content">
        <header className="invitation-header" data-reveal>
          <p className="invitation-eyebrow">{PARTY_DATA.invitation.eyebrow}</p>
          <h2 id="invitation-heading" className="invitation-title gold-foil-text">
            The Sealed Dispatch
          </h2>
          <p className="invitation-subtitle">
            Resting upon the candlelit table awaits your personal parchment from {PARTY_DATA.hosts}.
          </p>
        </header>

        <div className="invitation-desk-stage" data-reveal>
          {/* Realistic 3D Aged Parchment Envelope */}
          {!isOpen && (
            <div className={`parchment-envelope-wrap stage-${stage}`}>
              <div className={`parchment-envelope ${isFlapOpen ? 'is-flap-open' : ''}`}>
                {/* Deep wine + gold inner lining */}
                <div className="envelope-lining" aria-hidden="true" />

                {/* Rising letter peek edge during flap opening */}
                <div className="envelope-letter-peek" aria-hidden="true">
                  <span className="envelope-letter-peek__line" />
                  <span className="envelope-letter-peek__line envelope-letter-peek__line--short" />
                </div>

                {/* Parchment envelope pocket folds */}
                <div className="envelope-pocket" aria-hidden="true">
                  <div className="envelope-fold envelope-fold--left" />
                  <div className="envelope-fold envelope-fold--right" />
                  <div className="envelope-fold envelope-fold--bottom" />
                </div>

                {/* Front metadata stamped cleanly onto lower envelope pocket */}
                <div className="envelope-front-copy" aria-hidden="true">
                  <span className="envelope-front-copy__dispatch">
                    {PARTY_DATA.clubName} · {PARTY_DATA.location.area}
                  </span>
                </div>

                {/* Top hinged 3D triangular parchment flap */}
                <div className="envelope-top-flap" aria-hidden="true">
                  <div className="envelope-top-flap__face envelope-top-flap__face--front" />
                  <div className="envelope-top-flap__face envelope-top-flap__face--back" />
                </div>

                {/* Interactive glossy burgundy wax seal */}
                <button
                  type="button"
                  className={`wax-seal-trigger ${isCracking ? 'is-breaking' : ''}`}
                  onClick={() => handleUnseal(false)}
                  aria-label="Break burgundy wax seal to open your invitation"
                  aria-expanded={isOpen}
                  aria-controls="membership-letter"
                  disabled={stage !== 'sealed'}
                >
                  <WaxSealStamp isCracking={isCracking} />
                  <span className="wax-seal-trigger__caption">Break the Seal</span>
                </button>
              </div>
            </div>
          )}

          {/* Unfolded Aged Parchment Letter */}
          <article
            id="membership-letter"
            ref={letterRef}
            tabIndex={-1}
            className={`unfolded-letter ${isOpen ? 'is-open' : 'sr-only'} ${
              instantReveal ? 'is-instant' : ''
            }`}
            aria-label="Membership Invitation Letter"
          >
            <div className="letter-sheet">
              {/* Ornate thin metallic gold frame inside parchment */}
              <div className="letter-sheet__frame" aria-hidden="true">
                <span className="letter-sheet__crease" />
              </div>

              <div className="letter-sheet__inner">
                <div className="letter-top-meta ink-line ink-step-1">
                  <span className="letter-folio-tag">PRIVATE MEMBERSHIP · {PARTY_DATA.temperatureBadge}</span>
                  <span className="letter-folio-city">{PARTY_DATA.location.area}</span>
                </div>

                <p className="letter-ink-greeting ink-line ink-step-2">
                  {PARTY_DATA.invitation.greeting}
                </p>

                <h3 className="letter-ink-headline ink-line ink-step-3">
                  {PARTY_DATA.invitation.headline}
                </h3>

                <div className="letter-ink-body">
                  {PARTY_DATA.invitation.body.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`ink-line ${idx === 0 ? 'ink-step-4' : 'ink-step-5'}`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <dl className="letter-ink-ledger ink-line ink-step-6">
                  <div className="letter-ledger-cell">
                    <dt>Locality</dt>
                    <dd>{PARTY_DATA.location.area}</dd>
                  </div>
                  <div className="letter-ledger-cell">
                    <dt>Dress Code</dt>
                    <dd>{PARTY_DATA.dressCode.title}</dd>
                  </div>
                  <div className="letter-ledger-cell">
                    <dt>Evening</dt>
                    <dd>{PARTY_DATA.dateDisplay}</dd>
                  </div>
                </dl>

                <div className="letter-signature-block ink-line ink-step-7">
                  <div className="letter-signature-copy">
                    <span className="letter-signature-label">
                      {PARTY_DATA.invitation.signatureLabel}
                    </span>
                    <p className="letter-signature-autograph">
                      {PARTY_DATA.invitation.signatureNames}
                    </p>
                    <span className="letter-signature-flourish" aria-hidden="true" />
                  </div>

                  <a
                    href="#rsvp"
                    className="btn-poster-primary letter-cta-btn"
                    onClick={handleScrollToRsvp}
                  >
                    <span>{PARTY_DATA.rsvp.scrollCtaLabel || PARTY_DATA.rsvp.ctaLabel}</span>
                  </a>
                </div>
              </div>
            </div>
          </article>

          {/* Subtle "Skip animation" link below the envelope */}
          <div className="invitation-sublink-row">
            {!isOpen ? (
              <button
                type="button"
                className="invitation-skip-link"
                onClick={() => handleUnseal(true)}
              >
                Skip animation
              </button>
            ) : (
              <button
                type="button"
                className="invitation-skip-link"
                onClick={handleReset}
              >
                Seal envelope again
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
