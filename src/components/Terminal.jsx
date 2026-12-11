import { useEffect, useRef, useState } from 'react';
import { personal, skills, projects, experience, education } from '../data/resume';

const SECTIONS = ['about', 'skills', 'experience', 'projects', 'education', 'contact'];

const FILES = {
  'about.md': 'whoami',
  'skills.json': 'skills',
  'experience.log': 'experience',
  'projects/': 'projects',
  'education.txt': 'education',
  'contact.txt': 'contact',
};

const HELP = [
  ['whoami', 'who I am'],
  ['skills', 'what I work with'],
  ['projects', "things I've built"],
  ['experience', 'where I work'],
  ['education', 'where I studied'],
  ['contact', 'how to reach me'],
  ['resume', 'download my resume'],
  ['goto <section>', 'scroll the page there'],
  ['ls · cat <file>', 'poke around'],
  ['clear', 'wipe the screen'],
];

const COMMANDS = ['help', 'whoami', 'skills', 'projects', 'experience', 'education', 'contact', 'resume', 'goto', 'ls', 'cat', 'clear', 'sudo hire-me', 'date', 'echo'];

const SUGGESTIONS = ['help', 'projects', 'skills', 'goto contact', 'sudo hire-me'];

const Link = ({ href, children }) => (
  <a
    href={href}
    target={href.startsWith('http') ? '_blank' : undefined}
    rel="noopener noreferrer"
    className="text-lime underline decoration-lime/30 underline-offset-4 hover:decoration-lime"
  >
    {children}
  </a>
);

const Muted = ({ children }) => <span className="text-dim">{children}</span>;

let uid = 0;
const line = (kind, node) => ({ id: ++uid, kind, node });

/** Runs one command. Returns the output to print, or { clear: true }. */
function evaluate(raw) {
  const input = raw.trim();
  const [cmd = '', ...args] = input.split(/\s+/);
  const arg = args.join(' ');

  switch (cmd.toLowerCase()) {
    case '':
      return null;

    case 'help':
      return (
        <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-0.5">
          {HELP.map(([c, d]) => (
            <div key={c} className="contents">
              <span className="text-lime">{c}</span>
              <Muted>{d}</Muted>
            </div>
          ))}
        </div>
      );

    case 'whoami':
      return (
        <div className="space-y-1">
          <div className="text-paper">
            {personal.name} <Muted>—</Muted> {personal.title}
          </div>
          <div className="text-muted">
            3 years shipping features end to end. Currently building a healthcare platform with AI agents
            that use tools and place voice calls. Based in India.
          </div>
        </div>
      );

    case 'skills':
      return (
        <div className="space-y-1">
          {skills.map((s) => (
            <div key={s.category}>
              <span className="text-lime">{s.category.toLowerCase()}</span>
              <Muted> → </Muted>
              <span className="text-muted">{s.items.join(', ')}</span>
            </div>
          ))}
        </div>
      );

    case 'projects':
      return (
        <div className="space-y-2">
          {projects.map((p, i) => (
            <div key={p.title}>
              <Muted>{String(i + 1).padStart(2, '0')} </Muted>
              <span className="text-paper">{p.title}</span>
              <Muted> — {p.description}</Muted>
              <div className="pl-6 space-x-3">
                {p.liveUrl && <Link href={p.liveUrl}>live ↗</Link>}
                {p.githubUrl && <Link href={p.githubUrl}>code ↗</Link>}
                {p.type === 'Company Project' && <Muted>private · in production</Muted>}
              </div>
            </div>
          ))}
          <Muted>tip: goto projects</Muted>
        </div>
      );

    case 'experience':
      return experience.map((j) => (
        <div key={j.company}>
          <span className="text-paper">{j.role}</span> <Muted>@</Muted> <span className="text-lime">{j.company}</span>
          <div className="text-muted">{j.period} · {j.location}</div>
        </div>
      ));

    case 'education':
      return education.map((e) => (
        <div key={e.degree}>
          <span className="text-paper">{e.degree}</span>
          <Muted> · {e.institution} · {e.period}</Muted>
        </div>
      ));

    case 'contact':
    case 'social':
      return (
        <div className="grid grid-cols-[auto_1fr] gap-x-6">
          <Muted>email</Muted> <Link href={`mailto:${personal.email}`}>{personal.email}</Link>
          <Muted>phone</Muted> <span className="text-paper">{personal.phone}</span>
          <Muted>linkedin</Muted> <Link href={personal.linkedin}>yashika-agrawal ↗</Link>
          <Muted>github</Muted> <Link href={personal.github}>1204yashika ↗</Link>
        </div>
      );

    case 'resume': {
      const a = document.createElement('a');
      a.href = '/resume.pdf';
      a.download = 'Yashika_Agrawal_Resume.pdf';
      a.click();
      return <span className="text-muted">downloading Yashika_Agrawal_Resume.pdf …</span>;
    }

    case 'goto':
    case 'cd': {
      const target = arg.replace(/^[./~]+/, '').toLowerCase();
      if (!SECTIONS.includes(target)) {
        return <Muted>usage: goto {'<'}{SECTIONS.join(' | ')}{'>'}</Muted>;
      }
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
      return <span className="text-muted">→ scrolling to {target}</span>;
    }

    case 'ls':
      return (
        <div className="flex flex-wrap gap-x-5">
          {Object.keys(FILES).map((f) => (
            <span key={f} className={f.endsWith('/') ? 'text-lime' : 'text-paper'}>{f}</span>
          ))}
        </div>
      );

    case 'cat': {
      const mapped = FILES[arg] ?? FILES[`${arg}/`];
      if (!mapped) return <Muted>cat: {arg || '<file>'}: no such file — try ls</Muted>;
      return evaluate(mapped);
    }

    case 'sudo':
      if (arg === 'hire-me' || arg === 'hire me') {
        return (
          <div>
            <div className="text-muted">[sudo] password for recruiter: ••••••••</div>
            <div className="text-lime">✓ access granted</div>
            <div className="text-paper">
              Great choice. Let's talk → <Link href={`mailto:${personal.email}`}>{personal.email}</Link>
            </div>
          </div>
        );
      }
      return <Muted>nice try. (psst: sudo hire-me)</Muted>;

    case 'date':
      return <span className="text-muted">{new Date().toString()}</span>;

    case 'echo':
      return <span className="text-paper">{arg}</span>;

    case 'clear':
      return { clear: true };

    case 'exit':
      return <Muted>there's no exit — but you can scroll down ↓</Muted>;

    default:
      return (
        <span className="text-muted">
          command not found: <span className="text-paper">{cmd}</span> — type <span className="text-lime">help</span>
        </span>
      );
  }
}

export default function Terminal() {
  const [lines, setLines] = useState([]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState([]);
  const historyIndex = useRef(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const rootRef = useRef(null);

  const submit = (raw) => {
    const result = evaluate(raw);
    if (result && result.clear) {
      setLines([]);
    } else {
      setLines((prev) => [...prev, line('cmd', raw), ...(result ? [line('out', result)] : [])]);
    }
    if (raw.trim()) setHistory((h) => [raw, ...h].slice(0, 50));
    historyIndex.current = -1;
    setValue('');
  };

  // Type "whoami" by itself once the terminal is on screen.
  useEffect(() => {
    const timers = [];
    const intro = 'whoami';
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      [...intro].forEach((_, i) => {
        timers.push(setTimeout(() => setValue(intro.slice(0, i + 1)), 600 + i * 90));
      });
      timers.push(
        setTimeout(() => {
          setLines([
            line('cmd', intro),
            line('out', evaluate(intro)),
            line('out', <span className="text-dim">type <span className="text-lime">help</span> to see what else I know.</span>),
          ]);
          setValue('');
        }, 600 + intro.length * 90 + 350),
      );
    });
    io.observe(rootRef.current);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  // Keep the newest output in view.
  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines]);

  // "/" anywhere, or the navbar button, opens the terminal.
  useEffect(() => {
    const open = () => {
      rootRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      inputRef.current.focus({ preventScroll: true });
    };
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-terminal', open);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-terminal', open);
    };
  }, []);

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      submit(value);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(historyIndex.current + 1, history.length - 1);
      if (next >= 0) {
        historyIndex.current = next;
        setValue(history[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = historyIndex.current - 1;
      historyIndex.current = Math.max(next, -1);
      setValue(next >= 0 ? history[next] : '');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = COMMANDS.find((c) => value && c.startsWith(value.toLowerCase()));
      if (match) setValue(match);
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div ref={rootRef} className="w-full">
      <div
        className="overflow-hidden rounded-xl border border-line bg-ink-2/80 shadow-2xl shadow-black/60 backdrop-blur-md"
        onClick={() => inputRef.current.focus({ preventScroll: true })}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-dim" />
            <span className="h-2.5 w-2.5 rounded-full border border-dim" />
            <span className="h-2.5 w-2.5 rounded-full bg-lime/80" />
          </div>
          <span className="font-mono text-[11px] text-dim">yashika@portfolio: ~</span>
          <kbd className="hidden rounded border border-line px-1.5 font-mono text-[10px] text-dim sm:inline">/</kbd>
        </div>

        <div
          ref={bodyRef}
          className="thin-scroll h-[300px] overflow-y-auto px-4 py-3 font-mono text-[12.5px] leading-relaxed sm:h-[340px]"
          aria-live="polite"
        >
          {lines.map((l) =>
            l.kind === 'cmd' ? (
              <div key={l.id} className="mt-2 first:mt-0">
                <span className="text-lime">~ $</span> <span className="text-paper">{l.node}</span>
              </div>
            ) : (
              <div key={l.id} className="mt-1">{l.node}</div>
            ),
          )}
          <label className="mt-2 flex items-center gap-2">
            <span className="text-lime">~ $</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Terminal command"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              className="flex-1 bg-transparent text-paper caret-lime outline-none focus-visible:outline-none"
            />
          </label>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => submit(s)}
            className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted transition-colors hover:border-lime/60 hover:text-lime"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
