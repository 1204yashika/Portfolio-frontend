import { personal } from '../data/resume';

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 font-mono text-xs text-dim sm:flex-row">
        <span>
          © {new Date().getFullYear()} {personal.name}
        </span>
        <span className="hidden md:inline">
          psst — press <kbd className="rounded border border-line px-1 text-muted">/</kbd> to open the terminal
        </span>
        <a href="#hero" className="hover:text-lime">back to top ↑</a>
      </div>
    </footer>
  );
}
