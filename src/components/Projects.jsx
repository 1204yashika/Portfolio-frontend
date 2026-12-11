import { useRef } from 'react';
import { projects } from '../data/resume';
import { highlight } from '../lib/highlight';
import { prefersReducedMotion } from '../lib/hooks';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

function TiltCard({ className = '', children }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    if (!prefersReducedMotion()) {
      el.style.transform = `perspective(1000px) rotateX(${(0.5 - py) * 5}deg) rotateY(${(px - 0.5) * 7}deg)`;
    }
  };
  const onLeave = () => {
    ref.current.style.transform = '';
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`group relative overflow-hidden rounded-2xl border border-line bg-ink-2 transition-[transform,border-color] duration-300 ease-out hover:border-lime/40 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(500px circle at var(--mx) var(--my), rgb(212 255 63 / 0.09), transparent 45%)' }}
      />
      {children}
    </div>
  );
}

const ExtLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="relative z-10 rounded-full border border-line px-3 py-1 font-mono text-xs text-muted transition-colors hover:border-lime hover:bg-lime hover:text-ink"
  >
    {children}
  </a>
);

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04" label="selected work" title="Things I've built, at work and on my own." />

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => {
            const featured = i === 0;
            return (
              <Reveal key={p.title} delay={(i % 2) * 120} className={featured ? 'md:col-span-2' : ''}>
                <TiltCard className="h-full">
                  <div className={`relative flex h-full flex-col p-7 ${featured ? 'md:p-10' : ''}`}>
                    <div className="mb-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                      <div className="flex items-center gap-3 whitespace-nowrap font-mono text-xs">
                        <span className="text-lime">{String(i + 1).padStart(2, '0')}</span>
                        <span className="text-dim">/</span>
                        <span className="text-muted">{p.type.toLowerCase()}</span>
                      </div>
                      <div className="flex gap-2">
                        {p.liveUrl && (
                          <ExtLink href={p.liveUrl}>
                            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-lime align-middle" />
                            live ↗
                          </ExtLink>
                        )}
                        {p.githubUrl && <ExtLink href={p.githubUrl}>code ↗</ExtLink>}
                        {p.type === 'Company Project' && (
                          <span className="whitespace-nowrap font-mono text-xs text-dim">private · in production</span>
                        )}
                      </div>
                    </div>

                    <div className={`flex-1 ${featured ? 'grid gap-8 md:grid-cols-[1fr_1.2fr] md:gap-14' : ''}`}>
                      <div>
                        <h3
                          className={`font-display font-semibold tracking-tight text-paper transition-colors group-hover:text-lime ${
                            featured ? 'text-4xl md:text-5xl' : 'text-3xl'
                          }`}
                        >
                          {p.title}
                        </h3>
                        <p className="mt-3 font-mono text-xs text-muted">{p.description}</p>
                      </div>

                      <ul className={`space-y-3 ${featured ? '' : 'mt-6'}`}>
                        {p.bullets.map((b, j) => (
                          <li key={j} className="flex gap-3 leading-relaxed text-paper/70">
                            <span className="mt-[0.6em] h-px w-3 shrink-0 bg-lime" />
                            <span>{highlight(b)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-5 font-mono text-xs text-dim">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
