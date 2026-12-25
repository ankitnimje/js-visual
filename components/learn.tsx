'use client';
import {useEffect, useMemo, useState} from 'react';
import Link from 'next/link';
import {usePathname, useRouter} from 'next/navigation';
import {Check, ChevronLeft, ChevronRight, Copy, Keyboard, Search} from 'lucide-react';
import {Button} from './ui/button';
import {useTheme} from './theme';
import {lessonHref, lessonNeighbors, lessons, sectionId, storageKeys, type Lesson} from '@/lib/course';

export function ReadingProgress() {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setValue(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="fixed top-16 left-0 right-0 z-30 h-1 bg-border/60" aria-hidden="true">
      <div className="h-1 bg-primary transition-[width]" style={{width: `${value}%`}} />
    </div>
  );
}

export function StudyPath() {
  const steps = [
    ['1', 'Watch', 'Open the original lesson'],
    ['2', 'Predict', 'Guess before you run code'],
    ['3', 'Step', 'Use the simulator'],
    ['4', 'Check', 'Cards, quiz, interview, then complete'],
  ];
  return (
    <ol className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(([n, title, detail]) => (
        <li key={n} className="rounded-2xl border border-border bg-card px-3 py-3">
          <div className="text-xs uppercase tracking-widest text-accent">Step {n}</div>
          <div className="font-semibold mt-1">{title}</div>
          <div className="muted mt-1">{detail}</div>
        </li>
      ))}
    </ol>
  );
}

export function LessonToc({sections}: {sections: string[]}) {
  const [active, setActive] = useState(sections[0] ?? '');
  useEffect(() => {
    const nodes = sections.map((section) => document.getElementById(sectionId(section))).filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          const match = sections.find((section) => sectionId(section) === visible.target.id);
          if (match) setActive(match);
        }
      },
      {rootMargin: '-20% 0px -65% 0px', threshold: [0.2, 0.6]},
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sections]);
  const links = sections.map((section) => (
    <a
      key={section}
      href={`#${sectionId(section)}`}
      className={`block py-2 !no-underline ${active === section ? '!text-accent font-medium' : '!text-muted hover:!text-foreground'}`}
    >
      {section}
    </a>
  ));
  return (
    <>
      <details className="lg:hidden panel">
        <summary className="cursor-pointer font-semibold">In this lesson</summary>
        <div className="mt-3 text-sm">{links}</div>
      </details>
      <aside className="hidden lg:block sticky top-20 self-start p-5 text-sm">
        <div className="text-xs uppercase tracking-widest text-muted mb-4">In this lesson</div>
        {links}
      </aside>
    </>
  );
}

export function LessonPager({slug}: {slug: string}) {
  const {prev, next, index} = lessonNeighbors(slug);
  return (
    <nav className="mt-10 grid gap-3 sm:grid-cols-2" aria-label="Lesson pagination">
      {prev ? (
        <Link href={lessonHref(prev.slug)} className="panel !my-0 !no-underline hover:border-accent/50">
          <div className="muted flex items-center gap-1"><ChevronLeft size={14} /> Previous</div>
          <div className="font-semibold mt-1 text-foreground">{prev.number} · {prev.shortTitle}</div>
        </Link>
      ) : <div />}
      {next ? (
        <Link href={lessonHref(next.slug)} className="panel !my-0 !no-underline hover:border-accent/50 sm:text-right">
          <div className="muted flex items-center gap-1 sm:justify-end">Next <ChevronRight size={14} /></div>
          <div className="font-semibold mt-1 text-foreground">{next.number} · {next.shortTitle}</div>
        </Link>
      ) : (
        <div className="panel !my-0">
          <div className="muted">Course complete path</div>
          <div className="font-semibold mt-1">You reached the last lesson</div>
        </div>
      )}
      <p className="sm:col-span-2 muted">Lesson {index + 1} of {lessons.length}. Use [ and ] to move between lessons.</p>
    </nav>
  );
}

export function RememberVisit({slug}: {slug: string}) {
  useEffect(() => {
    localStorage.setItem('jsv-last-lesson', slug);
  }, [slug]);
  return null;
}

export function ContinueLearning() {
  const [slug, setSlug] = useState<string | null>(null);
  useEffect(() => {
    setSlug(localStorage.getItem('jsv-last-lesson'));
  }, []);
  const lesson = lessons.find((item) => item.slug === slug) ?? lessons[0];
  return (
    <Link href={lessonHref(lesson.slug)} className="panel !my-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 !no-underline hover:border-accent/50">
      <div>
        <div className="text-xs uppercase tracking-widest text-accent">Continue learning</div>
        <div className="font-semibold text-foreground mt-1">{lesson.number} · {lesson.title}</div>
        <p className="muted mt-1">{lesson.summary}</p>
      </div>
      <span className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Resume <ChevronRight size={16} /></span>
    </Link>
  );
}

export function CourseCatalog() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'todo' | 'saved'>('all');
  const [state, setState] = useState<Record<string, {done: boolean; saved: boolean}>>({});

  useEffect(() => {
    const next: Record<string, {done: boolean; saved: boolean}> = {};
    for (const lesson of lessons) {
      const keys = storageKeys(lesson.id);
      let done = false;
      let saved = false;
      try { done = JSON.parse(localStorage.getItem(keys.complete) ?? 'false'); } catch {}
      try { saved = JSON.parse(localStorage.getItem(keys.bookmark) ?? 'false'); } catch {}
      next[lesson.id] = {done, saved};
    }
    setState(next);
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lessons.filter((lesson) => {
      const matches = !q || `${lesson.title} ${lesson.summary} ${lesson.shortTitle}`.toLowerCase().includes(q);
      const status = state[lesson.id];
      if (filter === 'todo' && status?.done) return false;
      if (filter === 'saved' && !status?.saved) return false;
      return matches;
    });
  }, [query, filter, state]);

  return (
    <div className="mt-8">
      <div className="flex flex-col sm:flex-row gap-3">
        <label className="relative flex-1">
          <span className="sr-only">Search lessons</span>
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            id="lesson-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search lessons  ·  press /"
            className="w-full rounded-xl border border-border bg-card py-2.5 pl-9 pr-3 text-sm"
          />
        </label>
        <div className="flex gap-2">
          {(['all', 'todo', 'saved'] as const).map((item) => (
            <Button key={item} variant={filter === item ? 'default' : 'outline'} onClick={() => setFilter(item)}>
              {item === 'all' ? 'All' : item === 'todo' ? 'To do' : 'Saved'}
            </Button>
          ))}
        </div>
      </div>
      <div className="mt-5 space-y-3">
        {visible.map((lesson) => (
          <LessonCard key={lesson.slug} lesson={lesson} done={!!state[lesson.id]?.done} saved={!!state[lesson.id]?.saved} />
        ))}
        {!visible.length ? <p className="muted">No lessons match that search.</p> : null}
      </div>
    </div>
  );
}

function LessonCard({lesson, done, saved}: {lesson: Lesson; done: boolean; saved: boolean}) {
  return (
    <Link href={lessonHref(lesson.slug)} className="block panel !my-0 !no-underline hover:border-accent/50">
      <div className="flex items-start justify-between gap-3">
        <div className="text-xs uppercase tracking-widest text-accent">{lesson.number} · {lesson.kind === 'bonus' ? 'Bonus review' : lesson.kind === 'intro' ? 'Intro' : 'Episode'}</div>
        <div className="flex gap-2 text-xs text-muted">
          {done ? <span className="inline-flex items-center gap-1 text-success"><Check size={14} /> Done</span> : null}
          {saved ? <span>Saved</span> : null}
        </div>
      </div>
      <h2 className="text-xl font-semibold text-foreground mt-2">{lesson.title}</h2>
      <p className="text-muted mt-2">{lesson.summary}</p>
    </Link>
  );
}

export function Callout({title = 'Key idea', children}: {title?: string; children: React.ReactNode}) {
  return (
    <aside className="my-5 rounded-2xl border border-accent/30 bg-primary/10 p-4">
      <div className="text-xs uppercase tracking-widest text-accent mb-2">{title}</div>
      <div className="text-foreground/90 leading-7">{children}</div>
    </aside>
  );
}

export function Predict({prompt, answer, explanation}: {prompt: string; answer: string; explanation: string}) {
  const [guess, setGuess] = useState('');
  const [revealed, setRevealed] = useState(false);
  const normalized = guess.trim().toLowerCase().replace(/\s+/g, ' ');
  const expected = answer.trim().toLowerCase().replace(/\s+/g, ' ');
  const correct = revealed && normalized === expected;
  return (
    <div className="panel">
      <div className="text-xs uppercase tracking-widest text-accent mb-2">Predict the output</div>
      <p className="!mt-0">{prompt}</p>
      <label className="block mt-3 text-sm">
        Your prediction
        <input
          value={guess}
          onChange={(event) => setGuess(event.target.value)}
          className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-2"
          placeholder="Type what you think will print"
          onKeyDown={(event) => {
            if (event.key === 'Enter' && guess.trim()) setRevealed(true);
          }}
        />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button onClick={() => setRevealed(true)} disabled={!guess.trim() || revealed}>Check prediction</Button>
        <Button variant="outline" onClick={() => { setGuess(''); setRevealed(false); }}>Reset</Button>
      </div>
      {revealed ? (
        <div aria-live="polite" className={`mt-4 rounded-xl p-3 text-sm ${correct ? 'bg-success/15 text-success' : 'bg-background border border-border'}`}>
          <div className="font-semibold">{correct ? 'Nice, that matches.' : `The lesson result is ${answer}.`}</div>
          <p className="!my-2">{explanation}</p>
        </div>
      ) : null}
    </div>
  );
}

export function CodeBlock({children}: {children?: React.ReactNode}) {
  const [copied, setCopied] = useState(false);
  const text = extractText(children);
  return (
    <div className="relative my-4">
      <button
        type="button"
        className="absolute right-3 top-3 rounded-lg border border-border bg-card px-2 py-1 text-xs text-muted hover:text-foreground"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
          } catch {
            const area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.left = '-9999px';
            document.body.appendChild(area);
            area.select();
            document.execCommand('copy');
            area.remove();
          }
          setCopied(true);
          setTimeout(() => setCopied(false), 1200);
        }}
      >
        <span className="inline-flex items-center gap-1"><Copy size={12} /> {copied ? 'Copied' : 'Copy'}</span>
      </button>
      <pre className="!my-0 pr-20">{children}</pre>
    </div>
  );
}

function extractText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractText).join('');
  if (node && typeof node === 'object' && 'props' in node) return extractText((node as {props: {children?: React.ReactNode}}).props.children);
  return '';
}

export function ShortcutHelp() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const {mode, setMode} = useTheme();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (event.key === '?' && !typing) {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === 'Escape') setOpen(false);
      if (typing) return;
      if (event.key === '/') {
        event.preventDefault();
        document.getElementById('lesson-search')?.focus();
      }
      if (event.key === 't') {
        setMode(mode === 'dark' ? 'light' : mode === 'light' ? 'system' : 'dark');
      }
      const slug = pathname.startsWith('/lessons/') ? pathname.split('/')[2] : '';
      const neighbors = slug ? lessonNeighbors(slug) : null;
      if (event.key === '[' && neighbors?.prev) router.push(lessonHref(neighbors.prev.slug));
      if (event.key === ']' && neighbors?.next) router.push(lessonHref(neighbors.next.slug));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, pathname, router, setMode]);

  return (
    <>
      <button type="button" className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-xs text-muted hover:text-foreground" onClick={() => setOpen(true)}>
        <Keyboard size={14} /> Shortcuts
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={() => setOpen(false)}>
          <div className="panel !my-0 w-full max-w-md" role="dialog" aria-modal="true" aria-labelledby="shortcut-title" onClick={(event) => event.stopPropagation()}>
            <h2 id="shortcut-title" className="text-lg font-semibold">Keyboard shortcuts</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li><kbd className="text-foreground">/</kbd> search lessons</li>
              <li><kbd className="text-foreground">[</kbd> previous lesson</li>
              <li><kbd className="text-foreground">]</kbd> next lesson</li>
              <li><kbd className="text-foreground">t</kbd> cycle theme</li>
              <li><kbd className="text-foreground">?</kbd> toggle this help</li>
            </ul>
            <Button className="mt-4" variant="outline" onClick={() => setOpen(false)}>Close</Button>
          </div>
        </div>
      ) : null}
    </>
  );
}
