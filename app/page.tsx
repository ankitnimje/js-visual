import Link from 'next/link';
import {CourseProgress} from '@/components/interactive';
import {CourseNav, SiteHeader} from '@/components/shell';
import {lessons, lessonHref} from '@/lib/course';

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div className="max-w-[1500px] mx-auto lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
        <CourseNav />
        <main className="min-w-0 px-5 sm:px-10 py-10 max-w-4xl">
          <div className="text-xs tracking-widest text-yellow-300 uppercase">Season 1 companion</div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-4">Namaste JavaScript notes</h1>
          <p className="text-zinc-400 text-lg mt-4 leading-relaxed">Original interactive notes for the free Namaste JavaScript series. Watch each original lesson, then use the diagrams, simulators, flashcards, and quizzes here to check your mental model.</p>
          <div className="mt-5"><CourseProgress /></div>
          <div className="mt-8 space-y-3">
            {lessons.map((lesson) => (
              <Link key={lesson.slug} href={lessonHref(lesson.slug)} className="block panel !my-0 !no-underline hover:border-yellow-400/40">
                <div className="text-xs uppercase tracking-widest text-yellow-300">{lesson.number} · {lesson.kind === 'bonus' ? 'Bonus review' : lesson.kind === 'intro' ? 'Intro' : 'Episode'}</div>
                <h2 className="text-xl font-semibold text-white mt-2">{lesson.title}</h2>
                <p className="text-zinc-400 mt-2">{lesson.summary}</p>
              </Link>
            ))}
          </div>
          <footer className="border-t border-border mt-12 pt-5 muted">Independent companion notes. Original course by Akshay Saini / Namaste JavaScript. Not affiliated with or endorsed by the instructor.</footer>
        </main>
      </div>
    </>
  );
}
