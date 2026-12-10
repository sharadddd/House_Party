import { useEffect, useRef } from 'react';

const DUMBLEDORE_WAND_RATIO = { x: 0.442, y: 0.150 };
const DUMBLEDORE_HAND_RATIO = { x: 0.565, y: 0.415 };
const VOLDEMORT_WAND_RATIO = { x: 0.262, y: 0.205 };

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

/** Draw jagged branching lightning segments radiating from an origin. */
function drawLightningArc(ctx, startX, startY, endX, endY, seed, color, width, alpha, maxJitter = 22) {
  const steps = 6;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;

  ctx.beginPath();
  ctx.moveTo(startX, startY);
  const dx = endX - startX;
  const dy = endY - startY;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const amp = Math.min(len * 0.14, maxJitter);

  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const jitter = Math.sin(seed * 13.7 + i * 7.3) * amp;
    ctx.lineTo(startX + dx * t + nx * jitter, startY + dy * t + ny * jitter);
  }
  ctx.lineTo(endX, endY);
  ctx.stroke();
  ctx.restore();
}

/** Draw electric blue arcane energy spark radiating from Dumbledore's spell. */
function drawIceShard(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(Math.atan2(p.vy, p.vx));
  ctx.globalAlpha = p.alpha;
  const grad = ctx.createLinearGradient(-p.size * 2.1, 0, p.size * 1.5, 0);
  grad.addColorStop(0, 'rgba(37, 99, 235, 0)');
  grad.addColorStop(0.55, p.color);
  grad.addColorStop(1, '#e0f2fe');
  ctx.strokeStyle = grad;
  ctx.lineWidth = Math.max(1.5, p.size * 0.52);
  ctx.lineCap = 'round';
  ctx.shadowColor = '#38bdf8';
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(-p.size * 2.1, 0);
  ctx.lineTo(p.size * 1.5, 0);
  ctx.stroke();
  ctx.restore();
}

/** Draw elongated glowing crimson-orange fire spark streak from Voldemort's spell. */
function drawEmberSpark(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(Math.atan2(p.vy, p.vx));
  ctx.globalAlpha = p.alpha;
  const grad = ctx.createLinearGradient(-p.size * 2.4, 0, p.size * 1.5, 0);
  grad.addColorStop(0, 'rgba(153, 27, 27, 0)');
  grad.addColorStop(0.45, '#dc2626');
  grad.addColorStop(0.8, '#f97316');
  grad.addColorStop(1, '#fef08a');
  ctx.strokeStyle = grad;
  ctx.lineWidth = Math.max(1.5, p.size * 0.58);
  ctx.lineCap = 'round';
  ctx.shadowColor = '#ef4444';
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(-p.size * 2.4, 0);
  ctx.lineTo(p.size * 1.5, 0);
  ctx.stroke();
  ctx.restore();
}

/** Draw layered frost beam or ember fire stream between mouth anchor and clash center. */
function drawElementalBeam(ctx, from, to, progress, isFrost, dominance, time) {
  if (progress <= 0.01) return;
  const tipX = lerp(from.x, to.x, progress);
  const tipY = lerp(from.y, to.y, progress);
  const dx = tipX - from.x;
  const dy = tipY - from.y;
  const len = Math.hypot(dx, dy);
  if (len < 4) return;

  const nx = -dy / len;
  const ny = dx / len;
  const pulse = 1 + Math.sin(time * 7 + (isFrost ? 0 : 2)) * 0.08;
  const widthBoost = lerp(0.84, 1.42, dominance) * pulse;

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  const auraGrad = ctx.createLinearGradient(from.x, from.y, tipX, tipY);
  if (isFrost) {
    auraGrad.addColorStop(0, 'rgba(37, 99, 235, 0.34)');
    auraGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.68)');
    auraGrad.addColorStop(1, 'rgba(224, 247, 255, 0.92)');
  } else {
    auraGrad.addColorStop(0, 'rgba(153, 27, 27, 0.38)');
    auraGrad.addColorStop(0.55, 'rgba(220, 38, 38, 0.72)');
    auraGrad.addColorStop(1, 'rgba(255, 146, 56, 0.92)');
  }

  ctx.strokeStyle = auraGrad;
  ctx.lineWidth = 22 * widthBoost;
  ctx.lineCap = 'round';
  ctx.shadowColor = isFrost ? '#3b82f6' : '#dc2626';
  ctx.shadowBlur = 24;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(tipX, tipY);
  ctx.stroke();

  ctx.strokeStyle = isFrost ? 'rgba(147, 197, 253, 0.92)' : 'rgba(251, 146, 60, 0.92)';
  ctx.lineWidth = 7.5 * widthBoost;
  ctx.shadowBlur = 14;
  ctx.beginPath();
  const segments = 18;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const taper = Math.sin(t * Math.PI);
    const wave = Math.sin(t * 14 - time * 11 + (isFrost ? 0 : 3)) * 5 * taper * widthBoost;
    const px = lerp(from.x, tipX, t) + nx * wave;
    const py = lerp(from.y, tipY, t) + ny * wave;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  ctx.strokeStyle = isFrost ? '#f0f9ff' : '#fff7ed';
  ctx.lineWidth = 2.6 * widthBoost;
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(tipX, tipY);
  ctx.stroke();

  // Tightly hugged electric arcane lightning braided along Dumbledore's blue spell stream
  if (isFrost && progress > 0.2) {
    const seed = Math.floor(time * 8);
    drawLightningArc(ctx, from.x, from.y, tipX, tipY, seed, '#93c5fd', 1.45 * widthBoost, 0.72, 11);
  }

  ctx.restore();
}

/** Draw blue arcane aura/lightning mist around Dumbledore and dark red/orange fiery aura around Voldemort. */
function drawSmokeClouds(ctx, layout, emergeStrength, time, isMobile) {
  if (emergeStrength <= 0.01) return;
  const { wolfBox, dragonBox } = layout;

  const clouds = [
    { x: wolfBox.cx - wolfBox.w * 0.06, y: wolfBox.cy - wolfBox.h * 0.04, r: wolfBox.w * 0.5, frost: true, phase: 0 },
    { x: wolfBox.cx + wolfBox.w * 0.12, y: wolfBox.cy - wolfBox.h * 0.14, r: wolfBox.w * 0.36, frost: true, phase: 1.7 },
    { x: dragonBox.cx + dragonBox.w * 0.06, y: dragonBox.cy + dragonBox.h * 0.04, r: dragonBox.w * 0.52, frost: false, phase: 0.9 },
    { x: dragonBox.cx - dragonBox.w * 0.12, y: dragonBox.cy - dragonBox.h * 0.12, r: dragonBox.w * 0.38, frost: false, phase: 2.5 },
  ];

  // Dark shadowy wisps behind Voldemort for dark magic depth
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 2; i++) {
    const sx = dragonBox.cx + Math.sin(time * 0.65 + i * 2.1) * (dragonBox.w * 0.12);
    const sy = dragonBox.cy + (i === 0 ? -0.1 : 0.12) * dragonBox.h;
    const sr = dragonBox.w * 0.34;
    const darkGrad = ctx.createRadialGradient(sx, sy, sr * 0.08, sx, sy, sr);
    darkGrad.addColorStop(0, `rgba(48, 8, 12, ${0.38 * emergeStrength})`);
    darkGrad.addColorStop(0.55, `rgba(120, 18, 14, ${0.18 * emergeStrength})`);
    darkGrad.addColorStop(1, 'rgba(10, 5, 6, 0)');
    ctx.fillStyle = darkGrad;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const c of clouds) {
    const gx = c.x + Math.sin(time * 0.7 + c.phase) * 14;
    const gy = c.y + Math.cos(time * 0.55 + c.phase) * 9;
    const g = ctx.createRadialGradient(gx, gy, c.r * 0.05, gx, gy, c.r);
    if (c.frost) {
      g.addColorStop(0, `rgba(59, 130, 246, ${0.32 * emergeStrength})`);
      g.addColorStop(0.5, `rgba(30, 64, 175, ${0.18 * emergeStrength})`);
      g.addColorStop(1, 'rgba(10, 5, 6, 0)');
    } else {
      g.addColorStop(0, `rgba(239, 68, 68, ${0.32 * emergeStrength})`);
      g.addColorStop(0.5, `rgba(194, 65, 12, ${0.18 * emergeStrength})`);
      g.addColorStop(1, 'rgba(10, 5, 6, 0)');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(gx, gy, c.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle ambient lightning filaments flickering around Dumbledore's blue aura
  const auraBolts = isMobile ? 2 : 3;
  const seed = Math.floor(time * 7);
  for (let i = 0; i < auraBolts; i++) {
    const ang = ((seed + i * 2) % 7) * 0.9;
    const sx = wolfBox.cx + Math.cos(ang) * wolfBox.w * 0.18;
    const sy = wolfBox.cy - wolfBox.h * 0.14 + Math.sin(ang) * wolfBox.h * 0.16;
    const ex = sx + Math.cos(ang + 0.6) * (isMobile ? 28 : 46);
    const ey = sy + Math.sin(ang + 0.6) * (isMobile ? 24 : 38);
    drawLightningArc(ctx, sx, sy, ex, ey, seed + i * 5, '#60a5fa', 1.25, 0.45 * emergeStrength);
  }
  ctx.restore();
}

/** Draw central collision glow, shockwave rings, and crackling lightning arcs. */
function drawCollisionVortex(ctx, clashPt, impactAge, sustainAlpha, isMobile, balance, time) {
  if (impactAge < 0 && sustainAlpha <= 0) return;

  const { x, y } = clashPt;
  const maxRing = isMobile ? 165 : 260;

  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Controlled smooth peak flash (no rapid strobing)
  const flashBell =
    impactAge >= 0 && impactAge < 0.78
      ? Math.sin((impactAge / 0.78) * Math.PI) * 0.74
      : 0;

  if (impactAge >= 0 && impactAge < 1.2) {
    const p1 = clamp01(impactAge / 0.96);
    const r1 = lerp(14, maxRing, 1 - Math.pow(1 - p1, 3));
    const a1 = (1 - p1) * 0.75;
    ctx.strokeStyle = `rgba(255, 240, 186, ${a1})`;
    ctx.lineWidth = lerp(4.2, 1, p1);
    ctx.beginPath();
    ctx.arc(x, y, r1, 0, Math.PI * 2);
    ctx.stroke();

    if (impactAge > 0.12) {
      const p2 = clamp01((impactAge - 0.12) / 1.04);
      const r2 = lerp(18, maxRing * 1.18, 1 - Math.pow(1 - p2, 2.5));
      const a2 = (1 - p2) * 0.48;
      ctx.strokeStyle = balance >= 0.5 ? `rgba(96, 165, 250, ${a2})` : `rgba(239, 68, 68, ${a2})`;
      ctx.lineWidth = lerp(2.8, 0.8, p2);
      ctx.beginPath();
      ctx.arc(x, y, r2, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  const coreRadius = (isMobile ? 46 : 64) + flashBell * 45 + Math.sin(time * 5.2) * 4;
  const coreGrad = ctx.createRadialGradient(x, y, 2, x, y, coreRadius);
  const frostTint = balance >= 0.58;
  const emberTint = balance <= 0.42;

  coreGrad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(0.95, 0.65 * sustainAlpha + flashBell * 0.35)})`);
  coreGrad.addColorStop(
    0.3,
    frostTint
      ? `rgba(96, 165, 250, ${0.75 * sustainAlpha + flashBell * 0.25})`
      : emberTint
        ? `rgba(239, 68, 68, ${0.78 * sustainAlpha + flashBell * 0.25})`
        : `rgba(248, 214, 148, ${0.68 * sustainAlpha + flashBell * 0.25})`
  );
  coreGrad.addColorStop(1, 'rgba(10, 5, 6, 0)');
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(x, y, coreRadius, 0, Math.PI * 2);
  ctx.fill();

  const boltCount = isMobile ? 4 : 7;
  const arcAlpha = Math.min(0.9, sustainAlpha * 0.55 + flashBell * 0.55);
  if (arcAlpha > 0.05) {
    const quantizedSeed = Math.floor(time * 9);
    for (let i = 0; i < boltCount; i++) {
      const ang = (i / boltCount) * Math.PI * 2 + Math.sin(quantizedSeed + i) * 0.42;
      const reach = (isMobile ? 38 : 62) + ((i + quantizedSeed) % 3) * (isMobile ? 16 : 24) + flashBell * 38;
      const ex = x + Math.cos(ang) * reach;
      const ey = y + Math.sin(ang) * reach;
      const col = i % 2 === 0 ? '#93c5fd' : '#fb923c';
      drawLightningArc(ctx, x, y, ex, ey, quantizedSeed + i * 3, col, flashBell > 0.2 ? 2.1 : 1.4, arcAlpha);
    }
  }

  ctx.restore();
}

export function DuelFxCanvas({
  battlefieldRef,
  wolfRef,
  dragonRef,
  wolfArtRef,
  dragonArtRef,
  wolfEyeRef,
  dragonEyeRef,
  isMobile,
  isVisible,
  hasStarted,
  replayKey,
  chosenHouse,
  prefersReducedMotion,
  onPhaseChange,
}) {
  const canvasRef = useRef(null);
  const simRef = useRef({
    timelineSec: 0,
    balance: 0.5,
    shockBurstFired: false,
    particles: [],
    lastPhase: '',
    lastReplayKey: replayKey,
  });

  const propsRef = useRef({
    isMobile,
    isVisible,
    hasStarted,
    chosenHouse,
    prefersReducedMotion,
    onPhaseChange,
  });
  propsRef.current = {
    isMobile,
    isVisible,
    hasStarted,
    chosenHouse,
    prefersReducedMotion,
    onPhaseChange,
  };

  useEffect(() => {
    simRef.current.timelineSec = 0;
    simRef.current.shockBurstFired = false;
    simRef.current.particles = [];
    simRef.current.lastPhase = '';
    simRef.current.lastReplayKey = replayKey;
  }, [replayKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const bf = battlefieldRef.current;
    const wolfEl = wolfRef.current;
    const dragonEl = dragonRef.current;
    const wolfArtEl = wolfArtRef.current;
    const dragonArtEl = dragonArtRef.current;
    if (!canvas || !bf || !wolfEl || !dragonEl || !wolfArtEl || !dragonArtEl) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let layout = null;
    const measureLayout = () => {
      const bRect = bf.getBoundingClientRect();
      const wRect = wolfEl.getBoundingClientRect();
      const dRect = dragonEl.getBoundingClientRect();
      if (!bRect.width || !bRect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(bRect.width * dpr);
      canvas.height = Math.round(bRect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      layout = {
        width: bRect.width,
        height: bRect.height,
        wolfBox: {
          w: wRect.width || bRect.width * 0.45,
          h: wRect.height || bRect.height * 0.7,
          cx: wolfEl.offsetLeft + (wRect.width || bRect.width * 0.45) * 0.5,
          cy: wolfEl.offsetTop + (wRect.height || bRect.height * 0.7) * 0.5,
        },
        dragonBox: {
          w: dRect.width || bRect.width * 0.45,
          h: dRect.height || bRect.height * 0.7,
          cx: dragonEl.offsetLeft + (dRect.width || bRect.width * 0.45) * 0.5,
          cy: dragonEl.offsetTop + (dRect.height || bRect.height * 0.7) * 0.5,
        },
      };
    };

    const renderSceneAt = (t, targetBalance, dt) => {
      const house = propsRef.current.chosenHouse;
      const mob = propsRef.current.isMobile;
      const reduced = propsRef.current.prefersReducedMotion;
      const maxParticles = mob ? 22 : 52;

      // Timeline phases (seconds)
      const eyeIn = reduced ? 1 : smoothstep(0.06, 0.75, t);
      const emerge = reduced ? 1 : smoothstep(0.75, 1.85, t);
      const beamProg = reduced ? 1 : smoothstep(1.75, 2.55, t);
      const impactAge = reduced ? 99 : t - 2.55;
      const sustainAlpha = reduced ? 1 : smoothstep(2.5, 3.05, t);
      const idleBlend = reduced ? 0 : smoothstep(3.25, 3.85, t);

      const surgeAmp = mob ? 14 : 28;
      const wolfSurgeX = house === 'frost' ? surgeAmp : house === 'ember' ? -surgeAmp * 0.55 : 0;
      const wolfSurgeY = mob ? (house === 'frost' ? 12 : house === 'ember' ? -6 : 0) : 0;
      const dragonSurgeX = house === 'ember' ? -surgeAmp : house === 'frost' ? surgeAmp * 0.55 : 0;
      const dragonSurgeY = mob ? (house === 'ember' ? -12 : house === 'frost' ? 6 : 0) : 0;

      const wolfScale = house === 'frost' ? 1.055 : house === 'ember' ? 0.945 : 1;
      const dragonScale = house === 'ember' ? 1.055 : house === 'frost' ? 0.945 : 1;

      const floatW = Math.sin(t * 1.45) * 6.5 * idleBlend;
      const breathW = 1 + Math.sin(t * 1.45 + 0.6) * 0.015 * idleBlend;
      const emergeSlideW = reduced ? 0 : (1 - emerge) * (mob ? -16 : -30);

      const floatD = Math.sin(t * 1.38 + Math.PI * 0.8) * 7.5 * idleBlend;
      const breathD = 1 + Math.sin(t * 1.38 + 1.1) * 0.015 * idleBlend;
      const emergeSlideD = reduced ? 0 : (1 - emerge) * (mob ? 16 : 30);

      const wx = emergeSlideW + wolfSurgeX;
      const wy = floatW + wolfSurgeY;
      const dx = emergeSlideD + dragonSurgeX;
      const dy = floatD + dragonSurgeY;

      // Fade artwork body cleanly from darkness while eyes remain illuminated
      wolfArtEl.style.opacity = reduced ? '1' : `${emerge * (house === 'ember' ? 0.84 : 1)}`;
      dragonArtEl.style.opacity = reduced ? '1' : `${emerge * (house === 'frost' ? 0.84 : 1)}`;

      wolfEl.style.transform = `translate3d(${wx.toFixed(1)}px, ${wy.toFixed(1)}px, 0) scale(${(wolfScale * breathW).toFixed(4)})`;
      dragonEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${(dragonScale * breathD).toFixed(4)})`;

      if (wolfEyeRef.current) {
        wolfEyeRef.current.style.opacity = `${eyeIn}`;
        const pulseE = reduced ? 1 : 1 + Math.sin(t * 4) * 0.08;
        wolfEyeRef.current.style.transform = `translate(-50%, -50%) scale(${(0.55 + eyeIn * 0.65) * pulseE})`;
      }
      if (dragonEyeRef.current) {
        dragonEyeRef.current.style.opacity = `${eyeIn}`;
        const pulseD = reduced ? 1 : 1 + Math.sin(t * 4 + 1) * 0.08;
        dragonEyeRef.current.style.transform = `translate(-50%, -50%) scale(${(0.55 + eyeIn * 0.65) * pulseD})`;
      }

      if (!reduced && impactAge >= 0 && impactAge < 0.55) {
        const decay = Math.exp(-6.2 * impactAge);
        const shakeX = Math.sin(impactAge * 58) * (mob ? 4.2 : 6.2) * decay;
        const shakeY = Math.cos(impactAge * 47) * (mob ? 3.2 : 4.6) * decay;
        bf.style.transform = `translate3d(${shakeX.toFixed(1)}px, ${shakeY.toFixed(1)}px, 0)`;
      } else {
        bf.style.transform = 'translate3d(0, 0, 0)';
      }

      const phaseName = reduced
        ? 'idle'
        : t < 0.85
          ? 'eyes'
          : t < 1.85
            ? 'emerge'
            : t < 2.55
              ? 'charge'
              : t < 3.45
                ? 'clash'
                : 'idle';
      if (phaseName !== simRef.current.lastPhase) {
        simRef.current.lastPhase = phaseName;
        propsRef.current.onPhaseChange?.(phaseName);
      }

      if (!layout) return;
      ctx.clearRect(0, 0, layout.width, layout.height);

      const wScale = wolfScale * breathW;
      const dScale = dragonScale * breathD;
      const wWand = {
        x: layout.wolfBox.cx + wx + (DUMBLEDORE_WAND_RATIO.x - 0.5) * layout.wolfBox.w * wScale,
        y: layout.wolfBox.cy + wy + (DUMBLEDORE_WAND_RATIO.y - 0.5) * layout.wolfBox.h * wScale,
      };
      const wHand = {
        x: layout.wolfBox.cx + wx + (DUMBLEDORE_HAND_RATIO.x - 0.5) * layout.wolfBox.w * wScale,
        y: layout.wolfBox.cy + wy + (DUMBLEDORE_HAND_RATIO.y - 0.5) * layout.wolfBox.h * wScale,
      };
      // On 390px mobile diagonal layout, cast forward from Dumbledore's extended palm so his face stays clear
      const wMouth = mob ? wHand : wWand;
      const dMouth = {
        x: layout.dragonBox.cx + dx + (VOLDEMORT_WAND_RATIO.x - 0.5) * layout.dragonBox.w * dScale,
        y: layout.dragonBox.cy + dy + (VOLDEMORT_WAND_RATIO.y - 0.5) * layout.dragonBox.h * dScale,
      };

      const clashPt = {
        x: lerp(wMouth.x, dMouth.x, targetBalance),
        y: lerp(wMouth.y, dMouth.y, targetBalance),
      };

      const smokeEnvelope = reduced ? 0.34 : smoothstep(0.5, 1.2, t) * (1 - smoothstep(2.0, 3.2, t) * 0.55);
      drawSmokeClouds(ctx, layout, smokeEnvelope, t, mob);

      const frostDom = clamp01((targetBalance - 0.25) / 0.5);
      const emberDom = clamp01(1 - frostDom);
      drawElementalBeam(ctx, wMouth, clashPt, beamProg, true, frostDom, t);
      if (beamProg > 0.15) {
        const bridgeFrom = mob ? wWand : wHand;
        drawLightningArc(
          ctx,
          bridgeFrom.x,
          bridgeFrom.y,
          lerp(wMouth.x, clashPt.x, mob ? 0.04 : Math.min(beamProg, 0.72)),
          lerp(wMouth.y, clashPt.y, mob ? 0.04 : Math.min(beamProg, 0.72)),
          Math.floor(t * 10),
          '#60a5fa',
          mob ? 1.3 : 1.6,
          0.62 * beamProg,
          14
        );
      }
      drawElementalBeam(ctx, dMouth, clashPt, beamProg, false, emberDom, t);
      drawCollisionVortex(ctx, clashPt, impactAge, sustainAlpha, mob, targetBalance, t);

      if (!reduced && !simRef.current.shockBurstFired && impactAge >= 0) {
        simRef.current.shockBurstFired = true;
        for (let i = 0; i < maxParticles; i++) {
          const angle = (i / maxParticles) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
          const speed = (mob ? 95 : 155) + Math.random() * 190;
          const isFrost = Math.cos(angle) <= 0;
          simRef.current.particles.push({
            x: clashPt.x,
            y: clashPt.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: isFrost ? 2.6 + Math.random() * 3.4 : 2.2 + Math.random() * 3.4,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 6,
            alpha: 0.95,
            life: 0,
            maxLife: 0.7 + Math.random() * 0.7,
            isFrost,
            color: isFrost ? (Math.random() > 0.4 ? '#60a5fa' : '#93c5fd') : '#ef4444',
          });
        }
      }

      const particles = simRef.current.particles;
      if (!reduced && sustainAlpha > 0.35 && particles.length < maxParticles && Math.random() < 0.42) {
        const isFrost = Math.random() < targetBalance;
        const driftAngle = (isFrost ? 1 : -1) * (Math.PI * 0.5) + (Math.random() - 0.5) * 2.2;
        const spd = 28 + Math.random() * 68;
        particles.push({
          x: clashPt.x + (Math.random() - 0.5) * 26,
          y: clashPt.y + (Math.random() - 0.5) * 26,
          vx: Math.cos(driftAngle) * spd + (Math.random() - 0.5) * 35,
          vy: Math.sin(driftAngle) * spd - (isFrost ? -12 : 26),
          size: isFrost ? 2.2 + Math.random() * 2.8 : 1.8 + Math.random() * 2.5,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 4,
          alpha: 0.78,
          life: 0,
          maxLife: 0.9 + Math.random() * 0.8,
          isFrost,
          color: isFrost ? '#60a5fa' : '#f97316',
        });
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.angle += p.spin * dt;
        p.alpha = (1 - p.life / p.maxLife) * 0.92;
        if (p.isFrost) drawIceShard(ctx, p);
        else drawEmberSpark(ctx, p);
      }
    };

    measureLayout();
    const ro = new ResizeObserver(() => {
      measureLayout();
      if (propsRef.current.prefersReducedMotion) {
        const bal = propsRef.current.chosenHouse === 'frost' ? 0.72 : propsRef.current.chosenHouse === 'ember' ? 0.28 : 0.5;
        renderSceneAt(4.0, bal, 0);
      }
    });
    ro.observe(bf);

    if (prefersReducedMotion) {
      const bal = chosenHouse === 'frost' ? 0.72 : chosenHouse === 'ember' ? 0.28 : 0.5;
      simRef.current.balance = bal;
      renderSceneAt(4.0, bal, 0);
      return () => {
        ro.disconnect();
        bf.style.transform = 'none';
      };
    }

    if (!isVisible) {
      // Hold current visual state cleanly when off-screen without running RAF
      renderSceneAt(simRef.current.timelineSec, simRef.current.balance, 0);
      return () => {
        ro.disconnect();
      };
    }

    let rafId = 0;
    let lastTs = performance.now();

    const frame = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (propsRef.current.hasStarted) {
        simRef.current.timelineSec += dt;
      }

      const desiredBalance =
        propsRef.current.chosenHouse === 'frost'
          ? 0.72
          : propsRef.current.chosenHouse === 'ember'
            ? 0.28
            : 0.5;
      simRef.current.balance = lerp(simRef.current.balance, desiredBalance, Math.min(1, dt * 4.5));
      renderSceneAt(simRef.current.timelineSec, simRef.current.balance, dt);

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      bf.style.transform = 'none';
    };
  }, [
    battlefieldRef,
    chosenHouse,
    dragonArtRef,
    dragonEyeRef,
    dragonRef,
    hasStarted,
    isMobile,
    isVisible,
    prefersReducedMotion,
    replayKey,
    wolfArtRef,
    wolfEyeRef,
    wolfRef,
  ]);

  return <canvas ref={canvasRef} className="duel-fx-canvas" aria-hidden="true" />;
}
