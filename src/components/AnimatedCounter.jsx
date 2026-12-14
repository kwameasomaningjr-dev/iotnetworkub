import { useEffect, useRef, useState } from 'react';

/**
 * Smooth ease-out tabular counter that animates once when scrolled into view.
 * Parses strings like "20,000+" or "320+" and preserves formatting/suffixes.
 */
export default function AnimatedCounter({ value, duration = 1200 }) {
  const ref = useRef(null);
  const match = String(value).match(/^([\d,]+)(.*)$/);
  const targetNum = match ? parseInt(match[1].replace(/,/g, ''), 10) : null;
  const suffix = match ? match[2] : '';

  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (targetNum === null) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    let frameId;

    const startAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out quartic curve for crisp telemetry deceleration
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(eased * targetNum);
        setDisplay(`${current.toLocaleString('en-US')}${suffix}`);
        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        }
      };

      frameId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [targetNum, suffix, duration, value]);

  return (
    <span ref={ref} aria-label={value}>
      {display}
    </span>
  );
}
