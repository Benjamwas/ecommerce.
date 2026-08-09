import React, { useEffect, useRef, useState } from 'react';

interface TrailDot {
  x: number;
  y: number;
}

/** Animated custom cursor with easing, magnetic growth over interactive targets, glow and trail. */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<'default' | 'grow' | 'text'>('default');
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.body.classList.add('custom-cursor');
    return () => document.body.classList.remove('custom-cursor');
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { ...target };
    const trail: TrailDot[] = Array.from({ length: 6 }, () => ({ ...target }));
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      const el = e.target as HTMLElement | null;
      const interactive = el?.closest('button, a, [data-cursor="grow"], input[type="checkbox"], [role="button"]');
      const textual = el?.closest('input[type="text"], input[type="email"], input[type="search"], textarea');
      setMode(interactive ? 'grow' : textual ? 'text' : 'default');
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const tick = () => {
      ring.x += (target.x - ring.x) * 0.16;
      ring.y += (target.y - ring.y) * 0.16;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%,-50%)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%,-50%)`;
      let prev = { x: ring.x, y: ring.y };
      trail.forEach((dot, i) => {
        dot.x += (prev.x - dot.x) * 0.32;
        dot.y += (prev.y - dot.y) * 0.32;
        const node = trailRefs.current[i];
        if (node) node.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0) translate(-50%,-50%)`;
        prev = dot;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  const baseSize = mode === 'grow' ? 54 : mode === 'text' ? 4 : 30;
  const ringSize = pressed ? Math.round(baseSize * 0.84) : baseSize;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      {Array.from({ length: 6 }).map((_, i) =>
      <div
        key={i}
        ref={(node) => {
          trailRefs.current[i] = node;
        }}
        className="absolute left-0 top-0 rounded-full bg-electric/30 blur-[2px]"
        style={{ height: 8 - i, width: 8 - i, opacity: 0.4 - i * 0.055 }} />

      )}
      <div
        ref={ringRef}
        className="absolute left-0 top-0 rounded-full border border-ink/25 transition-[width,height,background-color,border-color] duration-300 ease-out"
        style={{
          height: ringSize,
          width: mode === 'text' ? 2 : ringSize,
          background: mode === 'grow' ? 'rgba(10,132,255,0.14)' : 'transparent',
          borderColor: mode === 'grow' ? 'rgba(10,132,255,0.5)' : 'rgba(11,11,15,0.25)',
          boxShadow: mode === 'grow' ? '0 0 24px 6px rgba(10,132,255,0.22)' : 'none'
        }} />
      
      <div
        ref={dotRef}
        className="absolute left-0 top-0 rounded-full bg-ink transition-all duration-200"
        style={{ height: mode === 'grow' ? 5 : 6, width: mode === 'grow' ? 5 : 6, opacity: mode === 'text' ? 0 : 1 }} />
      
    </div>);

}