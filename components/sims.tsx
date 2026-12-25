'use client';
import {useState} from 'react';
import {Button} from './ui/button';
import {ArrowLeft, ArrowRight, RotateCcw} from 'lucide-react';

export type SimStep = {
  line?: number;
  stack?: string[];
  memory?: [string, string][];
  extraLabel?: string;
  extra?: [string, string][];
  output?: string;
  note: string;
};

export function CodeStepper({title, lines, steps}: {title: string; lines: string[]; steps: SimStep[]}) {
  const [step, setStep] = useState(0);
  const current = steps[step];
  return (
    <div className="panel">
      <div className="flex justify-between items-center gap-3">
        <h3 className="font-semibold">{title}</h3>
        <span className="muted">Step {step} / {steps.length - 1}</span>
      </div>
      <div className="h-1.5 bg-border rounded mt-4">
        <div className="h-1.5 bg-primary rounded transition-all" style={{width: `${(step / Math.max(steps.length - 1, 1)) * 100}%`}} />
      </div>
      <div className="grid md:grid-cols-[1.4fr_1fr] gap-3 mt-4">
        <div className="bg-code rounded-xl p-3 font-mono text-sm overflow-x-auto border border-border">
          {lines.map((line, i) => (
            <div key={`${line}-${i}`} className={`whitespace-pre p-2 rounded ${current.line === i ? 'bg-primary/20 text-foreground' : 'text-muted'}`}>
              <span className="mr-3 text-muted">{i + 1}</span>{line}
            </div>
          ))}
        </div>
        <div className="space-y-3">
          {current.stack ? (
            <div className="border border-border rounded-xl p-3">
              <h4 className="text-accent text-sm mb-3">Call stack</h4>
              {current.stack.length ? current.stack.map((frame, i) => (
                <div key={`${frame}-${i}`} className={`font-mono text-xs py-2 px-2 rounded-lg mb-1 ${i === current.stack!.length - 1 ? 'bg-primary/20 text-foreground' : 'bg-background text-muted'}`}>{frame}</div>
              )) : <div className="muted">Empty</div>}
            </div>
          ) : null}
          {current.memory ? (
            <div className="border border-border rounded-xl p-3">
              <h4 className="text-accent text-sm mb-3">Memory</h4>
              {current.memory.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 font-mono text-xs py-2">
                  <span>{k}</span><span className="text-success text-right">{v}</span>
                </div>
              ))}
            </div>
          ) : null}
          {current.extra ? (
            <div className="border border-border rounded-xl p-3">
              <h4 className="text-accent text-sm mb-3">{current.extraLabel ?? 'State'}</h4>
              {current.extra.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 font-mono text-xs py-2">
                  <span>{k}</span><span className="text-success text-right">{v}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      <div className="bg-code rounded-xl p-3 mt-3 font-mono text-sm border border-border"><span className="muted">Console &gt; </span>{current.output ?? '—'}</div>
      <div aria-live="polite" className="my-4 text-sm text-foreground/85">{current.note}</div>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" aria-label="Reset simulator" onClick={() => setStep(0)}><RotateCcw size={16} /></Button>
        <Button variant="outline" disabled={!step} onClick={() => setStep((s) => s - 1)}><ArrowLeft size={16} /> Back</Button>
        <Button className="ml-auto" disabled={step === steps.length - 1} onClick={() => setStep((s) => s + 1)}>Next step <ArrowRight size={16} /></Button>
      </div>
    </div>
  );
}

const eventLoopSteps = [
  {stack: ['script'], web: 'idle', micro: '—', task: '—', output: '—', note: 'The script starts on the call stack.'},
  {stack: ['script'], web: 'idle', micro: '—', task: '—', output: 'Start', note: 'console.log("Start") runs immediately.'},
  {stack: ['script'], web: 'timer 0ms', micro: '—', task: '—', output: 'Start', note: 'setTimeout hands the callback to the timer Web API.'},
  {stack: ['script'], web: 'idle', micro: 'promise then', task: 'timer cb', output: 'Start', note: 'The timer finishes and queues a task. Promise.resolve().then queues a microtask.'},
  {stack: ['script'], web: 'idle', micro: 'promise then', task: 'timer cb', output: 'Start End', note: 'console.log("End") is still synchronous, so it runs before any queued job.'},
  {stack: [], web: 'idle', micro: 'promise then', task: 'timer cb', output: 'Start End', note: 'The script finishes and the stack is empty. The event loop checks microtasks first.'},
  {stack: ['promise then'], web: 'idle', micro: '—', task: 'timer cb', output: 'Start End Promise', note: 'The microtask runs and prints Promise.'},
  {stack: [], web: 'idle', micro: '—', task: 'timer cb', output: 'Start End Promise', note: 'Microtasks are done. The event loop can take the timer task.'},
  {stack: ['timer cb'], web: 'idle', micro: '—', task: '—', output: 'Start End Promise Timer', note: 'The timer callback runs last in this example.'},
];

export function EventLoopSim() {
  const [step, setStep] = useState(0);
  const current = eventLoopSteps[step];
  return (
    <div className="panel">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">Event loop playground</h3>
        <span className="muted">Step {step} / {eventLoopSteps.length - 1}</span>
      </div>
      <pre className="mt-4">{`console.log('Start');
setTimeout(() => console.log('Timer'), 0);
Promise.resolve().then(() => console.log('Promise'));
console.log('End');`}</pre>
      <div className="grid sm:grid-cols-2 gap-3 mt-4">
        {[['Call stack', current.stack.join(' → ') || 'Empty'], ['Web APIs', current.web], ['Microtask queue', current.micro], ['Callback queue', current.task]].map(([label, value]) => (
          <div key={label} className="border border-border rounded-xl p-3">
            <div className="text-xs uppercase tracking-widest text-muted mb-2">{label}</div>
            <div className="font-mono text-sm text-success">{value}</div>
          </div>
        ))}
      </div>
      <div className="bg-code rounded-xl p-3 mt-3 font-mono text-sm border border-border"><span className="muted">Console &gt; </span>{current.output}</div>
      <div aria-live="polite" className="my-4 text-sm text-foreground/85">{current.note}</div>
      <p className="!text-sm">This is a teaching model of browser scheduling, not a profiler.</p>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" aria-label="Reset event loop" onClick={() => setStep(0)}><RotateCcw size={16} /></Button>
        <Button variant="outline" disabled={!step} onClick={() => setStep((s) => s - 1)}><ArrowLeft size={16} /> Back</Button>
        <Button className="ml-auto" disabled={step === eventLoopSteps.length - 1} onClick={() => setStep((s) => s + 1)}>Next step <ArrowRight size={16} /></Button>
      </div>
    </div>
  );
}

const nums = [1, 2, 3, 4];

export function ArrayMethodsSim() {
  const [mode, setMode] = useState<'map' | 'filter' | 'reduce'>('map');
  const mapped = nums.map((n) => n * 2);
  const filtered = nums.filter((n) => n % 2 === 0);
  const reduced = nums.reduce((acc, n) => acc + n, 0);
  const result = mode === 'map' ? `[${mapped.join(', ')}]` : mode === 'filter' ? `[${filtered.join(', ')}]` : String(reduced);
  const note = mode === 'map'
    ? 'map visits every item and returns a new array of doubled values. The original array stays [1, 2, 3, 4].'
    : mode === 'filter'
      ? 'filter keeps items whose callback is truthy. Even numbers remain, and the original array is unchanged.'
      : 'reduce folds the list into one value. Here the accumulator starts at 0 and adds each number.';
  return (
    <div className="panel">
      <h3 className="font-semibold">Array methods playground</h3>
      <div className="flex flex-wrap gap-2 mt-4">
        {(['map', 'filter', 'reduce'] as const).map((name) => (
          <Button key={name} variant={mode === name ? 'default' : 'outline'} onClick={() => setMode(name)}>{name}</Button>
        ))}
      </div>
      <div className="grid sm:grid-cols-3 gap-3 mt-4">
        <div className="border border-border rounded-xl p-3"><div className="muted mb-2">Input</div><div className="font-mono">[{nums.join(', ')}]</div></div>
        <div className="border border-border rounded-xl p-3"><div className="muted mb-2">Callback</div><div className="font-mono text-sm">{mode === 'map' ? 'n => n * 2' : mode === 'filter' ? 'n => n % 2 === 0' : '(acc, n) => acc + n'}</div></div>
        <div className="border border-border rounded-xl p-3"><div className="muted mb-2">Result</div><div className="font-mono text-success">{result}</div></div>
      </div>
      <p className="!text-sm mt-4">{note}</p>
    </div>
  );
}

export function ScopeLookup() {
  const [name, setName] = useState<'c' | 'b' | 'a' | 'z'>('c');
  const chain = [
    {scope: 'inner()', local: name === 'c' ? 'found c = 30' : 'c is not here'},
    {scope: 'outer()', local: name === 'b' || name === 'c' ? (name === 'b' ? 'found b = 20' : 'c is not here') : 'looking outward'},
    {scope: 'global', local: name === 'z' ? 'not defined' : name === 'a' ? 'found a = 10' : name === 'b' ? 'already found' : 'already found'},
  ];
  const result = name === 'z' ? 'ReferenceError: z is not defined' : name === 'a' ? '10' : name === 'b' ? '20' : '30';
  return (
    <div className="panel">
      <h3 className="font-semibold">Scope chain lookup</h3>
      <pre className="mt-4">{`var a = 10;
function outer() {
  var b = 20;
  function inner() {
    var c = 30;
    console.log(/* choose a name */);
  }
  inner();
}
outer();`}</pre>
      <div className="flex flex-wrap gap-2 mt-2">
        {(['c', 'b', 'a', 'z'] as const).map((item) => (
          <Button key={item} variant={name === item ? 'default' : 'outline'} onClick={() => setName(item)}>Look up {item}</Button>
        ))}
      </div>
      <div className="mt-4 space-y-2">
        {chain.map((row) => (
          <div key={row.scope} className="flex justify-between gap-3 border border-border rounded-xl p-3 text-sm">
            <span>{row.scope}</span><span className="text-muted">{row.local}</span>
          </div>
        ))}
      </div>
      <div className="bg-code rounded-xl p-3 mt-3 font-mono text-sm border border-border"><span className="muted">Result &gt; </span>{result}</div>
    </div>
  );
}

export function TimerTrustSim() {
  const [blocked, setBlocked] = useState(false);
  return (
    <div className="panel">
      <h3 className="font-semibold">Timer delay versus actual start</h3>
      <div className="flex flex-wrap gap-2 mt-4">
        <Button variant={!blocked ? 'default' : 'outline'} onClick={() => setBlocked(false)}>Idle stack</Button>
        <Button variant={blocked ? 'default' : 'outline'} onClick={() => setBlocked(true)}>Busy for 3s</Button>
      </div>
      <div className="grid sm:grid-cols-3 gap-3 mt-4 text-sm">
        <div className="border border-border rounded-xl p-3"><div className="muted">Requested delay</div><div className="text-xl font-bold mt-1">1000 ms</div></div>
        <div className="border border-border rounded-xl p-3"><div className="muted">Main thread</div><div className="text-xl font-bold mt-1">{blocked ? 'Busy 3000 ms' : 'Free'}</div></div>
        <div className="border border-border rounded-xl p-3"><div className="muted">Illustrative start</div><div className="text-xl font-bold mt-1">{blocked ? '~3000 ms' : '~1000 ms'}</div></div>
      </div>
      <p className="!text-sm mt-4">{blocked ? 'The timer can expire while the stack is busy. The callback still waits until synchronous work finishes, so it starts late.' : 'If the stack is free when the delay ends, the callback can run soon after 1000 ms. Other queued work can still add a small wait.'}</p>
    </div>
  );
}
