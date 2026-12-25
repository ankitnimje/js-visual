import {ContinueLearning, CourseCatalog} from '@/components/learn';
import {CourseProgress} from '@/components/interactive';
import {CourseNav, SiteHeader} from '@/components/shell';

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div className="max-w-[1500px] mx-auto lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
        <CourseNav />
        <main id="content" className="min-w-0 px-5 sm:px-10 py-10 max-w-4xl">
          <div className="text-xs tracking-widest text-accent uppercase">Season 1 companion</div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-4">Namaste JavaScript notes</h1>
          <p className="text-muted text-lg mt-4 leading-relaxed">Original interactive notes for the free Namaste JavaScript series. Watch each original lesson, predict the output, step through the simulators, then check yourself with flashcards, quizzes, and interview questions.</p>
          <div className="mt-5"><CourseProgress /></div>
          <div className="mt-6"><ContinueLearning /></div>
          <CourseCatalog />
          <footer className="border-t border-border mt-12 pt-5 muted">Independent companion notes. Original course by Akshay Saini / Namaste JavaScript. Not affiliated with or endorsed by the instructor.</footer>
        </main>
      </div>
    </>
  );
}
