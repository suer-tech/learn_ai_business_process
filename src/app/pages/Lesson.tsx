import { useParams, Link, Navigate } from 'react-router';
import { useDictionary } from '../hooks/useDictionary';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, ListTree, Play } from 'lucide-react';
import { InteractivePlayground } from '../components/InteractivePlayground';
import { LessonSidebar } from '../components/LessonSidebar';
import { motion } from 'motion/react';

export function Lesson() {
  const { slug } = useParams<{ slug: string }>();
  const { dict, lang } = useDictionary();
  const [isLessonNavOpen, setIsLessonNavOpen] = useState(() => (
    typeof window === 'undefined' ? true : window.matchMedia('(min-width: 1024px)').matches
  ));

  const lessonIdx = dict.lessons.findIndex((l) => l.slug === slug);
  const lesson = dict.lessons[lessonIdx];
  const nextLesson = dict.lessons[lessonIdx + 1];
  const prevLesson = dict.lessons[lessonIdx - 1];

  if (!lesson) {
    return <Navigate to={`/${lang}`} replace />;
  }

  return (
    <>
      <LessonSidebar
        currentIdx={lessonIdx}
        isOpen={isLessonNavOpen}
        onOpenChange={setIsLessonNavOpen}
      />

      <div className="sticky top-16 z-20 border-b border-zinc-200 bg-white/90 px-4 py-3 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90 lg:hidden">
        <button
          type="button"
          onClick={() => setIsLessonNavOpen(true)}
          className="flex w-full items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-left text-sm text-zinc-700 shadow-sm transition-colors hover:bg-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-50"
          aria-label={lang === 'ru' ? 'Открыть список уроков' : 'Open lesson list'}
        >
          <span className="flex min-w-0 items-center gap-2">
            <ListTree className="h-4 w-4 flex-shrink-0 text-zinc-500 dark:text-zinc-400" />
            <span className="min-w-0 truncate">
              {dict.lessonsList.lessonPrefix} {lessonIdx + 1}: {lesson.title}
            </span>
          </span>
          <span className="flex-shrink-0 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {lessonIdx + 1}/{dict.lessons.length}
          </span>
        </button>
      </div>

      <div className={`flex flex-col flex-1 pb-24 transition-[padding] duration-300 ${isLessonNavOpen ? 'lg:pl-72' : ''}`}>
        {/* Lesson Header */}
        <div className="bg-zinc-50 dark:bg-zinc-900/40 border-b border-zinc-200 dark:border-zinc-800 py-8 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to={`/${lang}#curriculum`}
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors mb-6 focus:outline-none rounded focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50"
            >
              <ArrowLeft className="w-4 h-4" />
              {dict.lessonPage.back}
            </Link>

            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center justify-center px-2.5 py-1 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-xs font-bold uppercase tracking-wider">
                {dict.lessonsList.lessonPrefix} {lessonIdx + 1}
              </span>
              <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {lesson.duration}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {lesson.title}
            </h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12">
          <div className="flex flex-col gap-12">
            {/* Main Content */}
            <div className="space-y-12">
              {/* Text Content */}
              <div className="prose prose-zinc dark:prose-invert prose-lg max-w-none">
                <p className="lead text-xl text-zinc-600 dark:text-zinc-300">
                  {lesson.body[0]}
                </p>
                {lesson.body.slice(1).map((paragraph) => (
                  <p key={paragraph} className="text-zinc-700 dark:text-zinc-300">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Video Player Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="aspect-video bg-zinc-900 dark:bg-zinc-950 rounded-2xl overflow-hidden relative group shadow-lg flex items-center justify-center border border-zinc-800"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent pointer-events-none" />
                <button
                  className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-white/20 transition-all group-hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50 z-10"
                  aria-label="Play video"
                >
                  <Play className="w-6 h-6 text-white ml-1" />
                </button>
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-10 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-medium">{lesson.title}</span>
                  <span className="text-sm font-mono bg-black/50 px-2 py-1 rounded">12:45</span>
                </div>
              </motion.div>

              {/* Interactive Playground */}
              <div className="scroll-mt-24" id="playground">
                <InteractivePlayground lessonIndex={lessonIdx} />
              </div>

              {/* Bottom Navigation */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-zinc-200 dark:border-zinc-800">
                {prevLesson ? (
                  <Link
                    to={`/${lang}/lessons/${prevLesson.slug}`}
                    className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors w-full sm:w-auto p-4 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800"
                  >
                    <ArrowLeft className="w-5 h-5" />
                    <div className="text-left">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-1">
                        {dict.lessonPage.prevLesson}
                      </p>
                      <p className="font-medium">{prevLesson.title}</p>
                    </div>
                  </Link>
                ) : (
                  <div />
                )}

                {nextLesson && (
                  <Link
                    to={`/${lang}/lessons/${nextLesson.slug}`}
                    className="flex items-center justify-end gap-3 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors w-full sm:w-auto p-4 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 text-right"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-1">
                        {dict.lessonPage.nextLesson}
                      </p>
                      <p className="font-medium">{nextLesson.title}</p>
                    </div>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
