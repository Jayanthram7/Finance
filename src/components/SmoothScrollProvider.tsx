import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

/**
 * Provides Framer-style buttery-smooth inertia scrolling via Lenis,
 * respects `prefers-reduced-motion`, handles smooth hash-anchor scrolling
 * (`#roadmap`, `#how-it-works`), and scrolls cleanly to top on route changes.
 */
export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const lenisRef = useRef<Lenis | null>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.075,
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.3,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    // Smooth-scroll in-page anchor links (e.g. /#roadmap, #how-it-works)
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"], a[href^="/#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      const id = href.includes('#') ? href.split('#')[1] : '';
      if (!id) return;
      const el = document.getElementById(id);
      if (el) {
        event.preventDefault();
        lenis.scrollTo(el, { offset: -68, duration: 1.1 });
        window.history.replaceState(null, '', `/#${id}`);
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll smoothly to hash target or reset instantly to top when switching pages
  useEffect(() => {
    const lenis = lenisRef.current;
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        window.setTimeout(() => {
          if (lenis) {
            lenis.scrollTo(el, { offset: -68, duration: 1.1 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 60);
        return;
      }
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return <>{children}</>;
};
