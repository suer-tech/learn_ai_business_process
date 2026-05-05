import { useState } from 'react';
import { AlertTriangle, BrainCircuit, CheckCircle2, FileCheck2, GitBranch, Layers3, Users, Workflow } from 'lucide-react';
import { Shell, ToggleButton, StepperControls, Metric, useStepper, BpmnCanvas, BStart, BEnd, BTask, BGw, BFlow, TokenStream, H, Elbow, type Lang, type NodeState } from './shared';

export function StackBuilder({ lang }: { lang: Lang }) {
  const [choice, setChoice] = useState<'zoo' | 'hub'>('zoo');
  const zoo = choice === 'zoo';
  const sim = useStepper(zoo ? 7 : 6, 900);
  const st = (i: number): NodeState => i < sim.step ? 'complete' : i === sim.step ? 'active' : 'idle';

  const hubPos = [
    { x: 30, y: 150 },
    { x: 140, y: 150, delay: 0.3 },
    { x: 320, y: 150, delay: 0.3 },
    { x: 500, y: 150, delay: 0.3 },
    { x: 680, y: 150, delay: 0.3 },
    { x: 790, y: 150 },
  ];
  
  const zooPos = [
    { x: 35, y: 170 },
    { x: 150, y: 170, delay: 0.3 },
    { x: 280, y: 170 },
    { x: 470, y: 196, delay: 1.0 }, // Middle service
    { x: 585, y: 196 },
  ];

  return (
    <Shell
      title={lang === 'ru' ? 'Конструктор ИИ-стека' : 'AI stack builder'}
      subtitle={lang === 'ru' ? 'Сравните зоопарк разрозненных сервисов с единым зеленым хабом.' : 'Compare a zoo of separate services with a single green hub.'}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <ToggleButton active={zoo} onClick={() => { setChoice('zoo'); sim.reset(); }}>
            {lang === 'ru' ? '5 разных сервисов' : '5 separate services'}
          </ToggleButton>
          <ToggleButton active={!zoo} onClick={() => { setChoice('hub'); sim.reset(); }}>
            {lang === 'ru' ? 'Единая платформа' : 'Single platform'}
          </ToggleButton>
        </div>
        <StepperControls sim={sim} label={zoo ? (lang === 'ru' ? 'задача прыгает между окнами' : 'task jumps between windows') : (lang === 'ru' ? 'задача идет через хаб' : 'task goes through hub')} />
      </div>

      {zoo ? (
        /* ── Zoo: gateway → 5 parallel branches ─── */
        <BpmnCanvas viewBox="0 0 800 340" minW={700}>
          <BStart cx={35} cy={170} />
          <BFlow d={H(49, 170, 80, 170)} tone={st(0) !== 'idle' ? 'warn' : 'neutral'} anim={sim.step === 0} />
          <BTask x={80} y={144} label={lang === 'ru' ? 'Отдел' : 'Department'} icon={Users} state={st(0)} />
          <BFlow d={H(220, 170, 260, 170)} tone={st(1) !== 'idle' ? 'warn' : 'neutral'} anim={sim.step === 1} />
          <BGw cx={280} cy={170} state={st(1)} />

          {/* 5 parallel AI services */}
          <TokenStream nodes={zooPos} playing={sim.playing} tone="warn" />

          {['Text AI', 'Image AI', 'Audio AI', 'Docs AI', 'Video AI'].map((name, i) => {
            const yy = 40 + i * 65;
            const isActive = sim.step >= 2 && (sim.step - 2) === i;
            return (
              <g key={name}>
                <BFlow d={Elbow(298, 170, 400, yy + 26, 350)} tone="warn" anim={isActive} />
                <BTask x={400} y={yy} w={120} label={name} icon={BrainCircuit}
                  state={isActive ? 'active' : sim.step > i + 2 ? 'complete' : 'idle'} />
                <BFlow d={H(520, yy + 26, 570, yy + 26)} tone="warn" />
                <BEnd cx={585} cy={yy + 26} ok={false} />
              </g>
            );
          })}
        </BpmnCanvas>
      ) : (
        /* ── Hub: linear flow through aggregator ─── */
        <BpmnCanvas viewBox="0 0 800 300">
          <BStart cx={30} cy={150} />
          <BFlow d={H(44, 150, 70, 150)} tone={st(0) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 0} />
          
          <TokenStream nodes={hubPos} playing={sim.playing} tone="good" />

          <BTask x={70} y={124} label={lang === 'ru' ? 'Отдел' : 'Department'} icon={Users} state={st(0)} />
          <BFlow d={H(210, 150, 250, 150)} tone={st(1) !== 'idle' ? 'good' : 'neutral'} anim={sim.step === 1} />
          <BTask x={250} y={124} label={lang === 'ru' ? 'Агрегатор' : 'Aggregator'} icon={Layers3} state={st(1) === 'idle' ? 'idle' : 'good'} />
          <BFlow d={H(390, 150, 430, 150)} tone={st(2) !== 'idle' ? 'good' : 'neutral'} anim={sim.step === 2} />
          <BTask x={430} y={124} label="CRM / 1C" icon={GitBranch} state={st(2)} />
          <BFlow d={H(570, 150, 610, 150)} tone={st(3) !== 'idle' ? 'good' : 'neutral'} anim={sim.step === 3} />
          <BTask x={610} y={124} label={lang === 'ru' ? 'Отчёт' : 'Report'} icon={FileCheck2} state={st(3)} />
          <BFlow d={H(750, 150, 775, 150)} tone={st(4) !== 'idle' ? 'good' : 'neutral'} anim={sim.step === 4} />
          <BEnd cx={790} cy={150} />
        </BpmnCanvas>
      )}

      <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
        {zoo ? (
          <p className="flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4" />
            {lang === 'ru' ? 'Зоопарк нейросетей: бюджет растет, интерфейсы множатся, оплата усложняется.' : 'AI zoo: budget grows, interfaces multiply, payments get complex.'}
          </p>
        ) : (
          <div className="flex flex-wrap gap-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4" />{lang === 'ru' ? 'Оплата по счету' : 'Invoice payment'}</span>
            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4" />{lang === 'ru' ? 'Единое окно' : 'Single window'}</span>
            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4" />{lang === 'ru' ? 'Контроль доступа' : 'Access control'}</span>
          </div>
        )}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Metric label={lang === 'ru' ? 'Бюджет' : 'Budget'} value={zoo ? '↑ 5 счетов' : (lang === 'ru' ? 'контроль' : 'controlled')} tone={zoo ? 'bad' : 'good'} />
        <Metric label={lang === 'ru' ? 'Удобство команды' : 'Team convenience'} value={zoo ? '15%' : '95%'} tone={zoo ? 'bad' : 'good'} />
      </div>
    </Shell>
  );
}
