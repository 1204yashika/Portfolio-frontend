import { personal, experience } from '../data/resume';
import { highlight } from '../lib/highlight';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import CountUp from './CountUp';

const stats = [
  { value: '3', label: 'years shipping production code' },
  { value: '200+', label: 'users across 5 hospitals' },
  { value: '40%', label: 'faster page loads' },
  { value: '30%', label: 'faster delivery with AI tools' },
];

const now = [
  ['role', `${experience[0].role} @ ${experience[0].company}`],
  ['building', 'AI agents with tool calling & voice'],
  ['learning', 'whatever the problem needs next'],
  ['based in', 'India'],
];

export default function About() {
  return (
    <section id="about" className="px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" label="about" title="I own features end to end: from the problem to production." />

        <div className="grid gap-16 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Reveal as="p" className="mb-10 text-lg leading-relaxed text-paper/80 md:text-xl">
              {highlight(personal.summary)}
            </Reveal>

            <Reveal delay={150} className="border-t border-line">
              {now.map(([k, v]) => (
                <div key={k} className="group flex gap-6 border-b border-line py-3 font-mono text-sm">
                  <span className="w-20 shrink-0 text-dim">{k}</span>
                  <span className="text-muted transition-colors group-hover:text-paper">{v}</span>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="grid grid-cols-2 self-start border-l border-t border-line">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 100}
                className="group border-b border-r border-line p-6 transition-colors hover:bg-lime md:p-8"
              >
                <CountUp
                  value={s.value}
                  className="block font-display text-5xl font-semibold tracking-tight text-paper transition-colors group-hover:text-ink md:text-6xl"
                />
                <span className="mt-3 block font-mono text-xs leading-relaxed text-muted transition-colors group-hover:text-ink/70">
                  {s.label}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
