import { useDictionary } from '../hooks/useDictionary';
import { CheckCircle2 } from 'lucide-react';
import { ConsultForm } from '../components/ConsultForm';

export function Consulting() {
  const { lang } = useDictionary();

  return (
    <div className="flex flex-col flex-1 py-12 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-sm overflow-hidden relative transition-colors">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-100 dark:bg-indigo-500/10 rounded-full blur-3xl opacity-50 dark:opacity-20 pointer-events-none" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-100 dark:bg-emerald-500/10 rounded-full blur-3xl opacity-50 dark:opacity-20 pointer-events-none" />
          
          <div className="relative z-10">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6">
              {lang === 'ru' ? 'Персональный разбор и консалтинг' : 'Personal Review & Consulting'}
            </h1>
            <div className="space-y-6 text-lg text-zinc-600 dark:text-zinc-300">
              <p>
                {lang === 'ru'
                  ? 'ИИ — это не магия, а инструмент с измеримой отдачей. Если вы хотите понять, какие процессы в вашей компании можно автоматизировать и сколько это сэкономит, мы можем помочь.'
                  : 'AI is not magic — it is a tool with measurable returns. If you want to understand which processes in your company can be automated and how much that saves, we can help.'}
              </p>
              <ul className="space-y-4">
                {(lang === 'ru'
                  ? [
                      'Анализ ваших бизнес-процессов',
                      'Подбор подходящих AI-решений без переплат',
                      'Пошаговый план внедрения от недели до месяца',
                    ]
                  : [
                      'Analysis of your business processes',
                      'Picking the right AI solutions without overspending',
                      'A step-by-step rollout plan from a week to a month',
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-zinc-700 dark:text-zinc-200" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative z-10">
            <div className="bg-zinc-50 dark:bg-zinc-950/50 p-6 sm:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <ConsultForm source="consulting_page" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
