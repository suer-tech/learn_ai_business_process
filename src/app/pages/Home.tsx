import { Link } from 'react-router';
import { useDictionary } from '../hooks/useDictionary';
import { PlayCircle, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export function Home() {
  const { dict, lang } = useDictionary();

  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32">
        <div className="absolute inset-0 bg-zinc-50 dark:bg-zinc-900/40 pointer-events-none -z-10 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-6 border border-transparent dark:border-zinc-800"
            >
              <div className="w-2 h-2 rounded-full bg-zinc-900 dark:bg-zinc-50" />
              {dict.hero.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6 leading-tight"
            >
              {dict.hero.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl text-zinc-500 dark:text-zinc-400 mb-10 max-w-2xl leading-relaxed"
            >
              {dict.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#curriculum"
                className="inline-flex items-center justify-center gap-2 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 px-8 py-4 rounded-xl font-medium text-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 dark:focus:ring-zinc-50 dark:focus:ring-offset-zinc-950 group"
              >
                {dict.hero.cta}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                to={`/${lang}/consulting`}
                className="inline-flex items-center justify-center gap-2 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 border border-zinc-200 dark:border-zinc-800 px-8 py-4 rounded-xl font-medium text-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 dark:focus:ring-zinc-50 dark:focus:ring-offset-zinc-950"
              >
                {dict.hero.ctaSecondary}
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section
        id="curriculum"
        className="py-24 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-900 scroll-mt-16 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4">
              {dict.lessonsList.title}
            </h2>
            <p className="text-lg text-zinc-500 dark:text-zinc-400">{dict.lessonsList.subtitle}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:gap-6">
            {dict.lessons.map((lesson, idx) => (
              <motion.div
                key={lesson.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Link
                  to={`/${lang}/lessons/${lesson.slug}`}
                  className="group block h-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 dark:focus:ring-zinc-50 dark:focus:ring-offset-zinc-950"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      {dict.lessonsList.lessonPrefix} {idx + 1}
                    </span>
                    {lesson.popular && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Key Insight
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors">
                    {lesson.title}
                  </h3>

                  <div className="flex items-center justify-between mt-auto pt-6">
                    <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 text-sm font-medium">
                      <Clock className="w-4 h-4" />
                      {lesson.duration}
                    </div>
                    <div className="flex items-center gap-1.5 text-zinc-900 dark:text-zinc-50 font-medium text-sm group-hover:gap-2 transition-all">
                      {dict.lessonsList.play}
                      <PlayCircle className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
