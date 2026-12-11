import Reveal from './Reveal';

export default function SectionHeading({ index, label, title }) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <div className="mb-5 flex items-center gap-4 font-mono text-xs text-muted">
        <span className="text-lime">{index}</span>
        <span className="h-px w-10 bg-line" />
        <span>{label}</span>
      </div>
      <h2 className="max-w-4xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-paper md:text-6xl">
        {title}
      </h2>
    </Reveal>
  );
}
