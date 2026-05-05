import { useState } from 'react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import { useDictionary } from '../hooks/useDictionary';

// BPMN lesson components
import { ToolVsProcess } from './bpmn/Lesson1';
import { BottleneckMap } from './bpmn/Lesson2';
import { StackBuilder } from './bpmn/Lesson3';
import { DataFilter } from './bpmn/Lesson4';
import { FallbackScheme } from './bpmn/Lesson5';
import { ChangeSimulator } from './bpmn/Lesson7';
import { RoadmapGame } from './bpmn/Lesson8';

// Shared utilities for Lesson 6 (preserved as-is)
import { Shell, StepperControls, Metric, useStepper } from './bpmn/shared';

interface InteractivePlaygroundProps {
  lessonIndex: number;
}

export function InteractivePlayground({ lessonIndex }: InteractivePlaygroundProps) {
  const { lang } = useDictionary();
  const items = [
    <ToolVsProcess lang={lang} />,
    <BottleneckMap lang={lang} />,
    <StackBuilder lang={lang} />,
    <DataFilter lang={lang} />,
    <FallbackScheme lang={lang} />,
    <RoiCalculator lang={lang} />,
    <ChangeSimulator lang={lang} />,
    <RoadmapGame lang={lang} />,
  ];

  return items[lessonIndex] ?? items[0];
}

/* ── Lesson 6: ROI Calculator (preserved) ────────────────── */
type Lang = 'ru' | 'en';

function RoiCalculator({ lang }: { lang: Lang }) {
  const [employees, setEmployees] = useState(4);
  const [salary, setSalary] = useState(90000);
  const [errors, setErrors] = useState(18);
  const [volume, setVolume] = useState(700);
  const [solution, setSolution] = useState(180000);
  const sim = useStepper(12, 550);

  const monthlyCurrent = employees * salary * 1.43 + errors * 3500;
  const monthlyAi = solution + volume * 35;
  const monthlySavings = Math.max(0, monthlyCurrent - monthlyAi);
  const setup = solution < 200000 ? 450000 : 1200000;
  const payback = monthlySavings ? Math.ceil(setup / monthlySavings) : 24;
  const currentMonth = sim.step + 1;

  return (
    <Shell
      title="Динамический ROI-калькулятор процесса"
      subtitle="Play запускает движение по месяцам: видно, где линии затрат пересекаются и когда проект окупается."
    >
      <div className="mb-5 flex flex-wrap justify-between gap-3">
        <StepperControls sim={sim} label={`месяц ${currentMonth}/12`} />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <Slider label="Сотрудников" value={employees} min={1} max={12} step={1} onChange={setEmployees} suffix="" />
          <Slider label="Средняя зарплата" value={salary} min={40000} max={180000} step={5000} onChange={setSalary} suffix=" ₽" />
          <Slider label="Ошибок в месяц" value={errors} min={0} max={60} step={1} onChange={setErrors} suffix="" />
          <Slider label="Заявок в месяц" value={volume} min={100} max={3000} step={100} onChange={setVolume} suffix="" />
          <Slider label="Стоимость ИИ в месяц" value={solution} min={60000} max={450000} step={30000} onChange={setSolution} suffix=" ₽" />
        </div>
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="grid gap-3 sm:grid-cols-2">
            <Metric label="Как есть" value={`${Math.round(monthlyCurrent / 1000)}k ₽`} tone="bad" />
            <Metric label="Как будет" value={`${Math.round(monthlyAi / 1000)}k ₽`} tone="good" />
            <Metric label="Экономия / мес" value={`${Math.round(monthlySavings / 1000)}k ₽`} tone="good" />
            <Metric label="Окупаемость" value={`${Math.min(payback, 24)} мес`} tone={payback <= 6 ? 'good' : payback <= 12 ? 'warn' : 'bad'} />
          </div>
          <div className="mt-6 h-48 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="relative flex h-full items-end gap-2">
              {Array.from({ length: 12 }).map((_, idx) => {
                const month = idx + 1;
                const height = Math.min(100, Math.max(8, (month * monthlySavings / setup) * 100));
                const active = idx === sim.step;
                return (
                  <div key={month} className="flex flex-1 flex-col items-center gap-2">
                    <motion.div
                      className={clsx('w-full rounded-t', active ? 'bg-zinc-900 dark:bg-zinc-50' : month >= payback ? 'bg-emerald-500' : 'bg-amber-400')}
                      animate={{ height: `${height}%` }}
                    />
                    <span className={clsx('text-[10px]', active ? 'font-bold text-zinc-900 dark:text-zinc-50' : 'text-zinc-400')}>{month}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

function Slider({ label, value, min, max, step, suffix, onChange }: {
  label: string; value: number; min: number; max: number; step: number; suffix: string; onChange: (value: number) => void;
}) {
  return (
    <label className="block rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <span className="mb-3 flex items-center justify-between gap-3 text-sm font-semibold text-zinc-700 dark:text-zinc-200">
        {label}
        <span className="font-mono text-zinc-500">{value.toLocaleString('ru-RU')}{suffix}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-zinc-900 dark:accent-zinc-100"
      />
    </label>
  );
}
