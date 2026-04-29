import { Link } from 'react-router';
import { useDictionary } from '../hooks/useDictionary';
import { useState } from 'react';
import { Clock, CheckCircle2 } from 'lucide-react';

interface CourseNavProps {
  currentIdx: number;
}

export function CourseNav({ currentIdx }: CourseNavProps) {
  const { dict, lang } = useDictionary();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const progress = ((currentIdx) / (dict.lessons.length - 1)) * 100;

  return (
    <div className="w-full">
      {/* Navigation strip */}
      <div className="relative">
        {/* Background track */}
        <div className="absolute top-1/2 left-4 right-4 h-0.5 -translate-y-1/2 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
        {/* Progress track */}
        <div
          className="absolute top-1/2 left-4 h-0.5 -translate-y-1/2 bg-zinc-900 dark:bg-zinc-400 rounded-full transition-all duration-500 ease-out"
          style={{ width: `calc(${progress}% - 2rem)` }}
        />

        {/* Lesson dots */}
        <div className="relative flex items-center justify-between">
          {dict.lessons.map((lesson, idx) => {
            const isCurrent = idx === currentIdx;
            const isPast = idx < currentIdx;
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={lesson.slug}
                className="relative flex flex-col items-center"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <Link
                  to={`/${lang}/lessons/${lesson.slug}`}
                  className={`
                    relative z-10 flex items-center justify-center rounded-full
                    transition-all duration-300 ease-out
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
                    focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-50
                    dark:focus-visible:ring-offset-zinc-950
                    ${isCurrent
                      ? 'w-10 h-10 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 font-bold text-sm shadow-lg shadow-zinc-900/25 dark:shadow-zinc-50/25 scale-110'
                      : isPast
                        ? 'w-8 h-8 bg-zinc-900 dark:bg-zinc-400 text-white dark:text-zinc-900 font-medium text-xs hover:scale-110'
                        : 'w-8 h-8 bg-white dark:bg-zinc-900 border-2 border-zinc-300 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 font-medium text-xs hover:border-zinc-500 dark:hover:border-zinc-500 hover:scale-110'
                    }
                  `}
                  aria-label={`${dict.lessonsList.lessonPrefix} ${idx + 1}: ${lesson.title}`}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  {isPast ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    idx + 1
                  )}
                </Link>

                {/* Tooltip */}
                {isHovered && (
                  <div className="absolute top-full mt-3 z-50 pointer-events-none">
                    <div className="relative bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-4 py-3 rounded-xl shadow-xl shadow-zinc-900/20 dark:shadow-zinc-100/20 whitespace-nowrap max-w-[220px]">
                      {/* Arrow */}
                      <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-zinc-900 dark:bg-zinc-100 rotate-45 rounded-sm" />
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-1">
                        {dict.lessonsList.lessonPrefix} {idx + 1}
                      </p>
                      <p className="text-sm font-semibold leading-snug whitespace-normal">
                        {lesson.title}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1.5 text-zinc-400 dark:text-zinc-500">
                        <Clock className="w-3 h-3" />
                        <span className="text-[11px] font-medium">{lesson.duration}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
