import { useState } from 'react';
import { skills } from '../data/resume';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Skills() {
  const [active, setActive] = useState(0);
  const group = skills[active];

  return (
    <section id="skills" className="px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="02" label="toolkit" title="What I work with, and what I reach for first." />

        <Reveal className="grid gap-10 md:grid-cols-[300px_1fr] md:gap-16">
          <div role="tablist" aria-label="Skill categories" className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:px-0">
            {skills.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.category}
                  role="tab"
                  aria-selected={on}
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`group flex shrink-0 items-center gap-4 whitespace-nowrap rounded-full border px-4 py-2 text-left transition-colors md:rounded-none md:border-0 md:border-b md:border-line md:px-0 md:py-4 ${
                    on ? 'border-lime text-paper' : 'border-line text-muted hover:text-paper'
                  }`}
                >
                  <span className={`font-mono text-xs ${on ? 'text-lime' : 'text-dim'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-base font-medium md:text-lg">{s.category}</span>
                  <span
                    className={`ml-auto hidden font-mono text-xs transition-all md:inline ${
                      on ? 'translate-x-0 text-lime opacity-100' : '-translate-x-2 opacity-0'
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="min-h-[260px]">
            <p className="mb-6 font-mono text-xs text-dim">
              <span className="text-lime">{'//'}</span> {group.category.toLowerCase()} · {group.items.length} items
            </p>
            <div key={active} className="flex flex-wrap gap-3">
              {group.items.map((item, i) => (
                <span
                  key={item}
                  className="rise cursor-default rounded-full border border-line px-5 py-2.5 text-base text-paper transition-colors hover:border-lime hover:bg-lime hover:text-ink md:text-lg"
                  style={{ '--delay': `${i * 45}ms` }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
