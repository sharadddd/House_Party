import { useEffect, useRef, useState } from 'react';
import scheduleDeskDesktop from '../assets/schedule-desk-desktop.webp';
import scheduleDeskMobile from '../assets/schedule-desk-mobile.webp';
import { PARTY_DATA } from '../data/party';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { SparkleIcon } from './Icons';
import './ScheduleSection.css';

export function ScheduleSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [unrollProgress, setUnrollProgress] = useState(() => (prefersReducedMotion ? 1 : 0));

  const hasScheduleItems =
    Array.isArray(PARTY_DATA.schedule.items) && PARTY_DATA.schedule.items.length > 0;

  useEffect(() => {
    if (prefersReducedMotion) {
      setUnrollProgress(1);
      return undefined;
    }

    const el = sectionRef.current;
    if (!el) {
      setUnrollProgress(1);
      return undefined;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Map scroll from entering bottom 92% of viewport to 36% of viewport
      const start = vh * 0.92;
      const end = vh * 0.34;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.max(0.08, Math.min(1, raw));

      setUnrollProgress((prev) => (clamped > prev ? clamped : prev));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [prefersReducedMotion]);

  const inkVisible = unrollProgress >= 0.72 || prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      id="schedule"
      className="club-section living-scroll-section"
      aria-labelledby="schedule-heading"
    >
      {/* Candlelit walnut & burgundy velvet desk backdrop */}
      <div className="scroll-scene" aria-hidden="true">
        <picture className="scroll-scene__picture">
          <source media="(min-width: 768px)" srcSet={scheduleDeskDesktop} />
          <img
            src={scheduleDeskMobile}
            alt=""
            className="scroll-scene__img"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="scroll-scene__vignette" />
        <div className="scroll-scene__seam scroll-scene__seam--top" />
        <div className="scroll-scene__seam scroll-scene__seam--bottom" />
      </div>

      <div className="club-container living-scroll-container">
        <div className="section-header" data-reveal>
          <p className="section-eyebrow">
            <SparkleIcon size={12} />
            <span>Order of the Evening</span>
          </p>
          <h2 id="schedule-heading" className="section-title gold-foil-text">
            The Living Scroll
          </h2>
          <div className="gold-rule" />
        </div>

        {/* Unrolling Parchment Scroll */}
        <div
          className={`parchment-scroll ${inkVisible ? 'is-inked' : ''}`}
          style={{ '--unroll': unrollProgress.toFixed(3) }}
          data-reveal
        >
          {/* Top turned walnut & brass roller */}
          <div className="scroll-roller scroll-roller--top" aria-hidden="true">
            <span className="scroll-roller__finial scroll-roller__finial--left" />
            <span className="scroll-roller__shaft" />
            <span className="scroll-roller__finial scroll-roller__finial--right" />
          </div>

          {/* Aged Parchment Body */}
          <div className="scroll-body">
            <div className="scroll-parchment-surface" aria-hidden="true" />

            {/* Self-drawing golden calligraphy frame & flourishes */}
            <svg
              className="scroll-gold-flourishes"
              viewBox="0 0 600 260"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <rect
                x="14"
                y="14"
                width="572"
                height="232"
                rx="2"
                className="scroll-draw-rect"
              />
              <path
                d="M190 30 Q250 18 300 28 Q350 18 410 30"
                className="scroll-draw-path"
              />
              <path
                d="M210 230 Q260 240 300 230 Q340 240 390 230"
                className="scroll-draw-path scroll-draw-path--delayed"
              />
            </svg>

            <div className="scroll-content">
              {hasScheduleItems ? (
                <ol className="living-timeline">
                  {PARTY_DATA.schedule.items.map((slot, index) => (
                    <li key={index} className="living-slot">
                      <span className="living-slot__time tabular-nums">{slot.time}</span>
                      <div className="living-slot__body">
                        <h3 className="living-slot__title">{slot.title}</h3>
                        {slot.detail && <p className="living-slot__detail">{slot.detail}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="scroll-prophecy">
                  <p className="scroll-prophecy__kicker">{PARTY_DATA.clubName} · Chronicle</p>
                  <p className="scroll-prophecy__headline">
                    The night&apos;s secrets are coming soon
                  </p>
                  <span className="scroll-prophecy__divider" aria-hidden="true" />
                  <p className="scroll-prophecy__note">{PARTY_DATA.schedule.note}</p>
                </div>
              )}
            </div>
          </div>

          {/* Bottom walnut & brass roller */}
          <div className="scroll-roller scroll-roller--bottom" aria-hidden="true">
            <span className="scroll-roller__finial scroll-roller__finial--left" />
            <span className="scroll-roller__shaft" />
            <span className="scroll-roller__finial scroll-roller__finial--right" />
          </div>
        </div>
      </div>
    </section>
  );
}
