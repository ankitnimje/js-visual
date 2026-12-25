export type LessonKind = 'intro' | 'episode' | 'bonus';

export type Lesson = {
  slug: string;
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  videoId: string;
  youtubeTitle: string;
  sections: string[];
  kind: LessonKind;
};

export const lessons: Lesson[] = [
  {
    slug: 'intro',
    id: 'intro',
    number: '00',
    title: 'Namaste JavaScript course intro',
    shortTitle: 'Course intro',
    summary: 'See how the series is structured and how to use these companion notes.',
    videoId: 'pN6jk0uUrD8',
    youtubeTitle: 'Namaste JavaScript Course - JS Video Tutorials by Akshay Saini',
    sections: ['What this series teaches', 'How to study each chapter', 'Course map', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'intro',
  },
  {
    slug: 'how-javascript-works',
    id: 'ep-01',
    number: '01',
    title: 'How JavaScript works',
    shortTitle: 'How JavaScript works',
    summary: 'Build a mental model of the JavaScript engine, execution contexts and synchronous execution.',
    videoId: 'ZvbzSrg0afE',
    youtubeTitle: 'How JavaScript Works & Execution Context | Namaste JavaScript Ep.1',
    sections: ['Execution context', 'Variable environment', 'Thread of execution', 'Synchronous and single-threaded', 'Asynchronous JavaScript — preview', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'call-stack',
    id: 'ep-02',
    number: '02',
    title: 'How JavaScript code is executed',
    shortTitle: 'Code execution & call stack',
    summary: 'Watch the global context, function contexts, and the call stack work together.',
    videoId: 'iLWTnMzWtj4',
    youtubeTitle: 'How JavaScript Code is executed? & Call Stack | Namaste JavaScript Ep. 2',
    sections: ['Global execution context', 'Invoking a function', 'Call stack', 'Return and cleanup', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'hoisting',
    id: 'ep-03',
    number: '03',
    title: 'Hoisting in JavaScript',
    shortTitle: 'Hoisting',
    summary: 'See why declarations are available before their lines run, and why values still differ.',
    videoId: 'Fnlnw8uY6jo',
    youtubeTitle: 'Hoisting in JavaScript (variables & functions) | Namaste JavaScript Ep. 3',
    sections: ['Creation before execution', 'Variable hoisting', 'Function hoisting', 'What is not hoisted the same way', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'functions-variable-environment',
    id: 'ep-04',
    number: '04',
    title: 'How functions work',
    shortTitle: 'Functions & variable environment',
    summary: 'Follow parameters, local bindings, and a fresh variable environment on every call.',
    videoId: 'gSDncyuGw0s',
    youtubeTitle: 'How functions work in JS & Variable Environment | Namaste JavaScript Ep. 4',
    sections: ['A new context per call', 'Parameters and arguments', 'Local variable environment', 'Returning a value', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'window-and-this',
    id: 'ep-05',
    number: '05',
    title: 'The shortest JS program',
    shortTitle: 'window & this',
    summary: 'Inspect the global object, the window binding, and this in the browser.',
    videoId: 'QCRpVw2KXf8',
    youtubeTitle: 'SHORTEST JS Program window & this keyword | Namaste JavaScript Ep. 5',
    sections: ['The empty program', 'Global object', 'Window and this', 'Global bindings', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'undefined-vs-not-defined',
    id: 'ep-06',
    number: '06',
    title: 'undefined vs not defined',
    shortTitle: 'undefined vs not defined',
    summary: 'Separate a missing value from a missing binding, and avoid treating undefined as empty.',
    videoId: 'B7iF6G3EyIk',
    youtubeTitle: 'undefined vs not defined in JS | Namaste JavaScript Ep. 6',
    sections: ['undefined is a value', 'not defined is an error', 'Allocation versus assignment', 'Loose checks', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'scope-chain',
    id: 'ep-07',
    number: '07',
    title: 'Scope, lexical environment, and the scope chain',
    shortTitle: 'Scope chain',
    summary: 'Trace how nested functions look up names through outer environments.',
    videoId: 'uH-tVP8MUs8',
    youtubeTitle: 'The Scope Chain, Scope & Lexical Environment | Namaste JavaScript Ep. 7',
    sections: ['Scope of a binding', 'Lexical environment', 'Scope chain lookup', 'What stays private', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'let-const-tdz',
    id: 'ep-08',
    number: '08',
    title: 'let, const, and the temporal dead zone',
    shortTitle: 'let & const / TDZ',
    summary: 'Learn why let and const are hoisted yet unusable until they are initialized.',
    videoId: 'BNC6slYCj50',
    youtubeTitle: 'let & const in JS Temporal Dead Zone | Namaste JavaScript Ep. 8',
    sections: ['Different declarations', 'Temporal dead zone', 'const rules', 'Syntax and redeclaration', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'block-scope-shadowing',
    id: 'ep-09',
    number: '09',
    title: 'Block scope and shadowing',
    shortTitle: 'Block scope & shadowing',
    summary: 'See how blocks create scope for let and const, and how inner names can hide outer ones.',
    videoId: 'lW_erSjyMeM',
    youtubeTitle: 'BLOCK SCOPE & Shadowing in JS | Namaste JavaScript Ep. 9',
    sections: ['What a block is', 'Block scope', 'Shadowing', 'Illegal shadowing', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'qna',
    id: 'qna',
    number: 'Q&A',
    title: 'Diwali Q&A review',
    shortTitle: 'Diwali Q&A',
    summary: 'Revisit the first half of the course through interview-style questions.',
    videoId: 'VIJxU2NYG-Y',
    youtubeTitle: 'QnA - Namaste JavaScript | Diwali Special - Akshay Saini',
    sections: ['How to use this review', 'Execution and hoisting', 'Scope and declarations', 'Interview habits', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'bonus',
  },
  {
    slug: 'closures',
    id: 'ep-10',
    number: '10',
    title: 'Closures in JavaScript',
    shortTitle: 'Closures',
    summary: 'Understand how a function keeps access to outer bindings after the outer call ends.',
    videoId: 'qikxEIxsXco',
    youtubeTitle: 'Closures in JS | Namaste JavaScript Episode 10',
    sections: ['Functions remember surroundings', 'A returned inner function', 'Why the values survive', 'Uses and costs', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'settimeout-closures',
    id: 'ep-11',
    number: '11',
    title: 'setTimeout and closures',
    shortTitle: 'setTimeout + closures',
    summary: 'Solve the classic loop interview question with var, let, and function scope.',
    videoId: 'eBTBG4nda2A',
    youtubeTitle: 'setTimeout + Closures Interview Question | Namaste JavaScript Ep. 11',
    sections: ['The famous loop', 'Why var prints the same value', 'Fixing it with let', 'Fixing it with a closure', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'closures-interview',
    id: 'ep-12',
    number: '12',
    title: 'Closure interview patterns',
    shortTitle: 'Crazy JS interview ft. closures',
    summary: 'Practice data hiding, function factories, and once-only helpers built with closures.',
    videoId: 't1nFAMws5FI',
    youtubeTitle: 'CRAZY JS INTERVIEW ft. Closures | Namaste JavaScript Ep. 12',
    sections: ['Closures as private state', 'Function factories', 'Once and memo helpers', 'Common interview traps', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'first-class-functions',
    id: 'ep-13',
    number: '13',
    title: 'First-class functions',
    shortTitle: 'First-class functions',
    summary: 'Treat functions as values: store them, pass them, and return them.',
    videoId: 'SHINoHxvTso',
    youtubeTitle: 'FIRST CLASS FUNCTIONS ft. Anonymous Functions | Namaste JavaScript Ep. 13',
    sections: ['Functions as values', 'Statements and expressions', 'Anonymous functions', 'Parameters and arguments', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'callbacks-event-listeners',
    id: 'ep-14',
    number: '14',
    title: 'Callback functions and event listeners',
    shortTitle: 'Callbacks & event listeners',
    summary: 'See how callbacks let later work run, including clicks and timers.',
    videoId: 'btj35dh3_U8',
    youtubeTitle: 'Callback Functions in JS ft. Event Listeners | Namaste JavaScript Ep. 14',
    sections: ['What a callback is', 'Callbacks and time', 'Event listeners', 'Listeners and closures', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'event-loop',
    id: 'ep-15',
    number: '15',
    title: 'Asynchronous JavaScript and the event loop',
    shortTitle: 'Event loop',
    summary: 'Follow the call stack, Web APIs, task queues, and microtasks in the browser runtime.',
    videoId: '8zKuNo4ay8E',
    youtubeTitle: 'Asynchronous JavaScript & EVENT LOOP from scratch | Namaste JavaScript Ep.15',
    sections: ['Runtime pieces', 'Callback queue', 'Microtask queue', 'Starvation and order', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'js-engine',
    id: 'ep-16',
    number: '16',
    title: 'JavaScript engine architecture',
    shortTitle: 'JS engine & V8',
    summary: 'Walk through parsing, interpretation, compilation, and the runtime around the engine.',
    videoId: '2WJL19wDH68',
    youtubeTitle: 'JS Engine EXPOSED Google\'s V8 Architecture | Namaste JavaScript Ep. 16',
    sections: ['Engine and runtime', 'Parsing and AST', 'Interpreter and compiler', 'Garbage collection', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'settimeout-trust',
    id: 'ep-17',
    number: '17',
    title: 'Trust issues with setTimeout',
    shortTitle: 'Trust issues with setTimeout',
    summary: 'Learn why a timer delay is a minimum wait, not a guarantee of exact timing.',
    videoId: 'nqsPmuicJJc',
    youtubeTitle: 'TRUST ISSUES with setTimeout() | Namaste JavaScript Ep.17',
    sections: ['Delay is a minimum', 'Blocked main thread', 'Zero delay', 'When timers are the wrong tool', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'higher-order-functions',
    id: 'ep-18',
    number: '18',
    title: 'Higher-order functions',
    shortTitle: 'Higher-order functions',
    summary: 'Use functions that take or return other functions to remove repeated loops.',
    videoId: 'HkWxvB1RJq0',
    youtubeTitle: 'Higher-Order Functions ft. Functional Programming | Namaste JavaScript Ep. 18',
    sections: ['What makes a function higher-order', 'Passing behavior', 'Returning behavior', 'Reusable loops', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
  {
    slug: 'map-filter-reduce',
    id: 'ep-19',
    number: '19',
    title: 'map, filter, and reduce',
    shortTitle: 'map, filter & reduce',
    summary: 'Transform, select, and combine array values with the most common higher-order helpers.',
    videoId: 'zdp0zrpKzIE',
    youtubeTitle: 'map, filter & reduce | Namaste JavaScript Ep. 19',
    sections: ['map transforms', 'filter selects', 'reduce combines', 'Chaining and copies', 'Frontend connections', 'Flashcards', 'Knowledge check', 'Interview questions', 'Quick revision'],
    kind: 'episode',
  },
];

export function getLesson(slug: string) {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function lessonHref(slug: string) {
  return `/lessons/${slug}`;
}

export function storageKeys(id: string) {
  if (id === 'ep-01') {
    return {complete: 'jsv-complete', bookmark: 'jsv-bookmark', mastered: 'jsv-mastered', best: 'jsv-best'};
  }
  return {
    complete: `jsv-${id}-complete`,
    bookmark: `jsv-${id}-bookmark`,
    mastered: `jsv-${id}-mastered`,
    best: `jsv-${id}-best`,
  };
}

export function sectionId(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, '-');
}

export function lessonMinutes(lesson: Lesson) {
  if (lesson.kind === 'intro') return 6;
  if (lesson.slug === 'event-loop' || lesson.slug === 'closures' || lesson.slug === 'js-engine') return 14;
  if (lesson.kind === 'bonus') return 8;
  return 11;
}

export function lessonNeighbors(slug: string) {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  return {
    index,
    prev: index > 0 ? lessons[index - 1] : undefined,
    next: index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : undefined,
  };
}
