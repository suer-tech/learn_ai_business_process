import { useState } from 'react';
import { BrainCircuit, CircleDollarSign, Database, ShieldCheck, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import { Shell, StepperControls, Metric, useStepper, BpmnCanvas, BStart, BEnd, BTask, BGw, BFlow, BDots, TokenStream, H, Elbow, type Lang, type NodeState } from './shared';

export function DataFilter({ lang }: { lang: Lang }) {
  const [cleaner, setCleaner] = useState(false);
  const sim = useStepper(cleaner ? 5 : 4, 850);
  const st = (i: number): NodeState => i < sim.step ? 'complete' : i === sim.step ? 'active' : 'idle';

  const dirtyPos = [
    { x: 35, y: 140 },
    { x: 160, y: 140, delay: 0.3 },
    { x: 390, y: 140, delay: 1.0 }, // bottleneck
    { x: 600, y: 140, delay: 0.3 },
    { x: 750, y: 140 },
  ];
  const cleanPos = [
    { x: 30, y: 180 },
    { x: 145, y: 180, delay: 0.3 },
    { x: 325, y: 180 },
    { x: 450, y: 180 },
    { x: 590, y: 90, delay: 0.3 },
    { x: 740, y: 90 },
  ];

  return (
    <Shell
      title={lang === 'ru' ? 'Фильтр мусорных данных' : 'Junk data filter'}
      subtitle={lang === 'ru' ? 'Без очистки серые токены попадают в модель и портят бизнес-решения.' : 'Without cleaning, junk data reaches the model and corrupts business decisions.'}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <StepperControls sim={sim} label={cleaner ? (lang === 'ru' ? 'мусор отсекается до ИИ' : 'junk filtered before AI') : (lang === 'ru' ? 'мусор попадает в модель' : 'junk reaches the model')} />
        <button type="button" onClick={() => { setCleaner(true); sim.reset(); }}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-zinc-900 px-4 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
          <ShieldCheck className="h-4 w-4" />
          {lang === 'ru' ? 'Добавить очистку данных' : 'Add data cleaning'}
        </button>
      </div>

      {!cleaner ? (
        /* ── Without cleaning ─── */
        <BpmnCanvas viewBox="0 0 800 280">
          <BStart cx={35} cy={140} />
          <BFlow d={H(49, 140, 90, 140)} tone={st(0) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 0} />
          <TokenStream nodes={dirtyPos} playing={sim.playing} tone="bad" />
          <BTask x={90} y={114} label={lang === 'ru' ? 'База данных' : 'Database'} icon={Database} state={st(0)} />

          <BFlow d={H(230, 140, 320, 140)} tone={st(1) !== 'idle' ? 'bad' : 'neutral'} anim={sim.step === 1} />
          <BTask x={320} y={114} label={lang === 'ru' ? 'Нейросеть' : 'AI Model'} icon={BrainCircuit} state={st(1) === 'idle' ? 'idle' : 'error'} />

          <BFlow d={H(460, 140, 530, 140)} tone={st(2) !== 'idle' ? 'bad' : 'neutral'} anim={sim.step === 2} />
          <BTask x={530} y={114} label={lang === 'ru' ? 'Бизнес-решение' : 'Business decision'} icon={CircleDollarSign} state={st(2) === 'idle' ? 'idle' : 'error'} />

          <BFlow d={H(670, 140, 730, 140)} tone={st(3) !== 'idle' ? 'bad' : 'neutral'} anim={sim.step === 3} />
          <BEnd cx={750} cy={140} ok={false} />
        </BpmnCanvas>
      ) : (
        /* ── With cleaning ─── */
        <BpmnCanvas viewBox="0 0 780 400">
          <BStart cx={30} cy={180} />
          <BFlow d={H(44, 180, 75, 180)} tone={st(0) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 0} />
          <TokenStream nodes={cleanPos} playing={sim.playing} tone="good" />
          <BTask x={75} y={154} label={lang === 'ru' ? 'База данных' : 'Database'} icon={Database} state={st(0)} />

          <BFlow d={H(215, 180, 255, 180)} tone={st(1) !== 'idle' ? 'good' : 'neutral'} anim={sim.step === 1} />
          <BTask x={255} y={154} label={lang === 'ru' ? 'Очистка данных' : 'Data cleaning'} icon={ShieldCheck} state={st(1) === 'idle' ? 'idle' : 'good'} />

          <BFlow d={H(395, 180, 430, 180)} tone={st(2) !== 'idle' ? 'good' : 'neutral'} anim={sim.step === 2} />
          <BGw cx={450} cy={180} state={st(2)} />

          {/* Clean data → AI (top branch) */}
          <BFlow d={Elbow(468, 180, 520, 90)} tone="good" anim={sim.step === 3} label={lang === 'ru' ? 'чистые' : 'clean'} lx={496} ly={128} />
          <BTask x={520} y={64} label={lang === 'ru' ? 'Нейросеть' : 'AI Model'} icon={BrainCircuit} state={st(3) === 'idle' ? 'idle' : 'good'} />
          <BFlow d={H(660, 90, 690, 90)} tone={st(3) !== 'idle' ? 'good' : 'neutral'} />
          <BTask x={690} y={64} w={90} label={lang === 'ru' ? 'Решение' : 'Decision'} icon={CircleDollarSign} state={st(4) === 'idle' ? 'idle' : 'good'} />
          <BEnd cx={800} cy={90} />

          {/* Junk → rejected (bottom branch) */}
          <BFlow d={Elbow(468, 180, 520, 300)} tone="bad" label={lang === 'ru' ? 'мусор' : 'junk'} lx={496} ly={248} />
          <BTask x={520} y={274} w={120} label={lang === 'ru' ? 'Отброшено' : 'Rejected'} icon={XCircle} state="error" />
          <BEnd cx={660} cy={300} ok={false} />
        </BpmnCanvas>
      )}

      {/* Data tokens pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {[
          { t: lang === 'ru' ? 'чистые' : 'clean', clean: true },
          { t: lang === 'ru' ? 'дубликат' : 'duplicate', clean: false },
          { t: lang === 'ru' ? 'устарело' : 'outdated', clean: false },
          { t: lang === 'ru' ? 'чистые' : 'clean', clean: true },
          { t: lang === 'ru' ? 'мусор' : 'junk', clean: false },
        ].map((d, i) => (
          <motion.span key={i}
            className={clsx('rounded-full px-3 py-1 text-xs font-semibold',
              cleaner && !d.clean ? 'bg-zinc-200 text-zinc-500 line-through dark:bg-zinc-800 dark:text-zinc-500'
                : d.clean ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                  : 'bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
            )}
            animate={{ y: sim.playing ? [0, -3, 0] : 0 }}
            transition={{ repeat: sim.playing ? Infinity : 0, duration: 0.7, delay: i * 0.04 }}
          >{d.t}</motion.span>
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Metric label={cleaner ? (lang === 'ru' ? 'Прибыль' : 'Profit') : (lang === 'ru' ? 'Убытки' : 'Losses')} value={cleaner ? '+420 000 ₽' : '-180 000 ₽'} tone={cleaner ? 'good' : 'bad'} />
        <Metric label={lang === 'ru' ? 'Качество решений' : 'Decision quality'} value={cleaner ? '92%' : '48%'} tone={cleaner ? 'good' : 'bad'} />
      </div>
    </Shell>
  );
}
