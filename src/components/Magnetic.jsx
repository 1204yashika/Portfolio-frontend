import { useRef } from 'react';
import { prefersReducedMotion } from '../lib/hooks';

/** Pulls its child a little toward the pointer. */
export default function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null);

  const onMove = (e) => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
  };
  const onLeave = () => {
    ref.current.style.transform = '';
  };

  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-block transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </span>
  );
}
