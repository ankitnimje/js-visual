'use client';
import {useEffect, useState} from 'react';
import {Button} from './ui/button';
import {ArrowRight, ArrowLeft, RotateCcw, Check, Bookmark} from 'lucide-react';
import {flashcards as allCards, interviews as allInterviews, quizzes as allQuizzes, type Flashcard, type InterviewQuestion, type QuizQuestion} from '@/lib/study';
import {lessons, storageKeys} from '@/lib/course';

export function useStored<T,>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, [key]);
  useEffect(() => {
    if (ready) try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [key, value, ready]);
  return [value, setValue] as const;
}

export function ExecutionContext() {
  return (
    <div className="panel">
      <div className="muted mb-4 text-center">EXECUTION CONTEXT · CONCEPTUAL MODEL</div>
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-border bg-background p-4">
          <h3 className="font-bold text-accent">Memory</h3>
          <small>Variable environment</small>
          <pre>a: 10<br />b: 20<br />sum: 30</pre>
          <span className="muted">Maintains bindings</span>
        </div>
        <div className="rounded-xl border border-border bg-background p-4">
          <h3 className="font-bold text-success">Code</h3>
          <small>Thread of execution</small>
          <pre>1. Assign a<br />2. Assign b<br />3. Add values</pre>
          <span className="muted">Executes instructions</span>
        </div>
      </div>
    </div>
  );
}

const lines = ['var a = 10;', 'var b = 20;', 'var sum = a + b;', 'console.log(sum);'];
const explanations = [
  'Bindings for var declarations are initialized to undefined before these statements execute.',
  'Assign 10 to a.',
  'Assign 20 to b.',
  'Read a and b, add them, and assign 30 to sum.',
  'Print 30 to the console.',
];

export function Simulator() {
  const [step, setStep] = useState(0);
  return (
    <div className="panel">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">Execution playground</h3>
        <span className="muted">Step {step} / 4</span>
      </div>
      <div className="h-1.5 bg-border rounded mt-4">
        <div className="h-1.5 bg-primary rounded transition-all" style={{width: `${step * 25}%`}} />
      </div>
      <div className="grid md:grid-cols-[1.4fr_1fr] gap-3 mt-4">
        <div className="bg-code rounded-xl p-3 font-mono text-sm overflow-x-auto border border-border">
          {lines.map((line, i) => (
            <div key={line} className={`whitespace-pre p-2 rounded ${step === i + 1 ? 'bg-primary/20 text-foreground' : 'text-muted'}`}>
              <span className="mr-3 text-muted">{i + 1}</span>{line}
            </div>
          ))}
        </div>
        <div className="border border-border rounded-xl p-3">
          <h4 className="text-accent text-sm mb-3">Memory</h4>
          {['a', 'b', 'sum'].map((k, i) => (
            <div key={k} className="flex justify-between font-mono text-xs py-2">
              <span>{k}</span>
              <span className={step > i ? 'text-success' : 'text-muted'}>{step > i ? [10, 20, 30][i] : 'undefined'}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-code rounded-xl p-3 mt-3 font-mono text-sm border border-border"><span className="muted">Console &gt; </span>{step === 4 ? '30' : '—'}</div>
      <div aria-live="polite" className="my-4 text-sm text-foreground/85">{explanations[step]}</div>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" aria-label="Reset simulator" onClick={() => setStep(0)}><RotateCcw size={16} /></Button>
        <Button variant="outline" disabled={!step} onClick={() => setStep((s) => s - 1)}><ArrowLeft size={16} /> Back</Button>
        <Button className="ml-auto" disabled={step === 4} onClick={() => setStep((s) => s + 1)}>Next step <ArrowRight size={16} /></Button>
      </div>
    </div>
  );
}

export function Timeline() {
  const [parallel, setParallel] = useState(false);
  return (
    <div className="panel">
      <div className="flex flex-wrap gap-2">
        <Button variant={!parallel ? 'default' : 'outline'} onClick={() => setParallel(false)}>One thread</Button>
        <Button variant={parallel ? 'default' : 'outline'} onClick={() => setParallel(true)}>Three threads</Button>
      </div>
      <div className="my-5 space-y-2">
        {(parallel ? [0, 1, 2] : [0]).map((t) => (
          <div key={t} className="flex items-center gap-2">
            <span className="text-xs w-16 shrink-0">Thread {t + 1}</span>
            <div className="flex flex-1 gap-1">
              {(parallel ? [t] : [0, 1, 2]).map((i) => (
                <div key={i} className={`w-1/3 rounded-lg p-2 text-xs text-center text-white ${['bg-blue-700', 'bg-violet-700', 'bg-emerald-700'][i]}`}>Task {String.fromCharCode(65 + i)}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="text-2xl font-bold">{parallel ? 2 : 6}s <span className="muted font-normal">illustrative completion time</span></div>
      <p className="!text-sm">Assumes independent two-second tasks and sufficient resources. This is a conceptual comparison, not a benchmark.</p>
    </div>
  );
}

export function Flashcards({lesson = 'ep-01', cards}: {lesson?: string; cards?: Flashcard[]}) {
  const deck = cards ?? allCards[lesson] ?? [];
  const keys = storageKeys(lesson);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [known, setKnown] = useStored<number[]>(keys.mastered, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const active = document.activeElement as HTMLElement | null;
      if (!active || active.dataset.flashcard !== lesson) return;
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        setFlip((value) => !value);
      }
      if (event.key === 'ArrowRight' && i < deck.length - 1) {
        event.preventDefault();
        setI((value) => value + 1);
        setFlip(false);
      }
      if (event.key === 'ArrowLeft' && i > 0) {
        event.preventDefault();
        setI((value) => value - 1);
        setFlip(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deck.length, i, lesson]);

  if (!deck.length) return null;
  return (
    <div className="panel">
      <div className="flex justify-between muted"><span>Card {i + 1} / {deck.length}</span><span>{known.length} mastered</span></div>
      <div className="mt-3 h-1.5 rounded-full bg-border overflow-hidden"><div className="h-full bg-primary" style={{width: `${((i + 1) / deck.length) * 100}%`}} /></div>
      <button
        data-flashcard={lesson}
        className="my-4 min-h-40 w-full rounded-2xl border border-border bg-background p-6 text-center hover:border-accent/40"
        onClick={() => setFlip(!flip)}
      >
        <span className="block text-xs text-accent mb-3">{flip ? 'ANSWER' : 'QUESTION'}</span>
        <span className="text-lg">{deck[i][flip ? 1 : 0]}</span>
        <span className="block muted mt-4">Click or press Enter to flip · arrows to move</span>
      </button>
      <div className="flex flex-wrap justify-between gap-2">
        <Button variant="outline" disabled={i === 0} onClick={() => { setI(i - 1); setFlip(false); }}>Previous</Button>
        <Button variant="outline" onClick={() => setKnown((k) => k.includes(i) ? k.filter((n) => n !== i) : [...k, i])}>{known.includes(i) ? '✓ Mastered' : 'Mark mastered'}</Button>
        <Button disabled={i === deck.length - 1} onClick={() => { setI(i + 1); setFlip(false); }}>Next</Button>
      </div>
    </div>
  );
}

export function Quiz({lesson = 'ep-01', questions}: {lesson?: string; questions?: QuizQuestion[]}) {
  const items = questions ?? allQuizzes[lesson] ?? [];
  const keys = storageKeys(lesson);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [best, setBest] = useStored(keys.best, 0);
  const score = items.filter((q, i) => answers[i] === q.a).length;
  if (!items.length) return null;
  const current = items[index];
  const chosen = answers[index];
  const revealed = !!checked[index];

  if (submitted) {
    return (
      <div className="panel">
        <div className="muted">Best score: {best}/{items.length}</div>
        <div className="text-2xl font-bold mt-3">Score: {score}/{items.length}</div>
        <p className="muted mt-2">{score === items.length ? 'Perfect run. You can explain every item in this lesson.' : 'Review the explanations, then try again while the ideas are fresh.'}</p>
        <div className="mt-4 space-y-3">
          {items.map((q, i) => (
            <div key={q.q} className="rounded-xl border border-border p-3">
              <div className="font-medium">{i + 1}. {q.q}</div>
              <div className={`text-sm mt-1 ${answers[i] === q.a ? 'text-success' : 'text-accent'}`}>Your answer: {q.o[answers[i]]}</div>
              <div className="muted mt-1">{q.why}</div>
            </div>
          ))}
        </div>
        <Button className="mt-4" variant="outline" onClick={() => { setAnswers({}); setChecked({}); setSubmitted(false); setIndex(0); }}>Retake quiz</Button>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="flex justify-between muted"><span>Question {index + 1} / {items.length}</span><span>Best score: {best}/{items.length}</span></div>
      <div className="mt-3 flex gap-1" aria-hidden="true">
        {items.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${answers[i] !== undefined ? 'bg-primary' : 'bg-border'}`} />)}
      </div>
      <fieldset className="mt-5">
        <legend className="font-medium text-lg">{current.q}</legend>
        {current.o.map((option, j) => (
          <label key={option} className={`flex gap-3 items-center rounded-xl p-3 my-2 border cursor-pointer ${
            revealed && j === current.a ? 'border-success bg-success/10' :
            revealed && chosen === j ? 'border-accent bg-primary/10' :
            chosen === j ? 'border-primary bg-primary/10' : 'border-border hover:bg-background'
          }`}>
            <input type="radio" name={`${lesson}-q${index}`} checked={chosen === j} disabled={revealed} onChange={() => setAnswers((a) => ({...a, [index]: j}))} />
            {option}
          </label>
        ))}
      </fieldset>
      {revealed ? (
        <div aria-live="polite" className={`rounded-xl p-3 text-sm ${chosen === current.a ? 'bg-success/15 text-success' : 'border border-border'}`}>
          <div className="font-semibold">{chosen === current.a ? 'Correct.' : 'Not quite.'}</div>
          <p className="!my-2 text-foreground/85">{current.why}</p>
        </div>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="outline" disabled={index === 0} onClick={() => setIndex((value) => value - 1)}>Back</Button>
        {!revealed ? (
          <Button className="ml-auto" disabled={chosen === undefined} onClick={() => setChecked((value) => ({...value, [index]: true}))}>Check answer</Button>
        ) : index < items.length - 1 ? (
          <Button className="ml-auto" onClick={() => setIndex((value) => value + 1)}>Next question</Button>
        ) : (
          <Button className="ml-auto" disabled={Object.keys(checked).length !== items.length} onClick={() => { setSubmitted(true); setBest((b) => Math.max(b, score)); }}>See results</Button>
        )}
      </div>
    </div>
  );
}

export function InterviewQuestions({lesson = 'ep-01', questions}: {lesson?: string; questions?: InterviewQuestion[]}) {
  const items = questions ?? allInterviews[lesson] ?? [];
  const [open, setOpen] = useState<Record<number, boolean>>({});
  if (!items.length) return null;
  return (
    <div className="panel">
      <p className="muted !mt-0">Answer out loud first, then reveal a sample explanation. These are original practice prompts, not a transcript of the videos.</p>
      <div className="mt-4 space-y-3">
        {items.map((item, i) => {
          const revealed = !!open[i];
          return (
            <div key={item.q} className="rounded-xl border border-border p-4">
              <div className="text-xs uppercase tracking-widest text-accent">Question {i + 1}</div>
              <div className="font-medium mt-2">{item.q}</div>
              {revealed ? <p className="!my-3 text-foreground/85">{item.a}</p> : null}
              <Button className="mt-3" variant="outline" aria-expanded={revealed} onClick={() => setOpen((value) => ({...value, [i]: !revealed}))}>
                {revealed ? 'Hide answer' : 'Show answer'}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LessonActions({lesson = 'ep-01'}: {lesson?: string}) {
  const keys = storageKeys(lesson);
  const [done, setDone] = useStored(keys.complete, false);
  const [saved, setSaved] = useStored(keys.bookmark, false);
  return (
    <div className="flex flex-wrap gap-2 my-5">
      <Button onClick={() => setDone(!done)}><Check size={16} />{done ? 'Completed' : 'Mark complete'}</Button>
      <Button variant="outline" onClick={() => setSaved(!saved)}><Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Bookmarked' : 'Bookmark'}</Button>
    </div>
  );
}

export function CourseProgress() {
  const [done, setDone] = useState(0);
  const [saved, setSaved] = useState(0);
  useEffect(() => {
    let complete = 0, bookmarks = 0;
    for (const lesson of lessons) {
      const keys = storageKeys(lesson.id);
      try { if (JSON.parse(localStorage.getItem(keys.complete) ?? 'false')) complete++; } catch {}
      try { if (JSON.parse(localStorage.getItem(keys.bookmark) ?? 'false')) bookmarks++; } catch {}
    }
    setDone(complete);
    setSaved(bookmarks);
  }, []);
  const pct = Math.round((done / lessons.length) * 100);
  return (
    <div>
      <div className="flex justify-between text-sm text-muted mb-2">
        <span>{done} of {lessons.length} lessons complete · {saved} bookmarked</span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 rounded-full bg-border overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full bg-primary" style={{width: `${pct}%`}} />
      </div>
    </div>
  );
}
