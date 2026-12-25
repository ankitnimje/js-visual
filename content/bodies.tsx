import type {ComponentType} from 'react';
import Intro from './intro.mdx';
import Episode01 from './episode-01.mdx';
import Episode02 from './episode-02.mdx';
import Episode03 from './episode-03.mdx';
import Episode04 from './episode-04.mdx';
import Episode05 from './episode-05.mdx';
import Episode06 from './episode-06.mdx';
import Episode07 from './episode-07.mdx';
import Episode08 from './episode-08.mdx';
import Episode09 from './episode-09.mdx';
import Qna from './qna.mdx';
import Episode10 from './episode-10.mdx';
import Episode11 from './episode-11.mdx';
import Episode12 from './episode-12.mdx';
import Episode13 from './episode-13.mdx';
import Episode14 from './episode-14.mdx';
import Episode15 from './episode-15.mdx';
import Episode16 from './episode-16.mdx';
import Episode17 from './episode-17.mdx';
import Episode18 from './episode-18.mdx';
import Episode19 from './episode-19.mdx';

export const lessonBodies: Record<string, ComponentType> = {
  intro: Intro,
  'how-javascript-works': Episode01,
  'call-stack': Episode02,
  hoisting: Episode03,
  'functions-variable-environment': Episode04,
  'window-and-this': Episode05,
  'undefined-vs-not-defined': Episode06,
  'scope-chain': Episode07,
  'let-const-tdz': Episode08,
  'block-scope-shadowing': Episode09,
  qna: Qna,
  closures: Episode10,
  'settimeout-closures': Episode11,
  'closures-interview': Episode12,
  'first-class-functions': Episode13,
  'callbacks-event-listeners': Episode14,
  'event-loop': Episode15,
  'js-engine': Episode16,
  'settimeout-trust': Episode17,
  'higher-order-functions': Episode18,
  'map-filter-reduce': Episode19,
};
