import { useEffect, useState } from 'react';
import { personal } from '../data/resume';
import { useReducedMotion } from '../lib/hooks';
import DotField from './DotField';
import Magnetic from './Magnetic';
import Terminal from './Terminal';

const PHRASES = [
  'owns features end to end.',
  'builds AI agents that place calls.',
  'made page loads 40% faster.',
  'ships to 200+ hospital users.',
  'cares about clean architecture.',
];

function useTypewriter(phrases, enabled) {
  const [state, setState] = useState({ index: 0, length: 0, deleting: false });

  useEffect(() => {
    if (!enabled) return;
    const full = phrases[state.index];
    let delay = state.deleting ? 28 : 55;
    if (!state.deleting && state.length === full.length) delay = 1800;
    if (state.deleting && state.length === 0) delay = 300;

    const id = setTimeout(() => {
      setState((s) => {
        const text = phrases[s.index];
        if (!s.deleting && s.length < text.length) return { ...s, length: s.length + 1 };
        if (!s.deleting) return { ...s, deleting: true };
        if (s.length > 0) return { ...s, length: s.length - 1 };
        return { index: (s.index + 1) % phrases.length, length: 0, deleting: false };
      });
    }, delay);
    return () => clearTimeout(id);
  }, [state, phrases, enabled]);

  return enabled ? phrases[state.index].slice(0, state.length) : phrases[0];
}

function Name({ text, offset = 0 }) {
  return [...text].map((ch, i) => (
    <span key={i} className="rise inline-block" style={{ '--delay': `${150 + (offset + i) * 45}ms` }}>
      <span className="inline-block transition-[transform,color] duration-300 ease-out hover:-translate-y-[0.12em] hover:text-lime">
        {ch}
      </span>
    </span>
  ));
}

export default function Hero() {
  const reduce = useReducedMotion();
  const typed = useTypewriter(PHRASES, !reduce);
  const [first, last] = personal.name.split(' ');

  return (
    <section id="hero" className="relative isolate flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-28">
      <DotField className="absolute inset-0 -z-10 h-full w-full" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_45%,transparent_0%,var(--color-ink)_75%)]" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="rise mb-8 flex items-center gap-3 font-mono text-xs text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            open to new roles · based in India
          </p>

          <h1
            aria-label={personal.name}
            className="mb-8 font-display text-[clamp(3.5rem,11vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.045em]"
          >
            <span aria-hidden="true" className="block">
              <Name text={first} />
            </span>
            <span aria-hidden="true" className="block text-outline">
              <Name text={last} offset={first.length} />
            </span>
          </h1>

          <p className="rise mb-6 min-h-[2.8em] max-w-xl text-xl leading-snug text-paper md:text-2xl" style={{ '--delay': '700ms' }}>
            {personal.title.toLowerCase()} who <span className="text-lime">{typed}</span>
            <span className="ml-0.5 inline-block h-[1em] w-[0.5ch] translate-y-[0.15em] animate-blink bg-lime" />
          </p>

          <p className="rise mb-10 max-w-lg leading-relaxed text-muted" style={{ '--delay': '800ms' }}>
            Associate Software Developer at Unthinkable Solutions. I take features from a vague problem to
            production: design, UI, APIs, database, tests and release.
          </p>

          <div className="rise flex flex-wrap items-center gap-4" style={{ '--delay': '900ms' }}>
            <Magnetic>
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-lime px-6 py-3.5 font-medium text-ink transition-shadow hover:shadow-[0_0_40px_-6px_var(--color-lime)]"
              >
                See my work
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="/resume.pdf"
                download="Yashika_Agrawal_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-medium text-paper transition-colors hover:border-paper/40"
              >
                Resume <span aria-hidden="true">↓</span>
              </a>
            </Magnetic>
            <div className="flex gap-5 pl-2 font-mono text-xs text-muted">
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="hover:text-lime">github ↗</a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-lime">linkedin ↗</a>
            </div>
          </div>
        </div>

        <div className="rise" style={{ '--delay': '1000ms' }}>
          <Terminal />
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-dim hover:text-lime md:flex"
      >
        scroll
        <span className="h-10 w-px overflow-hidden bg-line">
          <span className="scroll-hint block h-1/2 w-full bg-lime" />
        </span>
      </a>
    </section>
  );
}
