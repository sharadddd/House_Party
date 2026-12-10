import { useEffect, useState } from 'react';
import { PARTY_DATA } from '../data/party';
import { SparkleIcon } from './Icons';
import './CountdownSection.css';

const IST_DATE_FORMATTER = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function parseEventTarget(isoString) {
  if (!isoString || typeof isoString !== 'string') return null;
  const trimmed = isoString.trim();
  if (!trimmed) return null;

  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(trimmed);
  if (!dateMatch) return null;

  const year = Number(dateMatch[1]);
  const month = Number(dateMatch[2]);
  const day = Number(dateMatch[3]);
  const hasStartTime = /T\d{2}:\d{2}/.test(trimmed);

  if (!hasStartTime) {
    return {
      hasStartTime: false,
      targetUtcDayMs: Date.UTC(year, month - 1, day),
    };
  }

  const normalized = /[+-]\d{2}:\d{2}|Z$/i.test(trimmed) ? trimmed : `${trimmed}+05:30`;
  const targetMs = Date.parse(normalized);
  if (Number.isNaN(targetMs)) return null;

  return {
    hasStartTime: true,
    targetMs,
    targetUtcDayMs: Date.UTC(year, month - 1, day),
  };
}

function getIstDaysRemaining(targetUtcDayMs) {
  const istToday = IST_DATE_FORMATTER.format(new Date());
  const [y, m, d] = istToday.split('-').map(Number);
  const currentUtcDayMs = Date.UTC(y, m - 1, d);
  const days = Math.max(0, Math.round((targetUtcDayMs - currentUtcDayMs) / 86400000));
  return { mode: 'days-only', diff: days, days };
}

function getFullRemainingParts(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { mode: 'full', diff, days, hours, minutes, seconds };
}

function computeCountdownState(target) {
  if (!target) return null;
  return target.hasStartTime
    ? getFullRemainingParts(target.targetMs)
    : getIstDaysRemaining(target.targetUtcDayMs);
}

function padTwo(value) {
  return String(value).padStart(2, '0');
}

export function CountdownSection() {
  const target = parseEventTarget(PARTY_DATA.eventDateISO);
  const [remaining, setRemaining] = useState(() => computeCountdownState(target));

  useEffect(() => {
    if (!target) return undefined;

    setRemaining(computeCountdownState(target));
    const intervalMs = target.hasStartTime ? 1000 : 30000;

    const timer = window.setInterval(() => {
      const next = computeCountdownState(target);
      setRemaining(next);
      if (next && next.diff <= 0 && target.hasStartTime) {
        window.clearInterval(timer);
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [PARTY_DATA.eventDateISO]);

  // Hide countdown cleanly if eventDateISO is removed or invalid
  if (!target || !remaining) {
    return null;
  }

  const isDaysOnly = remaining.mode === 'days-only';
  const units = isDaysOnly
    ? [{ label: remaining.days === 1 ? 'Day to Go' : 'Days to Go', value: padTwo(remaining.days) }]
    : [
        { label: 'Days', value: padTwo(remaining.days) },
        { label: 'Hours', value: padTwo(remaining.hours) },
        { label: 'Mins', value: padTwo(remaining.minutes) },
        { label: 'Secs', value: padTwo(remaining.seconds) },
      ];

  const headingText = isDaysOnly
    ? remaining.days === 0
      ? `${PARTY_DATA.clubName} Is Tonight`
      : 'Counting Down to the Night'
    : remaining.diff === 0
      ? `${PARTY_DATA.clubName} Opens Tonight`
      : 'Counting Down to Midnight Glam';

  return (
    <section id="countdown" className="club-section countdown-section" aria-labelledby="countdown-heading">
      <div className="club-container">
        <div className="club-card countdown-card" data-reveal>
          <p className="section-eyebrow">
            <SparkleIcon size={12} />
            <span>
              {PARTY_DATA.dateDisplay} · {PARTY_DATA.timezoneLabel}
            </span>
          </p>
          <h2 id="countdown-heading" className="countdown-heading">
            {headingText}
          </h2>
          <p className="countdown-meta">
            {PARTY_DATA.location.area} · {PARTY_DATA.timeDisplay}
          </p>

          <div
            className={`countdown-grid ${isDaysOnly ? 'countdown-grid--single' : ''}`}
            role="timer"
            aria-live="off"
          >
            {units.map((unit) => (
              <div key={unit.label} className="countdown-unit">
                <span className="countdown-value tabular-nums">{unit.value}</span>
                <span className="countdown-label">{unit.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
