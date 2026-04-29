import { Link } from 'react-router';
import { useDictionary } from '../hooks/useDictionary';
import { useState } from 'react';
import { Clock, CheckCircle2, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LessonSidebarProps {
  currentIdx: number;
}

export function LessonSidebar({ currentIdx }: LessonSidebarProps) {
  const { dict, lang } = useDictionary();
  const [isOpen, setIsOpen] = useState(true);

  const progress = ((currentIdx + 1) / dict.lessons.length) * 100;

  return (
    <>
      {/* Toggle button — always visible */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed left-0 top-1/2 -translate-y-1/2 z-40 flex items-center justify-center w-7 h-14 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-r-lg shadow-lg hover:w-9 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50"
        aria-label={isOpen ? 'Свернуть панель' : 'Развернуть панель'}
        style={{ left: isOpen ? '288px' : '0px', transition: 'left 0.35s cubic-bezier(0.4, 0, 0.2, 1)' }}
      >
        {isOpen ? (
          <PanelLeftClose className="w-4 h-4" />
        ) : (
          <PanelLeftOpen className="w-4 h-4" />
        )}
      </button>

      {/* Sidebar panel */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.aside
            initial={{ x: -288, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -288, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="fixed top-16 left-0 bottom-0 z-30 w-72 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl border-r border-zinc-200 dark:border-zinc-800 flex flex-col overflow-hidden shadow-2xl shadow-zinc-900/10 dark:shadow-black/30"
          >
            {/* Header */}
            <div className="px-5 pt-6 pb-4 border-b border-zinc-100 dark:border-zinc-800/80">
              <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
                {lang === 'ru' ? 'Программа курса' : 'Curriculum'}
              </h2>
              {/* Progress bar */}
              <div className="relative h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-zinc-900 dark:bg-zinc-300 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
                />
              </div>
              <p className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 mt-2">
                {lang === 'ru'
                  ? `${currentIdx + 1} из ${dict.lessons.length} уроков`
                  : `${currentIdx + 1} of ${dict.lessons.length} lessons`}
              </p>
            </div>

            {/* Lessons list */}
            <nav className="flex-1 overflow-y-auto py-3 px-3" aria-label="Course lessons">
              <ul className="space-y-1">
                {dict.lessons.map((lesson, idx) => {
                  const isCurrent = idx === currentIdx;
                  const isPast = idx < currentIdx;

                  return (
                    <li key={lesson.slug}>
                      <Link
                        to={`/${lang}/lessons/${lesson.slug}`}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`
                          group flex items-start gap-3 px-3 py-3 rounded-xl transition-all duration-200
                          focus:outline-none focus-visible:ring-2 focus-visible:ring-inset
                          focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50
                          ${isCurrent
                            ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-md shadow-zinc-900/20 dark:shadow-zinc-100/20'
                            : 'hover:bg-zinc-50 dark:hover:bg-zinc-900/60 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                          }
                        `}
                      >
                        {/* Number / check indicator */}
                        <div
                          className={`
                            flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold mt-0.5 transition-colors
                            ${isCurrent
                              ? 'bg-white/20 dark:bg-zinc-900/20 text-white dark:text-zinc-900'
                              : isPast
                                ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-200'
                                : 'bg-zinc-100 dark:bg-zinc-800/60 text-zinc-400 dark:text-zinc-500'
                            }
                          `}
                        >
                          {isPast ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                          ) : (
                            idx + 1
                          )}
                        </div>

                        {/* Lesson info */}
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-sm font-semibold leading-snug truncate
                              ${isCurrent
                                ? 'text-white dark:text-zinc-900'
                                : 'text-zinc-800 dark:text-zinc-200 group-hover:text-zinc-900 dark:group-hover:text-zinc-50'
                              }
                            `}
                          >
                            {lesson.title}
                          </p>
                          <div
                            className={`flex items-center gap-1 mt-1
                              ${isCurrent
                                ? 'text-white/70 dark:text-zinc-900/60'
                                : 'text-zinc-400 dark:text-zinc-500'
                              }
                            `}
                          >
                            <Clock className="w-3 h-3" />
                            <span className="text-[11px] font-medium">{lesson.duration}</span>
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-zinc-100 dark:border-zinc-800/80">
              <Link
                to={`/${lang}#curriculum`}
                className="text-xs font-medium text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
              >
                ← {dict.lessonPage.back}
              </Link>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
