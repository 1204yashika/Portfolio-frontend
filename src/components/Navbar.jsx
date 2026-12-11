import { useEffect, useRef, useState } from 'react';

const links = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const progressRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['hero', ...links.map((l) => l.toLowerCase())].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  const openTerminal = () => {
    setMenuOpen(false);
    window.dispatchEvent(new Event('open-terminal'));
  };

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen ? 'border-b border-line bg-ink/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div ref={progressRef} className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-lime" />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="font-display text-xl font-semibold tracking-tight text-paper">
          ya<span className="text-lime">.</span>
        </a>

        <ul className="hidden gap-1 md:flex">
          {links.map((link, i) => {
            const id = link.toLowerCase();
            const isActive = active === id;
            return (
              <li key={link}>
                <a
                  href={`#${id}`}
                  className={`relative rounded-full px-3 py-1.5 font-mono text-xs transition-colors ${
                    isActive ? 'text-ink' : 'text-muted hover:text-paper'
                  }`}
                >
                  <span
                    className={`absolute inset-0 -z-10 rounded-full bg-lime transition-all duration-300 ${
                      isActive ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                    }`}
                  />
                  <span className={isActive ? 'text-ink/60' : 'text-dim'}>0{i + 1} </span>
                  {id}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={openTerminal}
          className="hidden items-center gap-2 rounded-full border border-line px-4 py-1.5 font-mono text-xs text-muted transition-colors hover:border-lime/60 hover:text-lime md:inline-flex"
        >
          <span className="text-lime">&gt;_</span> terminal
          <kbd className="rounded border border-line px-1 text-[10px] text-dim">/</kbd>
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="font-mono text-xs text-paper md:hidden"
        >
          {menuOpen ? 'close' : 'menu'}
        </button>
      </div>

      {menuOpen && (
        <div className="flex flex-col gap-1 border-t border-line px-6 pb-6 pt-2 md:hidden">
          {links.map((link, i) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="flex items-baseline gap-3 py-2 font-display text-3xl font-medium text-paper hover:text-lime"
            >
              <span className="font-mono text-xs text-lime">0{i + 1}</span>
              {link}
            </a>
          ))}
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={openTerminal} className="rounded-full border border-line px-4 py-2 font-mono text-xs text-muted">
              &gt;_ terminal
            </button>
            <a href="/resume.pdf" download="Yashika_Agrawal_Resume.pdf" className="rounded-full bg-lime px-4 py-2 font-mono text-xs text-ink">
              resume ↓
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
