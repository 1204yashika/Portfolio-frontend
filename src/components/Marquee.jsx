const TECH = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'OpenAI', 'MongoDB', 'Redis', 'BullMQ', 'Socket.io',
  'Retell AI', 'Tailwind CSS', 'Playwright', 'Vitest', 'AWS S3', 'GitHub Actions', 'Storybook', 'Zustand',
];

export default function Marquee() {
  const row = [...TECH, ...TECH];
  return (
    <div className="group relative overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 group-hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span
            key={i}
            aria-hidden={i >= TECH.length}
            className={`flex items-center gap-10 whitespace-nowrap font-display text-3xl font-medium tracking-tight transition-colors hover:text-lime md:text-5xl ${
              i % 2 ? 'text-outline hover:[-webkit-text-stroke-color:var(--color-lime)]' : 'text-paper'
            }`}
          >
            {t}
            <span className="text-base text-lime">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
