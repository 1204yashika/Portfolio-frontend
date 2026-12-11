import { useState, useSyncExternalStore } from 'react';
import { personal } from '../data/resume';
import Reveal from './Reveal';
import Magnetic from './Magnetic';

const fmt = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });
const subscribe = (cb) => {
  const id = setInterval(cb, 15000);
  return () => clearInterval(id);
};
const useIndiaTime = () => useSyncExternalStore(subscribe, () => fmt.format(new Date()), () => '');

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const time = useIndiaTime();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-8 flex items-center gap-4 font-mono text-xs text-muted">
          <span className="text-lime">06</span>
          <span className="h-px w-10 bg-line" />
          <span>contact</span>
        </Reveal>

        <Reveal as="h2" className="mb-14 font-display text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.04em]">
          Have a role in mind?
          <br />
          <span className="text-outline">Let's talk.</span>
        </Reveal>

        <Reveal delay={150}>
          <button
            type="button"
            onClick={copy}
            data-cursor
            className="group flex w-full flex-col items-start gap-3 border-y border-line py-8 text-left md:flex-row md:items-center md:justify-between"
          >
            <span className="break-all font-display text-2xl font-medium tracking-tight text-paper transition-colors group-hover:text-lime sm:text-4xl md:text-5xl">
              {personal.email}
            </span>
            <span className={`shrink-0 font-mono text-xs transition-colors ${copied ? 'text-lime' : 'text-muted'}`} aria-live="polite">
              {copied ? '✓ copied to clipboard' : 'click to copy ⧉'}
            </span>
          </button>
        </Reveal>

        <Reveal delay={250} className="mt-10 flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 font-medium text-ink transition-shadow hover:shadow-[0_0_40px_-6px_var(--color-lime)]"
              >
                Send an email ↗
              </a>
            </Magnetic>
            {[
              ['LinkedIn ↗', personal.linkedin],
              ['GitHub ↗', personal.github],
            ].map(([label, href]) => (
              <Magnetic key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full border border-line px-6 py-3.5 font-medium text-paper transition-colors hover:border-paper/40"
                >
                  {label}
                </a>
              </Magnetic>
            ))}
          </div>

          <div className="font-mono text-xs leading-relaxed text-muted md:text-right">
            <div>{personal.phone}</div>
            {time && (
              <div>
                <span className="text-lime">●</span> {time} in India right now
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
