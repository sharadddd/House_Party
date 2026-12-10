import { useEffect, useRef } from 'react';

const MAX_SNOW_DESKTOP = 110;
const MAX_SNOW_MOBILE = 44;
const MAX_CANDLES_DESKTOP = 14;
const MAX_CANDLES_MOBILE = 7;
const MAX_EMBERS_DESKTOP = 24;
const MAX_EMBERS_MOBILE = 10;

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function createSprites() {
  // Warm molten-gold / ember radial halo
  const goldHalo = document.createElement('canvas');
  goldHalo.width = 64;
  goldHalo.height = 64;
  const gCtx = goldHalo.getContext('2d');
  const gGrad = gCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gGrad.addColorStop(0, 'rgba(255, 240, 198, 0.95)');
  gGrad.addColorStop(0.22, 'rgba(242, 193, 78, 0.55)');
  gGrad.addColorStop(0.55, 'rgba(255, 106, 31, 0.18)');
  gGrad.addColorStop(1, 'rgba(255, 106, 31, 0)');
  gCtx.fillStyle = gGrad;
  gCtx.fillRect(0, 0, 64, 64);

  // Soft frost / pearl snowflake sprite
  const frostFlake = document.createElement('canvas');
  frostFlake.width = 32;
  frostFlake.height = 32;
  const fCtx = frostFlake.getContext('2d');
  const fGrad = fCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
  fGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  fGrad.addColorStop(0.35, 'rgba(127, 231, 255, 0.45)');
  fGrad.addColorStop(1, 'rgba(127, 231, 255, 0)');
  fCtx.fillStyle = fGrad;
  fCtx.fillRect(0, 0, 32, 32);

  return { goldHalo, frostFlake };
}

function buildSceneParticles(isMobile) {
  const snowCount = isMobile ? MAX_SNOW_MOBILE : MAX_SNOW_DESKTOP;
  const candleCount = isMobile ? MAX_CANDLES_MOBILE : MAX_CANDLES_DESKTOP;
  const emberCount = isMobile ? MAX_EMBERS_MOBILE : MAX_EMBERS_DESKTOP;

  const snow = Array.from({ length: snowCount }, (_, idx) => {
    const depth = idx < snowCount * 0.2 ? 3 : idx < snowCount * 0.58 ? 2 : 1; // 1 far, 2 mid, 3 near bokeh
    return {
      x: Math.random(),
      y: Math.random(),
      depth,
      radius: depth === 3 ? rand(4.5, 9) : depth === 2 ? rand(2.2, 4.2) : rand(1.1, 2.2),
      vy: depth === 3 ? rand(0.042, 0.072) : depth === 2 ? rand(0.025, 0.048) : rand(0.012, 0.028),
      vx: rand(-0.008, 0.008),
      swayFreq: rand(0.6, 1.5),
      swayPhase: rand(0, Math.PI * 2),
      alpha: depth === 3 ? rand(0.2, 0.4) : depth === 2 ? rand(0.35, 0.65) : rand(0.25, 0.5),
    };
  });

  // Floating wax candles concentrated in mid-upper conservatory air
  const candles = Array.from({ length: candleCount }, (_, idx) => {
    const depth = 0.55 + (idx % 3) * 0.25;
    return {
      x: 0.08 + ((idx + 0.35) / candleCount) * 0.84 + rand(-0.03, 0.03),
      y: rand(0.11, 0.42),
      depth,
      height: (isMobile ? 16 : 22) * depth,
      width: (isMobile ? 3.2 : 4.2) * depth,
      bobSpeed: rand(0.8, 1.45),
      bobAmp: rand(3, 7),
      phase: rand(0, Math.PI * 2),
      flickerSpeed: rand(5.5, 9.5),
    };
  });

  const embers = Array.from({ length: emberCount }, () => ({
    x: rand(0.18, 0.88),
    y: rand(0.35, 0.98),
    vy: rand(0.018, 0.045),
    drift: rand(0.008, 0.022),
    phase: rand(0, Math.PI * 2),
    size: rand(1.6, 3.6),
    alpha: rand(0.4, 0.85),
  }));

  return { snow, candles, embers };
}

/**
 * Layered Canvas 2D atmosphere over Hero artwork:
 * floating flickering wax candles, 3-plane depth snow, warm embers,
 * and subtle mouse/touch parallax without competing for a WebGL context.
 */
export function HeroAtmosphereCanvas({
  isMobile,
  active,
  reducedMotion,
  pointerOffsetRef,
  variant = 'nocturne',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const sprites = createSprites();
    const state = buildSceneParticles(isMobile);

    let width = 1;
    let height = 1;
    let dpr = 1;
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    const updateSize = (w, h) => {
      const clampedW = Math.min(2400, Math.max(1, Math.floor(w)));
      const clampedH = Math.min(1600, Math.max(1, Math.floor(h)));
      dpr = Math.min(isMobile ? 1.5 : 2, window.devicePixelRatio || 1);
      width = clampedW;
      height = clampedH;
      canvas.width = Math.round(clampedW * dpr);
      canvas.height = Math.round(clampedH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const rect = canvas.getBoundingClientRect();
    updateSize(rect.width || window.innerWidth, rect.height || window.innerHeight);

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          updateSize(entry.contentRect.width, entry.contentRect.height);
        }
      });
      ro.observe(canvas);
    }

    const drawFrame = (dt) => {
      elapsed += dt;
      ctx.clearRect(0, 0, width, height);

      const px = pointerOffsetRef?.current?.x ?? 0;
      const py = pointerOffsetRef?.current?.y ?? 0;

      // In Style I (nocturne), keep left edge slightly quieter behind monumental title
      const candleShiftX = variant === 'nocturne' ? 0.1 : 0;

      // 1. Rising ember motes (#FF6A1F / #F2C14E)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const e of state.embers) {
        if (!reducedMotion) {
          e.y -= e.vy * dt;
          e.x += Math.sin(elapsed * 1.4 + e.phase) * e.drift * dt;
          if (e.y < 0.08) {
            e.y = rand(0.75, 1.0);
            e.x = rand(variant === 'nocturne' ? 0.35 : 0.18, 0.9);
          }
        }
        const ex = e.x * width + px * 16;
        const ey = e.y * height + py * 12;
        const pulse = 0.65 + 0.35 * Math.sin(elapsed * 4 + e.phase);
        ctx.globalAlpha = e.alpha * pulse;
        const r = e.size * 3.5;
        ctx.drawImage(sprites.goldHalo, ex - r, ey - r, r * 2, r * 2);
      }
      ctx.restore();

      // 2. Depth snow (#7FE7FF & pearl)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const s of state.snow) {
        if (!reducedMotion) {
          s.y += s.vy * dt;
          s.x += (s.vx + Math.sin(elapsed * s.swayFreq + s.swayPhase) * 0.008) * dt;
          if (s.y > 1.04) {
            s.y = -0.04;
            s.x = Math.random();
          }
          if (s.x > 1.04) s.x = -0.04;
          if (s.x < -0.04) s.x = 1.04;
        }
        const parallaxFactor = s.depth === 3 ? 28 : s.depth === 2 ? 15 : 7;
        const sx = s.x * width + px * parallaxFactor;
        const sy = s.y * height + py * parallaxFactor * 0.7;
        ctx.globalAlpha = s.alpha;
        const d = s.radius * 2.2;
        ctx.drawImage(sprites.frostFlake, sx - d, sy - d, d * 2, d * 2);
      }
      ctx.restore();

      // 3. Floating wax candles + warm molten-gold halos
      for (const c of state.candles) {
        const cxNorm = Math.min(0.94, Math.max(0.06, c.x + candleShiftX * (1 - c.depth)));
        const bobY = reducedMotion ? 0 : Math.sin(elapsed * c.bobSpeed + c.phase) * c.bobAmp;
        const cx = cxNorm * width + px * (14 * c.depth);
        const cy = c.y * height + bobY + py * (10 * c.depth);
        const flicker = reducedMotion
          ? 1
          : 0.88 + 0.12 * Math.sin(elapsed * c.flickerSpeed + c.phase);

        // Radial warm glow
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = (0.36 + 0.14 * c.depth) * flicker;
        const haloR = (28 + 18 * c.depth) * flicker;
        ctx.drawImage(sprites.goldHalo, cx - haloR, cy - c.height * 0.65 - haloR, haloR * 2, haloR * 2);
        ctx.restore();

        // Ivory wax body
        ctx.save();
        const bodyGrad = ctx.createLinearGradient(cx, cy - c.height * 0.5, cx, cy + c.height * 0.5);
        bodyGrad.addColorStop(0, 'rgba(255, 244, 214, 0.92)');
        bodyGrad.addColorStop(0.45, 'rgba(232, 208, 165, 0.72)');
        bodyGrad.addColorStop(1, 'rgba(120, 88, 52, 0.25)');
        ctx.fillStyle = bodyGrad;
        ctx.fillRect(cx - c.width * 0.5, cy - c.height * 0.5, c.width, c.height);

        // Flame teardrop
        const flameY = cy - c.height * 0.5 - 3.5;
        const flameH = 7.5 * c.depth * flicker;
        const flameW = 2.6 * c.depth;
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(255, 168, 76, 0.9)';
        ctx.beginPath();
        ctx.ellipse(cx, flameY, flameW, flameH * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 250, 224, 0.98)';
        ctx.beginPath();
        ctx.ellipse(cx, flameY + 1, flameW * 0.48, flameH * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    // Initial render
    drawFrame(0);

    if (reducedMotion || !active) {
      return () => {
        if (ro) ro.disconnect();
      };
    }

    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      drawFrame(dt);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
    };
  }, [isMobile, active, reducedMotion, pointerOffsetRef, variant]);

  return <canvas ref={canvasRef} className="hero-atmosphere-canvas" aria-hidden="true" />;
}
