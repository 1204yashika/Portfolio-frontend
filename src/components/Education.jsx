import { education } from '../data/resume';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Education() {
  return (
    <section id="education" className="px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="05" label="education" title="Where I learned the fundamentals." />

        <div className="border-t border-line">
          {education.map((e, i) => (
            <Reveal
              key={e.degree}
              delay={i * 80}
              className="group grid items-baseline gap-2 border-b border-line py-7 transition-colors hover:bg-lime/[0.04] md:grid-cols-[60px_1fr_auto_120px] md:gap-8 md:px-4"
            >
              <span className="font-mono text-xs text-dim group-hover:text-lime">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-2xl font-medium tracking-tight text-paper transition-transform duration-300 group-hover:translate-x-2 md:text-3xl">
                  {e.degree}
                </h3>
                <p className="mt-1 text-muted">
                  {e.institution}, {e.location}
                </p>
              </div>
              <span className="font-mono text-sm text-muted">{e.period}</span>
              <span className="font-mono text-sm text-lime md:text-right">{e.gpa ? `${e.gpa} GPA` : ''}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
