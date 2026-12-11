import { useEffect, useRef } from 'react';
import { experience } from '../data/resume';
import { highlight } from '../lib/highlight';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const START = new Date(2024, 0, 1);
const months = (() => {
  const n = new Date();
  return (n.getFullYear() - START.getFullYear()) * 12 + n.getMonth() - START.getMonth() + 1;
})();
const years = Math.floor(months / 12);
const TENURE = [years && `${years} yr${years > 1 ? 's' : ''}`, months % 12 && `${months % 12} mo`].filter(Boolean).join(' ');

export default function Experience() {
  const listRef = useRef(null);
  const fillRef = useRef(null);
  const markerRefs = useRef([]);

  // Fill the timeline as you scroll and light up each point it passes.
  useEffect(() => {
    const onScroll = () => {
      const list = listRef.current;
      if (!list) return;
      const rect = list.getBoundingClientRect();
      const line = window.innerHeight * 0.6 - rect.top;
      const p = Math.max(0, Math.min(1, line / rect.height));
      fillRef.current.style.transform = `scaleY(${p})`;
      markerRefs.current.forEach((m) => {
        if (m) m.dataset.on = String(m.offsetTop < line);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="experience" className="px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03" label="experience" title="Where I've been shipping." />

        {experience.map((job) => (
          <div key={job.company} className="grid gap-12 md:grid-cols-[320px_1fr] md:gap-16">
            <Reveal className="md:sticky md:top-28 md:self-start">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime/40 px-3 py-1 font-mono text-[11px] text-lime">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" /> currently here · {TENURE}
              </span>
              <h3 className="font-display text-3xl font-semibold tracking-tight text-paper md:text-4xl">{job.company}</h3>
              <p className="mt-2 text-lg text-muted">{job.role}</p>
              <p className="mt-6 font-mono text-xs text-dim">
                {job.period} · {job.location}
              </p>
            </Reveal>

            <div ref={listRef} className="relative pl-10">
              <div className="absolute bottom-2 left-[7px] top-2 w-px bg-line" />
              <div ref={fillRef} className="absolute bottom-2 left-[7px] top-2 w-px origin-top scale-y-0 bg-lime" />

              <ol className="space-y-10">
                {job.bullets.map((b, i) => (
                  <li key={i} className="relative">
                    <span
                      ref={(el) => (markerRefs.current[i] = el)}
                      data-on="false"
                      className="absolute -left-10 top-1 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-line bg-ink transition-colors duration-500 data-[on=true]:border-lime data-[on=true]:bg-lime"
                    />
                    <Reveal delay={i * 60}>
                      <span className="mb-2 block font-mono text-xs text-dim">{String(i + 1).padStart(2, '0')}</span>
                      <p className="text-lg leading-relaxed text-paper/80">{highlight(b)}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
