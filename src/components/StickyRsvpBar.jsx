import { useEffect, useState } from 'react';
import { PARTY_DATA } from '../data/party';
import { useIsMobile } from '../hooks/useIsMobile';
import { InstagramIcon } from './Icons';
import './StickyRsvpBar.css';

export function StickyRsvpBar() {
  const isMobile = useIsMobile(768);
  const [heroVisible, setHeroVisible] = useState(true);
  const [invitationVisible, setInvitationVisible] = useState(false);
  const [rsvpVisible, setRsvpVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    if (!isMobile) return undefined;

    const heroEl = document.getElementById('hero');
    const invitationEl = document.getElementById('invitation');
    const rsvpEl = document.getElementById('rsvp');
    const footerEl = document.querySelector('footer');

    const syncVisibilityFromBounds = () => {
      const vh = window.innerHeight || 0;
      const checkVisible = (el, thresholdPad = 48) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.bottom > thresholdPad && rect.top < vh - thresholdPad;
      };

      setHeroVisible(checkVisible(heroEl, 70));
      setInvitationVisible(checkVisible(invitationEl, 40));
      setRsvpVisible(checkVisible(rsvpEl, 24));
      setFooterVisible(checkVisible(footerEl, 20));
    };

    syncVisibilityFromBounds();

    const targets = [heroEl, invitationEl, rsvpEl, footerEl].filter(Boolean);
    const observer =
      typeof IntersectionObserver !== 'undefined' && targets.length
        ? new IntersectionObserver(syncVisibilityFromBounds, { threshold: [0, 0.08] })
        : null;

    if (observer) {
      targets.forEach((el) => observer.observe(el));
    }

    window.addEventListener('scroll', syncVisibilityFromBounds, { passive: true });
    window.addEventListener('resize', syncVisibilityFromBounds, { passive: true });
    window.addEventListener('club:layout-change', syncVisibilityFromBounds);

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', syncVisibilityFromBounds);
      window.removeEventListener('resize', syncVisibilityFromBounds);
      window.removeEventListener('club:layout-change', syncVisibilityFromBounds);
    };
  }, [isMobile]);

  const isVisible = isMobile && !heroVisible && !invitationVisible && !rsvpVisible && !footerVisible;

  if (!isVisible) {
    return null;
  }

  return (
    <div className="sticky-rsvp-wrap" role="region" aria-label="Quick pass booking">
      <div className="sticky-rsvp-bar">
        <div className="sticky-rsvp-bar__text">
          <span className="sticky-rsvp-bar__title">{PARTY_DATA.clubName}</span>
          <span className="sticky-rsvp-bar__date">{PARTY_DATA.dateShort}</span>
        </div>

        <a
          href={PARTY_DATA.rsvp.instagramDmUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sticky-rsvp-bar__btn"
        >
          <InstagramIcon size={14} />
          <span>{PARTY_DATA.rsvp.ctaLabel}</span>
        </a>
      </div>
    </div>
  );
}
