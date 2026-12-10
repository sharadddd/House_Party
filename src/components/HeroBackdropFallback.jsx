/**
 * Instant, zero-JS-wait Enchanted Winter Night backdrop & non-WebGL fallback.
 * Renders immediately on first paint so Hero title and CTA never wait for 3D.
 */
export function HeroBackdropFallback({ showTreeSilhouette = true }) {
  return (
    <div className="hero-backdrop" aria-hidden="true">
      {/* Nocturnal atmospheric gradients */}
      <div className="hero-backdrop__sky" />

      {/* Subtle ambient starlight dots */}
      <div className="hero-backdrop__stars">
        <span className="hero-star star-twinkle" style={{ top: '14%', left: '16%', animationDelay: '0s' }} />
        <span className="hero-star star-twinkle" style={{ top: '22%', left: '78%', animationDelay: '1.1s' }} />
        <span className="hero-star star-twinkle" style={{ top: '11%', left: '54%', animationDelay: '2.2s' }} />
        <span className="hero-star star-twinkle" style={{ top: '31%', left: '28%', animationDelay: '0.7s' }} />
        <span className="hero-star star-twinkle" style={{ top: '27%', left: '88%', animationDelay: '1.8s' }} />
        <span className="hero-star star-twinkle" style={{ top: '42%', left: '11%', animationDelay: '2.6s' }} />
      </div>

      {/* Layered winter pine & gold starlight SVG (visible instantly & in non-WebGL mode) */}
      {showTreeSilhouette && (
        <svg
          className="hero-backdrop__tree"
          viewBox="0 0 420 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="treeGlow" cx="50%" cy="48%" r="50%">
              <stop offset="0%" stopColor="#D4AF6A" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#0D3B2E" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#070B19" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pineTier" x1="210" y1="60" x2="210" y2="470" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#165946" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#071F19" stopOpacity="0.72" />
            </linearGradient>
          </defs>

          <circle cx="210" cy="255" r="195" fill="url(#treeGlow)" />

          {/* Top star */}
          <path
            d="M210 48 L214.5 62 L229 66.5 L214.5 71 L210 85 L205.5 71 L191 66.5 L205.5 62 Z"
            fill="#E8CD96"
            fillOpacity="0.85"
          />

          {/* Stylized geometric winter pine */}
          <polygon points="210,82 262,175 158,175" fill="url(#pineTier)" stroke="#D4AF6A" strokeOpacity="0.2" strokeWidth="1" />
          <polygon points="210,136 286,258 134,258" fill="url(#pineTier)" stroke="#D4AF6A" strokeOpacity="0.2" strokeWidth="1" />
          <polygon points="210,206 314,352 106,352" fill="url(#pineTier)" stroke="#D4AF6A" strokeOpacity="0.22" strokeWidth="1" />
          <polygon points="210,282 340,446 80,446" fill="url(#pineTier)" stroke="#D4AF6A" strokeOpacity="0.2" strokeWidth="1" />
          <rect x="196" y="446" width="28" height="38" rx="3" fill="#2A1A14" fillOpacity="0.65" />

          {/* Delicate gold ornament glints */}
          <circle cx="194" cy="156" r="3" fill="#E8CD96" fillOpacity="0.7" />
          <circle cx="236" cy="218" r="3.5" fill="#E8CD96" fillOpacity="0.75" />
          <circle cx="176" cy="242" r="2.8" fill="#8C2338" fillOpacity="0.85" />
          <circle cx="254" cy="316" r="3.5" fill="#E8CD96" fillOpacity="0.75" />
          <circle cx="164" cy="332" r="3.2" fill="#E8CD96" fillOpacity="0.65" />
          <circle cx="212" cy="392" r="4" fill="#8C2338" fillOpacity="0.85" />
          <circle cx="278" cy="410" r="3" fill="#E8CD96" fillOpacity="0.68" />
        </svg>
      )}
    </div>
  );
}
