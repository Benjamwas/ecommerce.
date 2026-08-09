import React, { useEffect, useState } from 'react';
import { cn } from '../../utils/format';

/** Blurred gradient lighting + animated blobs, Apple-keynote style. */
export function AmbientBackground({ tone = 'light' }: {tone?: 'light' | 'dark';}) {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none fixed inset-0 -z-10 overflow-hidden',
        tone === 'light' ? 'bg-frost-50' : 'bg-[#08080c]'
      )}>
      
      <div
        className="absolute -left-[12%] -top-[18%] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(10,132,255,0.34),transparent_65%)] blur-3xl animate-drift"
        style={{ transform: `translateY(${scroll * 0.06}px)` }} />
      
      <div
        className="absolute -right-[14%] top-[6%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,92,255,0.3),transparent_65%)] blur-3xl animate-drift [animation-delay:-6s]"
        style={{ transform: `translateY(${scroll * -0.04}px)` }} />
      
      <div
        className="absolute left-[24%] top-[52%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.28),transparent_65%)] blur-3xl animate-drift [animation-delay:-12s]"
        style={{ transform: `translateY(${scroll * 0.03}px)` }} />
      
      <div
        className="absolute -bottom-[16%] right-[18%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.24),transparent_65%)] blur-3xl animate-drift [animation-delay:-18s]"
        style={{ transform: `translateY(${scroll * -0.02}px)` }} />
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.6),transparent_55%)]" />
    </div>);

}