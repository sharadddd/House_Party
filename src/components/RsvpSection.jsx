import { useState } from 'react';
import rsvpSalonDesktop from '../assets/rsvp-salon-desktop.webp';
import rsvpSalonMobile from '../assets/rsvp-salon-mobile.webp';
import { PARTY_DATA } from '../data/party';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { BrandCrest } from './BrandCrest';
import { ArrowUpRightIcon, InstagramIcon, SparkleIcon } from './Icons';
import './RsvpSection.css';

const SPARKLES = Array.from({ length: 14 }, (_, idx) => {
  const angle = (idx / 14) * Math.PI * 2;
  const dist = idx % 2 === 0 ? 115 : 84;
  return {
    id: idx,
    tx: `${Math.cos(angle) * dist}px`,
    ty: `${Math.sin(angle) * dist}px`,
    delay: `${(idx % 4) * 0.03}s`,
  };
});

export function RsvpSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isFlipped, setIsFlipped] = useState(false);
  const [burstSeq, setBurstSeq] = useState(0);

  const handleFlipTicket = () => {
    setIsFlipped((prev) => !prev);
    if (!prefersReducedMotion) {
      setBurstSeq((prev) => prev + 1);
    }
  };

  return (
    <section id="rsvp" className="club-section rsvp-section" aria-labelledby="rsvp-heading">
      {/* Velvet private salon backdrop */}
      <div className="rsvp-scene" aria-hidden="true">
        <picture className="rsvp-scene__picture">
          <source media="(min-width: 768px)" srcSet={rsvpSalonDesktop} />
          <img
            src={rsvpSalonMobile}
            alt=""
            className="rsvp-scene__img"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="rsvp-scene__vignette" />
        <div className="rsvp-scene__seam rsvp-scene__seam--top" />
        <div className="rsvp-scene__seam rsvp-scene__seam--bottom" />
      </div>

      <div className="club-container rsvp-container">
        <div className="section-header" data-reveal>
          <p className="section-eyebrow">
            <SparkleIcon size={12} />
            <span>Private Entry · {PARTY_DATA.dateShort}</span>
          </p>
          <h2 id="rsvp-heading" className="section-title gold-foil-text">
            Book Your Pass
          </h2>
          <p className="section-subtitle">{PARTY_DATA.rsvp.helperText}</p>
          <div className="gold-rule" />
        </div>

        <div className="rsvp-layout">
          {/* Interactive 3D Flipping Gold Foil Ticket */}
          <div className="ticket-stage" data-reveal>
            {burstSeq > 0 && !prefersReducedMotion && (
              <div key={burstSeq} className="ticket-sparkle-burst" aria-hidden="true">
                {SPARKLES.map((sp) => (
                  <span
                    key={sp.id}
                    className="ticket-sparkle"
                    style={{ '--tx': sp.tx, '--ty': sp.ty, '--delay': sp.delay }}
                  />
                ))}
              </div>
            )}

            <button
              type="button"
              className={`golden-ticket ${isFlipped ? 'is-flipped' : ''}`}
              onClick={handleFlipTicket}
              aria-pressed={isFlipped}
              aria-label={
                isFlipped
                  ? 'Flip golden ticket back to front side'
                  : 'Flip golden ticket to inspect event pass details'
              }
            >
              {/* FRONT: Brushed Molten Gold Foil Pass */}
              <div className="ticket-face ticket-face--front">
                <div className="ticket-foil-sweep" aria-hidden="true" />
                <div className="ticket-inner-border">
                  <div className="ticket-front__top">
                    <BrandCrest size={56} compact label={PARTY_DATA.temperatureBadge} />
                    <div className="ticket-front__badge">
                      <span className="ticket-pass-serial">{PARTY_DATA.dateShort} · NOIDA</span>
                      <span className="ticket-pass-club">{PARTY_DATA.clubName}</span>
                    </div>
                  </div>

                  <div className="ticket-front__center">
                    <p className="ticket-front__tagline">{PARTY_DATA.dateDisplay}</p>
                    <p className="ticket-front__headline">Golden Entry Pass</p>
                    <p className="ticket-front__hosts">
                      Hosted by {PARTY_DATA.hosts} · {PARTY_DATA.location.area}
                    </p>
                  </div>

                  <div className="ticket-front__bottom">
                    <span className="ticket-flip-hint">
                      {PARTY_DATA.timeDisplay} · Tap to flip
                    </span>
                  </div>
                </div>
              </div>

              {/* BACK: Engraved Velvet Pass Specifications */}
              <div className="ticket-face ticket-face--back">
                <div className="ticket-inner-border ticket-inner-border--dark">
                  <p className="ticket-back__kicker">{PARTY_DATA.clubName} · Pass Dossier</p>

                  <div className="ticket-back__grid">
                    <div className="ticket-spec">
                      <span className="ticket-spec__label">Date</span>
                      <span className="ticket-spec__value">{PARTY_DATA.dateDisplay}</span>
                    </div>
                    <div className="ticket-spec">
                      <span className="ticket-spec__label">Timings</span>
                      <span className="ticket-spec__value">{PARTY_DATA.timeDisplay}</span>
                    </div>
                    <div className="ticket-spec">
                      <span className="ticket-spec__label">Hosts</span>
                      <span className="ticket-spec__value">{PARTY_DATA.hosts}</span>
                    </div>
                    <div className="ticket-spec">
                      <span className="ticket-spec__label">Location</span>
                      <span className="ticket-spec__value">{PARTY_DATA.location.area}</span>
                    </div>
                  </div>

                  <span className="ticket-flip-hint ticket-flip-hint--light">
                    Tap card to turn front
                  </span>
                </div>
              </div>
            </button>
          </div>

          {/* Simple Direct Pass Booking Card */}
          <div className="pass-book-card" data-reveal>
            <p className="pass-book-card__eyebrow">
              Hosted by {PARTY_DATA.hosts} · {PARTY_DATA.location.area}
            </p>
            <h3 className="pass-book-card__title">{PARTY_DATA.rsvp.instruction}</h3>

            <a
              href={PARTY_DATA.rsvp.instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-poster-primary rsvp-cta-btn"
            >
              <InstagramIcon size={18} />
              <span>{PARTY_DATA.rsvp.ctaLabel}</span>
              <ArrowUpRightIcon size={16} />
            </a>

            <p className="pass-book-card__query">
              Questions?{' '}
              <a href={PARTY_DATA.contact.phoneTel} className="pass-query-link">
                Call
              </a>{' '}
              or{' '}
              <a
                href={PARTY_DATA.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pass-query-link"
              >
                WhatsApp
              </a>{' '}
              <a href={PARTY_DATA.contact.phoneTel} className="pass-query-link pass-query-link--num">
                {PARTY_DATA.contact.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
