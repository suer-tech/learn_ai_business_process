import { useState } from 'react';
import { Bot, BriefcaseBusiness, CircleDollarSign, FileCheck2, Sparkles, Workflow } from 'lucide-react';
import { Shell, StepperControls, Metric, useStepper, BpmnCanvas, BStart, BEnd, BTask, BFlow, TokenStream, H, Elbow, type Lang, type NodeState } from './shared';

export function BottleneckMap({ lang }: { lang: Lang }) {
  const [fixed, setFixed] = useState(false);
  const sim = useStepper(5, fixed ? 550 : 1000);
  const st = (i: number): NodeState => i < sim.step ? 'complete' : i === sim.step ? 'active' : 'idle';

  // Snake layout: row 1 has stages 0-2, row 2 has stages 3-4 (right to left)
  const row1Y = 80;
  const row2Y = 250;
  const positions = [
    { x: 90,  y: row1Y },   // Заявка
    { x: 260, y: row1Y },   // Проверка
    { x: 430, y: row1Y },   // Генерация визуалов (bottleneck)
    { x: 430, y: row2Y },   // Публикация (below stage 3)
    { x: 230, y: row2Y },   // Оплата
  ];

  const stages = [
    { label: lang === 'ru' ? 'Заявка' : 'Request', icon: BriefcaseBusiness },
    { label: lang === 'ru' ? 'Проверка' : 'Verification', icon: FileCheck2 },
    { label: lang === 'ru' ? 'Генерация визуалов' : 'Visual generation', icon: Sparkles },
    { label: lang === 'ru' ? 'Публикация' : 'Publishing', icon: Workflow },
    { label: lang === 'ru' ? 'Оплата' : 'Payment', icon: CircleDollarSign },
  ];

  const tPos = [
    { x: 35, y: row1Y + 26 },
    { x: positions[0].x + 70, y: positions[0].y + 26, delay: 0.2 },
    { x: positions[1].x + 70, y: positions[1].y + 26, delay: 0.2 },
    { x: positions[2].x + 70, y: positions[2].y + 26, delay: fixed ? 0.3 : 10.0 }, // bottleneck
    { x: positions[3].x + 70, y: positions[3].y + 26, delay: 0.2 },
    { x: positions[4].x + 70, y: positions[4].y + 26, delay: 0.2 },
    { x: 165, y: row2Y + 26 },
  ];

  return (
    <Shell
      title={lang === 'ru' ? 'Тепловая карта узких мест' : 'Bottleneck heat map'}
      subtitle={lang === 'ru' ? 'Токены идут по цепочке. На третьем этапе образуется пробка, пока вы не поставите туда ИИ-модуль.' : 'Tokens flow through the chain. Stage 3 creates a bottleneck until you add an AI module.'}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <StepperControls sim={sim} onReset={() => { sim.reset(); setFixed(false); }}
          label={fixed ? (lang === 'ru' ? 'ИИ-модуль ускоряет поток' : 'AI module speeds up flow') : (lang === 'ru' ? 'на этапе 3 растет очередь' : 'queue growing at stage 3')} />
        <button type="button" onClick={() => setFixed(v => !v)}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white hover:bg-emerald-700">
          <Bot className="h-4 w-4" />
          {fixed ? (lang === 'ru' ? 'Убрать ИИ-модуль' : 'Remove AI module') : (lang === 'ru' ? 'Поставить ИИ-модуль' : 'Add AI module')}
        </button>
      </div>

      <BpmnCanvas viewBox="0 0 660 360">
        {/* Start event */}
        <BStart cx={35} cy={row1Y + 26} />

        {stages.map((s, i) => {
          const pos = positions[i];
          const isBottleneck = i === 2;
          let state: NodeState = st(i);
          if (isBottleneck && !fixed && state !== 'idle') state = 'error';
          if (isBottleneck && fixed) state = st(i) === 'idle' ? 'idle' : 'good';

          return (
            <g key={i}>
              {/* Flow arrows */}
              {i === 0 && (
                <BFlow d={H(49, row1Y + 26, pos.x, row1Y + 26)} tone={st(0) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 0} />
              )}
              {i === 1 && (
                <BFlow d={H(positions[0].x + 140, row1Y + 26, pos.x, row1Y + 26)} tone={st(1) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 1} />
              )}
              {i === 2 && (
                <BFlow d={H(positions[1].x + 140, row1Y + 26, pos.x, row1Y + 26)}
                  tone={isBottleneck && !fixed && sim.step >= 2 ? 'bad' : st(2) !== 'idle' ? 'accent' : 'neutral'}
                  anim={sim.step === 2} />
              )}
              {/* U-turn from stage 2 to stage 3 (row1 → row2) */}
              {i === 3 && (
                <BFlow
                  d={`M${positions[2].x + 140} ${row1Y + 26} L${positions[2].x + 160} ${row1Y + 26} L${positions[2].x + 160} ${row2Y + 26} L${pos.x + 140} ${row2Y + 26}`}
                  tone={st(3) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 3} />
              )}
              {/* Stage 3 to stage 4 (right to left on row2) */}
              {i === 4 && (
                <BFlow d={H(positions[3].x, row2Y + 26, pos.x + 140, row2Y + 26)} tone={st(4) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 4} />
              )}

              <BTask
                x={pos.x} y={pos.y}
                label={s.label} icon={s.icon}
                state={state}
                pulse={isBottleneck && !fixed && sim.step >= 2}
              />
              {/* Queue dots removed as TokenStream handles accumulation */}
              {/* AI badge on bottleneck when fixed */}
              {isBottleneck && fixed && (
                <g>
                  <rect x={pos.x + 100} y={pos.y - 22} width={36} height={20} rx={6} className="fill-emerald-100 stroke-emerald-400 dark:fill-emerald-900/40 dark:stroke-emerald-500" strokeWidth={1} />
                  <foreignObject x={pos.x + 108} y={pos.y - 21} width={18} height={18}>
                    <Bot className="h-[18px] w-[18px] text-emerald-600 dark:text-emerald-400" />
                  </foreignObject>
                </g>
              )}
            </g>
          );
        })}

        {/* End event */}
        <BFlow d={H(positions[4].x, row2Y + 26, 180, row2Y + 26)} tone={st(4) === 'complete' ? 'accent' : 'neutral'} />
        <BEnd cx={165} cy={row2Y + 26} />
      </BpmnCanvas>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Metric label={lang === 'ru' ? 'Пропускная способность' : 'Throughput'} value={fixed ? '10x' : '1x'} tone={fixed ? 'good' : 'bad'} />
        <Metric label={lang === 'ru' ? 'Стоимость этапа' : 'Stage cost'} value={fixed ? '-70%' : (lang === 'ru' ? 'красная зона' : 'red zone')} tone={fixed ? 'good' : 'bad'} />
        <Metric label={lang === 'ru' ? 'Очередь' : 'Queue'} value={fixed ? (lang === 'ru' ? '2 заявки' : '2 requests') : (lang === 'ru' ? '38 заявок' : '38 requests')} tone={fixed ? 'good' : 'bad'} />
      </div>
    </Shell>
  );
}
