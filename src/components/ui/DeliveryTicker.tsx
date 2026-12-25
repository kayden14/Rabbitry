'use client';

import { useEffect, useRef } from 'react';

const DELIVERIES = [
  { emoji: '📦', text: 'Order dispatched to Lagos — 4 NZW does in a well-ventilated crate via ABC Transport.' },
  { emoji: '🚛', text: 'Fresh rabbit meat delivered to Abuja customer — 6kg frozen pack, same-day collection.' },
  { emoji: '🐇', text: 'Flemish Brown breeding pair shipped to Enugu — safely packaged and vaccinated.' },
  { emoji: '🌿', text: 'Bulk order: 50L bottled rabbit urine dispatched to organic farm in Ogun State.' },
  { emoji: '🏗️', text: '10-unit battery cage set delivered and installed in Ibadan commercial farm.' },
  { emoji: '🍖', text: 'Event catering completed in Ile-Ife — 30 plates of golden roasted rabbit for graduation dinner.' },
  { emoji: '📦', text: 'Dutch rabbit pair delivered to Port Harcourt family — health certificate included.' },
  { emoji: '🥩', text: 'Restaurant order: 20kg fresh dressed rabbit delivered to Benin City via cold chain.' },
  { emoji: '🐇', text: 'Holland Lop pet pair dispatched to Kano — airvents cage, feeding instructions provided.' },
  { emoji: '🌿', text: '100kg dried rabbit manure dispatched to Kaduna farm in 10kg bags.' },
];

export default function DeliveryTicker() {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!track || !firstSet) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    let pixelCarry = 0;
    const pxPerSecond = 32; // Slow, steady pace (~140s full cycle)

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 100);
      lastTime = now;

      if (!pausedRef.current) {
        pixelCarry += (pxPerSecond * dt) / 1000;
        const step = Math.floor(pixelCarry);
        if (step >= 1) {
          pixelCarry -= step;
          const loopWidth = firstSet.offsetWidth;
          if (loopWidth > 0) {
            const next = track.scrollLeft + step;
            track.scrollLeft = next >= loopWidth ? next - loopWidth : next;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const renderItems = (prefix: string) =>
    DELIVERIES.map((d, i) => (
      <span
        key={`${prefix}-${i}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          paddingRight: '3.5rem',
          fontSize: '15px',
          fontWeight: 500,
          letterSpacing: '0.01em',
          color: '#ffffff',
          whiteSpace: 'nowrap',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            background: 'rgba(201,146,26,0.28)',
            border: '1px solid rgba(201,146,26,0.5)',
            borderRadius: 'var(--radius-full)',
            padding: '2px 9px',
            color: 'var(--brand-gold-bright)',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.04em',
          }}
        >
          LIVE UPDATE
        </span>
        {d.emoji} {d.text}
      </span>
    ));

  return (
    <div
      style={{
        background: 'var(--brand-green-dark)',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        padding: '0.875rem 0',
        overflow: 'hidden',
        position: 'relative',
      }}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onTouchStart={() => {
        pausedRef.current = true;
      }}
      onTouchEnd={() => {
        pausedRef.current = false;
      }}
    >
      {/* Gradient edges */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 40,
          background: 'linear-gradient(to right, var(--brand-green-dark), transparent)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: 40,
          background: 'linear-gradient(to left, var(--brand-green-dark), transparent)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      <div ref={trackRef} className="marquee-track">
        <div className="marquee-inner">
          <div ref={firstSetRef} style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>
            {renderItems('a')}
          </div>
          <div aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>
            {renderItems('b')}
          </div>
        </div>
      </div>
    </div>
  );
}
