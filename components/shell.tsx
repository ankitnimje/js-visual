'use client';
import {useEffect, useState} from 'react';
import Link from 'next/link';
import {BookOpen, Check, Code2} from 'lucide-react';
import {lessons, lessonHref, storageKeys} from '@/lib/course';
import {ShortcutHelp} from './learn';
import {ThemeToggle} from './theme';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="max-w-[1500px] mx-auto flex items-center justify-between gap-3 px-5 h-16">
        <Link href="/" className="flex items-center gap-3 !no-underline">
          <span className="bg-primary text-primary-foreground rounded-xl p-2"><Code2 size={22} /></span>
          <span className="text-xl font-bold text-foreground">JS <span className="text-accent">Visual</span></span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="muted hidden md:block">Interactive frontend learning</span>
          <ShortcutHelp />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export function CourseNav({current}: {current?: string}) {
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const next: Record<string, boolean> = {};
    for (const lesson of lessons) {
      try { next[lesson.id] = JSON.parse(localStorage.getItem(storageKeys(lesson.id).complete) ?? 'false'); }
      catch { next[lesson.id] = false; }
    }
    setDone(next);
  }, [current]);
  const currentLesson = lessons.find((lesson) => lesson.slug === current);
  const completed = Object.values(done).filter(Boolean).length;
  const nav = (
    <nav className="mt-5 space-y-1" aria-label="Course lessons">
      {lessons.map((lesson) => {
        const active = lesson.slug === current;
        return (
          <Link
            key={lesson.slug}
            href={lessonHref(lesson.slug)}
            className={`block rounded-xl px-3 py-2 !no-underline ${active ? 'bg-primary/15 border border-primary/30 text-accent' : 'text-foreground/80 hover:bg-card'}`}
          >
            <span className="flex items-start justify-between gap-2 text-sm">
              <span>{lesson.number} · {lesson.shortTitle}</span>
              {done[lesson.id] ? <Check size={14} className="mt-1 shrink-0 text-success" /> : null}
            </span>
          </Link>
        );
      })}
    </nav>
  );
  return (
    <aside className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:border-r border-border p-5">
      <div className="text-xs uppercase tracking-widest text-muted mb-4">Course / Season 1</div>
      <h2 className="font-semibold flex items-center gap-2"><BookOpen size={17} /> Namaste JavaScript</h2>
      <div className="mt-3 h-1.5 rounded-full bg-border overflow-hidden" aria-hidden="true">
        <div className="h-full bg-primary" style={{width: `${(completed / lessons.length) * 100}%`}} />
      </div>
      <p className="muted mt-2">{completed} / {lessons.length} complete</p>
      <details className="mt-4 lg:hidden">
        <summary className="cursor-pointer text-sm text-accent">{currentLesson ? `${currentLesson.number} · ${currentLesson.shortTitle}` : 'All lessons'}</summary>
        {nav}
      </details>
      <div className="hidden lg:block">{nav}</div>
    </aside>
  );
}
