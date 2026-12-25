import {notFound} from 'next/navigation';
import {ExternalLink, PlayCircle} from 'lucide-react';
import {LessonPager, LessonToc, ReadingProgress, RememberVisit, StudyPath} from '@/components/learn';
import {CourseNav, SiteHeader} from '@/components/shell';
import {lessonBodies} from '@/content/bodies';
import {getLesson, lessonMinutes, lessons} from '@/lib/course';

export const dynamicParams = false;

export function generateStaticParams() {
  return lessons.map((lesson) => ({slug: lesson.slug}));
}

export async function generateMetadata({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const lesson = getLesson(slug);
  if (!lesson) return {title: 'Lesson not found'};
  return {title: `${lesson.title} | JS Visual`, description: lesson.summary};
}

export default async function LessonPage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const lesson = getLesson(slug);
  const Lesson = lessonBodies[slug];
  if (!lesson || !Lesson) notFound();
  return (
    <>
      <SiteHeader />
      <ReadingProgress />
      <RememberVisit slug={lesson.slug} />
      <div className="max-w-[1500px] mx-auto lg:grid lg:grid-cols-[280px_minmax(0,1fr)_220px]">
        <CourseNav current={lesson.slug} />
        <main id="content" className="min-w-0 px-5 sm:px-10 py-10 max-w-4xl mx-auto w-full">
          <div className="text-xs tracking-widest text-accent uppercase">Fundamentals / {lesson.number === '00' ? 'Intro' : lesson.number === 'Q&A' ? 'Bonus' : `Episode ${lesson.number}`}</div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-4">{lesson.title}</h1>
          <p className="text-muted text-lg mt-4 leading-relaxed">{lesson.summary}</p>
          <div className="flex gap-3 flex-wrap mt-5 text-xs text-muted">
            <span className="border border-border rounded-full px-3 py-1">Beginner</span>
            <span className="border border-border rounded-full px-3 py-1">Interactive lesson</span>
            <span className="border border-border rounded-full px-3 py-1">{lessonMinutes(lesson)} min</span>
          </div>
          <StudyPath />
          <div className="lg:hidden mt-5"><LessonToc sections={lesson.sections} /></div>
          <details className="panel">
            <summary className="cursor-pointer font-semibold"><PlayCircle className="inline mr-2" size={18} /> Original lesson · Akshay Saini</summary>
            <div className="aspect-video mt-4">
              <iframe className="w-full h-full rounded-lg" title={lesson.youtubeTitle} src={`https://www.youtube-nocookie.com/embed/${lesson.videoId}`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            </div>
            <a className="text-sm inline-flex items-center gap-1 mt-3" href={`https://www.youtube.com/watch?v=${lesson.videoId}`} target="_blank" rel="noreferrer">Watch on YouTube <ExternalLink size={13} /></a>
          </details>
          <article className="lesson"><Lesson /></article>
          <LessonPager slug={lesson.slug} />
          <footer className="border-t border-border mt-12 pt-5 muted">Independent companion notes. Original course by Akshay Saini / Namaste JavaScript. Not affiliated with or endorsed by the instructor.</footer>
        </main>
        <div className="hidden lg:block"><LessonToc sections={lesson.sections} /></div>
      </div>
    </>
  );
}
