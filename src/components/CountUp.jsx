import { useEffect } from 'react';
import { useInView, prefersReducedMotion } from '../lib/hooks';

/** Counts "200+" up from 0 the first time it scrolls into view. */
export default function CountUp({ value, className = '' }) {
  const [ref, inView] = useInView(0.5);
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el || !match) return;
    if (prefersReducedMotion()) {
      el.textContent = value;
      return;
    }
    const duration = 1400;
    const t0 = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className={className} aria-label={value}>
      {match ? `0${suffix}` : value}
    </span>
  );
}
