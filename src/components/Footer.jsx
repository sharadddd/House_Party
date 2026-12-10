import { useEffect, useRef, useState } from 'react';
import footerSnowDesktop from '../assets/footer-snow-desktop.webp';
import footerSnowMobile from '../assets/footer-snow-mobile.webp';
import { PARTY_DATA } from '../data/party';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { BrandCrest } from './BrandCrest';
import { ArrowUpRightIcon, InstagramIcon, PhoneIcon, WhatsAppIcon } from './Icons';
import './Footer.css';

const RISING_LANTERNS = [
  { id: 1, left: '14%', size: 16, delay: '0s', duration: '14s' },
  { id: 2, left: '29%', size: 11, delay: '4s', duration: '17s' },
  { id: 3, left: '72%', size: 14, delay: '2s', duration: '15s' },
  { id: 4, left: '86%', size: 18, delay: '6s', duration: '16s' },
];

export function Footer() {
  const footerRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [inView, setInView] = useState(false);

  const igUrl = (PARTY_DATA.social.instagramUrl || '').trim();
  const hasInstagram = igUrl.length > 0;
  const { contact } = PARTY_DATA;

  useEffect(() => {
    if (prefersReducedMotion) {
      setInView(false);
      return undefined;
    }

    const el = footerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <footer
      ref={footerRef}
      className={`club-footer ${inView ? 'is-animating' : 'is-paused'}`}
    >
      {/* Snowy Midnight Horizon Backdrop */}
      <div className="footer-scene" aria-hidden="true">
        <picture className="footer-scene__picture">
          <source media="(min-width: 768px)" srcSet={footerSnowDesktop} />
          <img
            src={footerSnowMobile}
            alt=""
            className="footer-scene__img"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="footer-scene__seam" />

        {/* Live Rising Golden Paper Lanterns */}
        <div className="footer-lanterns">
          {RISING_LANTERNS.map((l) => (
            <span
              key={l.id}
              className="footer-lantern"
              style={{
                left: l.left,
                '--size': `${l.size}px`,
                '--delay': l.delay,
                '--dur': l.duration,
              }}
            />
          ))}
        </div>
      </div>

      <div className="club-container club-footer__inner">
        <BrandCrest size={72} label={PARTY_DATA.temperatureBadge} className="footer-crest" />

        <p className="club-footer__title gold-foil-text">{PARTY_DATA.clubName}</p>
        <p className="club-footer__tagline">“{PARTY_DATA.tagline}”</p>
        <p className="club-footer__hosts">
          Hosted by {PARTY_DATA.hosts} · {PARTY_DATA.location.area}
        </p>

        {/* Compact Contact & Instagram Block */}
        <div className="club-footer__contact" aria-label="Contact information">
          <p className="club-footer__contact-heading">{contact.heading}</p>
          <p className="club-footer__contact-note">{contact.note}</p>

          <div className="club-footer__contact-links">
            <a href={contact.phoneTel} className="club-footer__action-link">
              <PhoneIcon size={16} />
              <span>{contact.phoneDisplay}</span>
            </a>

            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="club-footer__action-link"
            >
              <WhatsAppIcon size={16} />
              <span>{contact.whatsappLabel}</span>
              <ArrowUpRightIcon size={14} />
            </a>

            {hasInstagram && (
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="club-footer__ig-link"
              >
                <InstagramIcon size={16} />
                <span>{PARTY_DATA.social.instagramHandle}</span>
                <ArrowUpRightIcon size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
