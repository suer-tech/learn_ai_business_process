import { useState } from 'react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import { Users } from 'lucide-react';
import { Shell, ToggleButton, StepperControls, Metric, useStepper, BpmnCanvas, BStart, BEnd, BTask, BFlow, TokenStream, H, Elbow, type Lang } from './shared';

export function ChangeSimulator({ lang }: { lang: Lang }) {
  const [mode, setMode] = useState<'hard' | 'soft'>('soft');
  const sim = useStepper(5, 900);
  const hard = mode === 'hard';

  const personLabel = (i: number) => {
    if (hard && sim.step >= i) return lang === 'ru' ? 'Саботаж' : 'Sabotage';
    if (!hard && i === 0 && sim.step >= i) return lang === 'ru' ? 'Суперпользователь' : 'Super user';
    return `${lang === 'ru' ? 'Команда' : 'Team'} ${i + 1}`;
  };

  const hardPos = [
    { x: 50, y: 110 },
    { x: 262, y: 110, delay: 0.2 },
    { x: 367, y: 110, delay: 0.2 },
    { x: 472, y: 110, delay: 0.2 },
    { x: 577, y: 110, delay: 0.2 },
    { x: 682, y: 110, delay: 0.2 },
  ];

  return (
    <Shell
      title={lang === 'ru' ? 'Симулятор сопротивления команды' : 'Team resistance simulator'}
      subtitle={lang === 'ru' ? 'Резкий рывок краснит отдел, пошаговый пилот рождает суперпользователей.' : 'A sudden push turns the department red, a step-by-step pilot creates super users.'}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <ToggleButton active={hard} onClick={() => { setMode('hard'); sim.reset(); }}>
            {lang === 'ru' ? 'Внедрить все завтра' : 'Deploy everything tomorrow'}
          </ToggleButton>
          <ToggleButton active={!hard} onClick={() => { setMode('soft'); sim.reset(); }}>
            {lang === 'ru' ? 'Пошаговое внедрение' : 'Step-by-step deployment'}
          </ToggleButton>
        </div>
        <StepperControls sim={sim} label={hard ? (lang === 'ru' ? 'сопротивление растет' : 'resistance grows') : (lang === 'ru' ? 'опыт передается команде' : 'experience transfers to team')} />
      </div>

      {hard ? (
        /* ── Hard mode: all people turn red ─── */
        <BpmnCanvas viewBox="0 0 800 220" minW={600}>
          <BStart cx={30} cy={110} />
          <BFlow d={H(44, 110, 70, 110)} tone="bad" anim={sim.playing} />

          {/* Lever */}
          <BTask x={70} y={84} w={130} label={lang === 'ru' ? '⚡ 100% сразу' : '⚡ 100% at once'} icon={Users} state="error" pulse />

          <BFlow d={H(200, 110, 240, 110)} tone="bad" anim={sim.playing} />

          {/* 5 people in a row */}
          <BStart cx={50} cy={110} />
          <TokenStream nodes={hardPos} playing={sim.playing} tone="bad" />
          {Array.from({ length: 5 }).map((_, i) => {
            const x = 240 + i * 105;
            const reached = sim.step >= i;
            return (
              <g key={i}>
                {i > 0 && <BFlow d={H(x - 5, 110, x, 110)} tone={reached ? 'bad' : 'neutral'} />}
                {/* Person circle */}
                <circle cx={x + 22} cy={110} r={20} className={clsx('stroke-[1.5]', reached ? 'fill-red-100 stroke-red-400 dark:fill-red-950/60 dark:stroke-red-500' : 'fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700')} />
                <foreignObject x={x + 12} y={100} width={20} height={20}>
                  <Users className={clsx('h-5 w-5', reached ? 'text-red-600 dark:text-red-400' : 'text-zinc-400')} />
                </foreignObject>
                <text x={x + 22} y={140} textAnchor="middle" className={clsx('text-[9px] font-semibold', reached ? 'fill-red-500' : 'fill-zinc-400')}>
                  {reached ? (lang === 'ru' ? 'Саботаж' : 'Sabotage') : `#${i + 1}`}
                </text>
              </g>
            );
          })}
        </BpmnCanvas>
      ) : (
        /* ── Soft mode: gradual green spread ─── */
        <BpmnCanvas viewBox="0 0 800 280" minW={650}>
          <BStart cx={25} cy={140} />
          <BFlow d={H(39, 140, 60, 140)} tone="good" anim={sim.step === 0} />

          {/* Training task */}
          <BTask x={60} y={114} w={120} label={lang === 'ru' ? 'Обучение' : 'Training'} state={sim.step >= 0 ? 'good' : 'idle'} />
          <BFlow d={H(180, 140, 220, 140)} tone={sim.step >= 1 ? 'good' : 'neutral'} anim={sim.step === 0} />

          {/* Super user (person 1) */}
          <g>
            <circle cx={252} cy={140} r={22} className={clsx('stroke-[1.5]', sim.step >= 0 ? 'fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500' : 'fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700')} />
            <foreignObject x={242} y={130} width={20} height={20}>
              <Users className={clsx('h-5 w-5', sim.step >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-400')} />
            </foreignObject>
            <text x={252} y={172} textAnchor="middle" className="text-[9px] font-bold fill-emerald-600 dark:fill-emerald-400">
              {lang === 'ru' ? 'Супер-\nпользователь' : 'Super\nuser'}
            </text>
            {sim.step >= 0 && <motion.circle cx={252} cy={140} r={24} className="fill-none stroke-emerald-400/40" strokeWidth={2} animate={{ r: [24, 30, 24], opacity: [0.6, 0, 0.6] }} transition={{ repeat: Infinity, duration: 2 }} />}
          </g>

          {/* Fan-out arrows to other 4 people */}
          {Array.from({ length: 4 }).map((_, i) => {
            const yTarget = 60 + i * 55;
            const xTarget = 420;
            const reached = sim.step >= i + 1;
            return (
              <g key={i}>
                <BFlow d={Elbow(274, 140, xTarget, yTarget, 340)} tone={reached ? 'good' : 'neutral'} anim={sim.step === i + 1} />
                <circle cx={xTarget + 22} cy={yTarget} r={18} className={clsx('stroke-[1.5]', reached ? 'fill-emerald-100 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500' : 'fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700')} />
                <foreignObject x={xTarget + 12} y={yTarget - 10} width={20} height={20}>
                  <Users className={clsx('h-5 w-5', reached ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-400')} />
                </foreignObject>
                <text x={xTarget + 55} y={yTarget + 4} className={clsx('text-[9px] font-semibold', reached ? 'fill-emerald-600 dark:fill-emerald-400' : 'fill-zinc-400')}>
                  {personLabel(i + 1)}
                </text>
                <TokenStream nodes={[{ x: 274, y: 140 }, { x: xTarget, y: yTarget, delay: 0.2 }]} playing={sim.playing && reached} tone="good" speed={150} />
              </g>
            );
          })}
        </BpmnCanvas>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Metric label={lang === 'ru' ? 'Эффективность' : 'Efficiency'} value={hard ? '38%' : `${55 + sim.step * 8}%`} tone={hard ? 'bad' : 'good'} />
        <Metric label={lang === 'ru' ? 'Доверие команды' : 'Team trust'} value={hard ? (lang === 'ru' ? 'низкое' : 'low') : sim.step > 2 ? (lang === 'ru' ? 'высокое' : 'high') : (lang === 'ru' ? 'растет' : 'growing')} tone={hard ? 'bad' : 'good'} />
      </div>
    </Shell>
  );
}
