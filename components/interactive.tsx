'use client';
import {useState,useEffect} from 'react';
import {Button} from './ui/button';
import {ArrowRight,ArrowLeft,RotateCcw,Check,Bookmark} from 'lucide-react';
import {flashcards as allCards, quizzes as allQuizzes, type Flashcard, type QuizQuestion} from '@/lib/study';
import {lessons, storageKeys} from '@/lib/course';

export function useStored<T,>(key:string,initial:T){const [value,setValue]=useState<T>(initial);const [ready,setReady]=useState(false);useEffect(()=>{try{const raw=localStorage.getItem(key);if(raw!==null)setValue(JSON.parse(raw));}catch{}setReady(true)},[key]);useEffect(()=>{if(ready)try{localStorage.setItem(key,JSON.stringify(value))}catch{}},[key,value,ready]);return [value,setValue] as const;}

export function ExecutionContext(){return <div className="panel"><div className="muted mb-4 text-center">EXECUTION CONTEXT · CONCEPTUAL MODEL</div><div className="grid sm:grid-cols-2 gap-3"><div className="rounded-lg border border-blue-800 bg-blue-950/40 p-4"><h3 className="font-bold text-blue-300">Memory</h3><small>Variable environment</small><pre>a: 10<br/>b: 20<br/>sum: 30</pre><span className="muted">Maintains bindings</span></div><div className="rounded-lg border border-emerald-800 bg-emerald-950/40 p-4"><h3 className="font-bold text-emerald-300">Code</h3><small>Thread of execution</small><pre>1. Assign a<br/>2. Assign b<br/>3. Add values</pre><span className="muted">Executes instructions</span></div></div></div>}
const lines=['var a = 10;','var b = 20;','var sum = a + b;','console.log(sum);'];const explanations=['Bindings for var declarations are initialized to undefined before these statements execute.','Assign 10 to a.','Assign 20 to b.','Read a and b, add them, and assign 30 to sum.','Print 30 to the console.'];
export function Simulator(){const [step,setStep]=useState(0);return <div className="panel"><div className="flex justify-between items-center"><h3 className="font-semibold">Execution playground</h3><span className="muted">Step {step} / 4</span></div><div className="h-1 bg-zinc-700 rounded mt-4"><div className="h-1 bg-primary rounded transition-all" style={{width:`${step*25}%`}}/></div><div className="grid md:grid-cols-[1.4fr_1fr] gap-3 mt-4"><div className="bg-black/30 rounded-lg p-3 font-mono text-sm overflow-x-auto">{lines.map((line,i)=><div key={line} className={`whitespace-pre p-2 rounded ${step===i+1?'bg-emerald-900/60 text-emerald-200':'text-zinc-400'}`}><span className="mr-3 text-zinc-500">{i+1}</span>{line}</div>)}</div><div className="border border-border rounded-lg p-3"><h4 className="text-blue-300 text-sm mb-3">Memory</h4>{['a','b','sum'].map((k,i)=><div key={k} className="flex justify-between font-mono text-xs py-2"><span>{k}</span><span className={step>i?'text-emerald-300':'text-zinc-400'}>{step>i?[10,20,30][i]:'undefined'}</span></div>)}</div></div><div className="bg-black/30 rounded p-3 mt-3 font-mono text-sm"><span className="muted">Console &gt; </span>{step===4?'30':'—'}</div><div aria-live="polite" className="my-4 text-sm text-zinc-300">{explanations[step]}</div><div className="flex flex-wrap gap-2"><Button variant="outline" aria-label="Reset simulator" onClick={()=>setStep(0)}><RotateCcw size={16}/></Button><Button variant="outline" disabled={!step} onClick={()=>setStep(s=>s-1)}><ArrowLeft size={16}/> Back</Button><Button className="ml-auto" disabled={step===4} onClick={()=>setStep(s=>s+1)}>Next step <ArrowRight size={16}/></Button></div></div>}
export function Timeline(){const [parallel,setParallel]=useState(false);return <div className="panel"><div className="flex flex-wrap gap-2"><Button variant={!parallel?'default':'outline'} onClick={()=>setParallel(false)}>One thread</Button><Button variant={parallel?'default':'outline'} onClick={()=>setParallel(true)}>Three threads</Button></div><div className="my-5 space-y-2">{(parallel?[0,1,2]:[0]).map(t=><div key={t} className="flex items-center gap-2"><span className="text-xs w-16 shrink-0">Thread {t+1}</span><div className="flex flex-1 gap-1">{(parallel?[t]:[0,1,2]).map(i=><div key={i} className={`w-1/3 rounded p-2 text-xs text-center ${['bg-blue-700','bg-violet-700','bg-emerald-700'][i]}`}>Task {String.fromCharCode(65+i)}</div>)}</div></div>)}</div><div className="text-2xl font-bold">{parallel?2:6}s <span className="muted font-normal">illustrative completion time</span></div><p className="!text-sm">Assumes independent two-second tasks and sufficient resources. This is a conceptual comparison, not a benchmark.</p></div>}

export function Flashcards({lesson='ep-01', cards}:{lesson?:string; cards?:Flashcard[]}){
  const deck=cards ?? allCards[lesson] ?? [];
  const keys=storageKeys(lesson);
  const [i,setI]=useState(0);
  const [flip,setFlip]=useState(false);
  const [known,setKnown]=useStored<number[]>(keys.mastered,[]);
  if(!deck.length) return null;
  return <div className="panel"><div className="flex justify-between muted"><span>Card {i+1} / {deck.length}</span><span>{known.length} mastered</span></div><button className="my-4 min-h-40 w-full rounded-lg bg-zinc-800 p-6 text-center" onClick={()=>setFlip(!flip)}><span className="block text-xs text-yellow-300 mb-3">{flip?'ANSWER':'QUESTION'}</span><span className="text-lg">{deck[i][flip?1:0]}</span><span className="block muted mt-4">Click to flip</span></button><div className="flex flex-wrap justify-between gap-2"><Button variant="outline" disabled={i===0} onClick={()=>{setI(i-1);setFlip(false)}}>Previous</Button><Button variant="outline" onClick={()=>setKnown(k=>k.includes(i)?k.filter(n=>n!==i):[...k,i])}>{known.includes(i)?'✓ Mastered':'Mark mastered'}</Button><Button disabled={i===deck.length-1} onClick={()=>{setI(i+1);setFlip(false)}}>Next</Button></div></div>;
}

export function Quiz({lesson='ep-01', questions}:{lesson?:string; questions?:QuizQuestion[]}){
  const items=questions ?? allQuizzes[lesson] ?? [];
  const keys=storageKeys(lesson);
  const [answers,setAnswers]=useState<Record<number,number>>({});
  const [submitted,setSubmitted]=useState(false);
  const [best,setBest]=useStored(keys.best,0);
  const score=items.filter((q,i)=>answers[i]===q.a).length;
  if(!items.length) return null;
  return <div className="panel"><div className="muted">Best score: {best}/{items.length}</div>{items.map((q,i)=><fieldset key={q.q} className="py-4 border-b border-border"><legend className="font-medium pt-4">{i+1}. {q.q}</legend>{q.o.map((o,j)=><label key={o} className={`flex gap-3 items-center rounded p-2 my-1 ${submitted&&j===q.a?'bg-emerald-950 text-emerald-200':'hover:bg-zinc-800'}`}><input type="radio" name={`${lesson}-q${i}`} checked={answers[i]===j} disabled={submitted} onChange={()=>setAnswers(a=>({...a,[i]:j}))}/>{o}</label>)}{submitted&&<div className="muted">{q.why}</div>}</fieldset>)}<div className="mt-4" aria-live="polite">{submitted?<><div className="text-xl font-bold mb-3">Score: {score}/{items.length}</div><Button variant="outline" onClick={()=>{setAnswers({});setSubmitted(false)}}>Retake quiz</Button></>:<Button disabled={Object.keys(answers).length!==items.length} onClick={()=>{setSubmitted(true);setBest(b=>Math.max(b,score))}}>Check answers</Button>}</div></div>;
}

export function LessonActions({lesson='ep-01'}:{lesson?:string}){
  const keys=storageKeys(lesson);
  const [done,setDone]=useStored(keys.complete,false);
  const [saved,setSaved]=useStored(keys.bookmark,false);
  return <div className="flex flex-wrap gap-2 my-5"><Button onClick={()=>setDone(!done)}><Check size={16}/>{done?'Completed':'Mark complete'}</Button><Button variant="outline" onClick={()=>setSaved(!saved)}><Bookmark size={16} fill={saved?'currentColor':'none'}/>{saved?'Bookmarked':'Bookmark'}</Button></div>;
}

export function CourseProgress(){
  const [done,setDone]=useState(0);
  const [saved,setSaved]=useState(0);
  useEffect(()=>{
    let complete=0, bookmarks=0;
    for(const lesson of lessons){
      const keys=storageKeys(lesson.id);
      try{if(JSON.parse(localStorage.getItem(keys.complete)??'false')) complete++;}catch{}
      try{if(JSON.parse(localStorage.getItem(keys.bookmark)??'false')) bookmarks++;}catch{}
    }
    setDone(complete); setSaved(bookmarks);
  },[]);
  return <p className="text-sm text-zinc-400">{done} of {lessons.length} lessons complete · {saved} bookmarked</p>;
}
