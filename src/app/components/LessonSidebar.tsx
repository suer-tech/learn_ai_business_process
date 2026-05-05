import { Link } from 'react-router';
import { useDictionary } from '../hooks/useDictionary';
import { CheckCircle2, Clock, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface LessonSidebarProps {
  currentIdx: number;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function LessonSidebar({ currentIdx, isOpen, onOpenChange }: LessonSidebarProps) {
  const { dict, lang } = useDictionary();
  const progress = ((currentIdx + 1) / dict.lessons.length) * 100;

  const closeAfterMobileNavigation = () => {
    onOpenChange(window.matchMedia('(min-width: 1024px)').matches);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => onOpenChange(!isOpen)}
        className="fixed top-1/2 z-40 hidden h-14 w-7 -translate-y-1/2 items-center justify-center rounded-r-lg bg-zinc-900 text-white shadow-lg transition-all duration-200 hover:w-9 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:focus-visible:ring-zinc-50 lg:flex"
        aria-label={isOpen ? 'Свернуть панель' : 'Развернуть панель'}
        style={{ left: isOpen ? '288px' : '0px', transition: 'left 0.35s cubic-bezier(0.4, 0, 0.2, 1)' }}
      >
        {isOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.button
            type="button"
            aria-label="Закрыть список уроков"
            onClick={() => onOpenChange(false)}
            className="fixed inset-x-0 bottom-0 top-16 z-30 bg-zinc-950/50 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.aside
            initial={{ x: -288, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -288, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="fixed bottom-0 left-0 top-16 z-40 flex w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden border-r border-zinc-200 bg-white/95 shadow-2xl shadow-zinc-900/10 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/95 dark:shadow-black/30 lg:z-30 lg:w-72"
          >
            <div className="border-b border-zinc-100 px-5 pb-4 pt-5 dark:border-zinc-800/80">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                  {lang === 'ru' ? 'Программа курса' : 'Curriculum'}
                </h2>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="flex h-8 w-8 items-center justify-center rounded text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-50 lg:hidden"
                  aria-label="Закрыть список уроков"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative h-1.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-zinc-900 dark:bg-zinc-300"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
                />
              </div>
              <p className="mt-2 text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                {lang === 'ru'
                  ? `${currentIdx + 1} из ${dict.lessons.length} уроков`
                  : `${currentIdx + 1} of ${dict.lessons.length} lessons`}
              </p>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-3" aria-label="Course lessons">
              <ul className="space-y-1">
                {dict.lessons.map((lesson, idx) => {
                  const isCurrent = idx === currentIdx;
                  const isPast = idx < currentIdx;

                  return (
                    <li key={lesson.slug}>
                      <Link
                        to={`/${lang}/lessons/${lesson.slug}`}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={closeAfterMobileNavigation}
                        className={`
                          group flex items-start gap-3 rounded-lg px-3 py-3 transition-all duration-200
                          focus:outline-none focus-visible:ring-2 focus-visible:ring-inset
                          focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50
                          ${isCurrent
                            ? 'bg-zinc-900 text-white shadow-md shadow-zinc-900/20 dark:bg-zinc-100 dark:text-zinc-900 dark:shadow-zinc-100/20'
                            : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900/60 dark:hover:text-zinc-200'
                          }
                        `}
                      >
                        <div
                          className={`
                            mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors
                            ${isCurrent
                              ? 'bg-white/20 text-white dark:bg-zinc-900/20 dark:text-zinc-900'
                              : isPast
                                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-200'
                                : 'bg-zinc-100 text-zinc-400 dark:bg-zinc-800/60 dark:text-zinc-500'
                            }
                          `}
                        >
                          {isPast ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                          ) : (
                            idx + 1
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p
                            className={`truncate text-sm font-semibold leading-snug
                              ${isCurrent
                                ? 'text-white dark:text-zinc-900'
                                : 'text-zinc-800 group-hover:text-zinc-900 dark:text-zinc-200 dark:group-hover:text-zinc-50'
                              }
                            `}
                          >
                            {lesson.title}
                          </p>
                          <div
                            className={`mt-1 flex items-center gap-1
                              ${isCurrent
                                ? 'text-white/70 dark:text-zinc-900/60'
                                : 'text-zinc-400 dark:text-zinc-500'
                              }
                            `}
                          >
                            <Clock className="h-3 w-3" />
                            <span className="text-[11px] font-medium">{lesson.duration}</span>
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-zinc-100 px-5 py-4 dark:border-zinc-800/80">
              <Link
                to={`/${lang}#curriculum`}
                onClick={() => onOpenChange(false)}
                className="text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-200"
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
