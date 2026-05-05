import { useState } from 'react';
import { Bot, FileCheck2, MessageSquareWarning, Users } from 'lucide-react';
import { Shell, ToggleButton, StepperControls, Metric, useStepper, BpmnCanvas, BStart, BEnd, BTask, BGw, BFlow, BDots, TokenStream, H, Elbow, type Lang, type NodeState } from './shared';

export function ToolVsProcess({ lang }: { lang: Lang }) {
  const [mode, setMode] = useState<'tool' | 'process' | 'around'>('tool');
  const isTool = mode === 'tool';
  const stepsCount = mode === 'around' ? 6 : 5;
  const sim = useStepper(stepsCount);

  const st = (i: number): NodeState => i < sim.step ? 'complete' : i === sim.step ? 'active' : 'idle';

  const toolPos = [
    { x: 35, y: 210 },
    { x: 150, y: 210, delay: 0.5 },
    { x: 320, y: 210, delay: 1.0 }, // Сотрудник
    { x: 320, y: 86, delay: 0.3 },  // ИИ
    { x: 380, y: 210, delay: 1.0 }, // Сотрудник
    { x: 540, y: 210, delay: 0.5 },
    { x: 680, y: 210 },
  ];
  const processPos = [
    { x: 30, y: 170 },
    { x: 140, y: 170, delay: 0.3 },
    { x: 325, y: 170, delay: 0.3 },
    { x: 450, y: 170 }, // gw
    { x: 595, y: 80, delay: 0.3 },
    { x: 728, y: 80 },
  ];
  const newProcessPos = [
    { x: 30, y: 170 },
    { x: 145, y: 170, delay: 0.3 },
    { x: 330, y: 170, delay: 0.3 },
    { x: 515, y: 170, delay: 1.5 },
    { x: 680, y: 170, delay: 0.3 },
    { x: 800, y: 170 },
  ];
  const around80Pos = [
    { x: 30, y: 170 },
    { x: 145, y: 170, delay: 0.3 },
    { x: 330, y: 170, delay: 0.3 },
    { x: 450, y: 170 }, // gw
    { x: 595, y: 80, delay: 0.3 },
    { x: 872, y: 80 },
  ];
  const around20Pos = [
    { x: 30, y: 170 },
    { x: 145, y: 170, delay: 0.3 },
    { x: 330, y: 170, delay: 0.3 },
    { x: 450, y: 170 }, // gw
    { x: 595, y: 275, delay: 1.5 }, // Employee
    { x: 760, y: 275, delay: 0.3 },
    { x: 872, y: 275 },
  ];

  return (
    <Shell
      title={lang === 'ru' ? 'Схема разрыва: инструмент vs процесс' : 'Gap diagram: tool vs process'}
      subtitle={lang === 'ru' ? 'Запустите токен и посмотрите, как меняется путь заявки на каждой из трёх ступеней внедрения ИИ.' : 'Run the token and see how the request path changes with two AI implementation methods.'}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <ToggleButton active={mode === 'tool'} onClick={() => { setMode('tool'); sim.reset(); }}>
            {lang === 'ru' ? 'ИИ как инструмент' : 'AI as tool'}
          </ToggleButton>
          <ToggleButton active={mode === 'process'} onClick={() => { setMode('process'); sim.reset(); }}>
            {lang === 'ru' ? 'ИИ в процессе' : 'AI in process'}
          </ToggleButton>
          <ToggleButton active={mode === 'around'} onClick={() => { setMode('around'); sim.reset(); }}>
            {lang === 'ru' ? 'Процесс вокруг ИИ' : 'Process around AI'}
          </ToggleButton>
        </div>
        <StepperControls sim={sim} label={`${lang === 'ru' ? 'шаг' : 'step'} ${sim.step + 1}/5`} />
      </div>

      {mode === 'tool' ? (
        /* ── Tool mode: linear + side loop to AI ─── */
        <BpmnCanvas viewBox="0 0 760 320">
          <BStart cx={35} cy={210} />
          <BFlow d={H(49, 210, 80, 210)} tone={st(0) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 0} />

          <TokenStream key={mode} nodes={toolPos} playing={sim.playing} tone="accent" step={sim.step} />

          <BTask x={80} y={184} label={lang === 'ru' ? 'Новая заявка' : 'New request'} icon={MessageSquareWarning} state={st(0)} />
          <BFlow d={H(220, 210, 270, 210)} tone={st(1) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 1} />
          <BTask x={270} y={184} label={lang === 'ru' ? 'Сотрудник' : 'Employee'} icon={Users} state={st(1)} />

          {/* Side loop: Employee ↔ AI */}
          <BTask x={270} y={60} w={140} label={lang === 'ru' ? 'Нейросеть (ИИ)' : 'AI Model'} icon={Bot} state={sim.step >= 2 ? 'good' : 'idle'} />
          <BFlow d={`M320 178 L320 118`} tone="warn" anim={sim.step === 2} label={lang === 'ru' ? 'копирует' : 'copy'} lx={280} ly={150} />
          <BFlow d={`M380 118 L380 178`} tone="warn" anim={sim.step === 3} label={lang === 'ru' ? 'обратно' : 'back'} lx={420} ly={150} />

          <BFlow d={H(410, 210, 470, 210)} tone={st(3) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 3} />
          <BTask x={470} y={184} label={lang === 'ru' ? 'Ответ клиенту' : 'Reply to client'} icon={FileCheck2} state={st(3)} />
          <BFlow d={H(610, 210, 660, 210)} tone={st(4) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 4} />
          <BEnd cx={680} cy={210} />

          {/* Time label */}
          <text x={680} y={245} textAnchor="middle" className="text-[10px] font-semibold fill-amber-600 dark:fill-amber-400">~2 {lang === 'ru' ? 'часа' : 'hours'}</text>
        </BpmnCanvas>
      ) : mode === 'process' ? (
        /* ── New Process mode: client review -> AI agent -> employee -> Reply to client -> end ─── */
        <BpmnCanvas viewBox="0 0 840 320">
          <BStart cx={30} cy={170} />
          <BFlow d={H(44, 170, 75, 170)} tone="accent" anim={sim.step === 0} />

          <TokenStream key={mode} nodes={newProcessPos} playing={sim.playing} tone="good" step={sim.step} />

          <BTask x={75} y={144} label={lang === 'ru' ? 'Новая заявка' : 'New request'} icon={MessageSquareWarning} state={st(0)} />
          <BFlow d={H(215, 170, 260, 170)} tone={st(1) !== 'idle' ? 'good' : 'neutral'} anim={sim.step === 1} />

          <BTask x={260} y={144} label={lang === 'ru' ? 'ИИ-агент' : 'AI agent'} icon={Bot} state={st(1) === 'idle' ? 'idle' : 'good'} />
          <BFlow d={H(400, 170, 445, 170)} tone={st(2) !== 'idle' ? 'good' : 'neutral'} anim={sim.step === 2} />

          <BTask x={445} y={144} label={lang === 'ru' ? 'Сотрудник' : 'Employee'} icon={Users} state={st(2) === 'idle' ? 'idle' : 'good'} />
          <BFlow d={H(585, 170, 615, 170)} tone={st(3) !== 'idle' ? 'good' : 'neutral'} anim={sim.step === 3} />

          <BTask x={615} y={144} label={lang === 'ru' ? 'Ответ клиенту' : 'Reply to client'} icon={FileCheck2} state={st(3) === 'idle' ? 'idle' : 'good'} />
          <BFlow d={H(755, 170, 786, 170)} tone={st(4) !== 'idle' ? 'good' : 'neutral'} anim={sim.step === 4} />

          <BEnd cx={800} cy={170} />

          {/* Time label */}
          <text x={800} y={205} textAnchor="middle" className="text-[10px] font-semibold fill-emerald-600 dark:fill-emerald-400">~1 {lang === 'ru' ? 'час' : 'hour'}</text>
        </BpmnCanvas>
      ) : (
        /* ── Process around AI mode: Gateway with 80% Reply to client, 20% Employee ─── */
        <BpmnCanvas viewBox="0 0 910 360">
          <BStart cx={30} cy={170} />
          <BFlow d={H(44, 170, 75, 170)} tone="accent" anim={sim.step === 0} />

          <TokenStream key={`${mode}-80`} nodes={around80Pos} playing={sim.playing} tone="good" prob={0.8} step={sim.step} />
          <TokenStream key={`${mode}-20`} nodes={around20Pos} playing={sim.playing} tone="accent" prob={0.2} step={sim.step} />

          <BTask x={75} y={144} label={lang === 'ru' ? 'Новая заявка' : 'New request'} icon={MessageSquareWarning} state={st(0)} />
          <BFlow d={H(215, 170, 260, 170)} tone={st(1) !== 'idle' ? 'good' : 'neutral'} anim={sim.step === 1} />
          <BTask x={260} y={144} label={lang === 'ru' ? 'ИИ-агент' : 'AI agent'} icon={Bot} state={st(1) === 'idle' ? 'idle' : 'good'} />
          <BFlow d={H(400, 170, 422, 170)} tone={st(2) !== 'idle' ? 'good' : 'neutral'} anim={sim.step === 2} />

          {/* Gateway */}
          <BGw cx={450} cy={170} state={st(2)} />

          {/* 80% branch (top) */}
          <BFlow d={Elbow(478, 170, 530, 80)} tone="good" anim={sim.step === 3} label="80%" lx={480} ly={116} />
          <BTask x={530} y={54} w={130} label={lang === 'ru' ? 'Ответ клиенту' : 'Reply to client'} icon={FileCheck2} state={sim.step === 3 ? 'good' : sim.step > 3 ? 'complete' : 'idle'} />
          <BFlow d={H(660, 80, 856, 80)} tone="good" anim={sim.step === 4 || sim.step === 5} />
          <BEnd cx={872} cy={80} />
          <text x={872} y={115} textAnchor="middle" className="text-[10px] font-semibold fill-emerald-600 dark:fill-emerald-400">~5 {lang === 'ru' ? 'мин' : 'min'}</text>

          {/* 20% branch (bottom) */}
          <BFlow d={Elbow(478, 170, 530, 275)} tone="accent" anim={sim.step === 3} label="20%" lx={480} ly={232} />
          <BTask x={530} y={249} w={130} label={lang === 'ru' ? 'Сотрудник' : 'Employee'} icon={Users} state={sim.step === 3 ? 'active' : sim.step > 3 ? 'complete' : 'idle'} />
          <BFlow d={H(660, 275, 695, 275)} tone={sim.step >= 4 ? 'accent' : 'neutral'} anim={sim.step === 4} />
          <BTask x={695} y={249} w={130} label={lang === 'ru' ? 'Ответ клиенту' : 'Reply to client'} icon={FileCheck2} state={sim.step === 4 ? 'active' : sim.step > 4 ? 'good' : 'idle'} />
          <BFlow d={H(825, 275, 856, 275)} tone={sim.step >= 5 ? 'good' : 'neutral'} anim={sim.step === 5} />
          <BEnd cx={872} cy={275} />
        </BpmnCanvas>
      )}

      <div className="mt-5 grid gap-4 lg:grid-cols-4">
        <div className="flex flex-col justify-start rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300 lg:col-span-3">
          <h4 className="font-bold text-base text-indigo-600 dark:text-indigo-400 mb-1">
            {lang === 'en' ? (
              isTool ? 'Early phase of AI implementation' :
                mode === 'process' ? 'Consolidation of AI as an integral part of the process' :
                  'Progressive approach'
            ) : (
              isTool ? 'Ранняя фаза внедрения ИИ' :
                mode === 'process' ? 'Закрепление ИИ как неотъемлемой части процесса' :
                  'Прогрессивный подход'
            )}
          </h4>
          <p>
            {lang === 'en' ? (
              isTool ? 'Employees manage the process themselves, using AI models as tools.' :
                mode === 'process' ? 'Automation of AI interactions, creation of agents, employees act as validators in the Human in the loop concept. The overall speed still depends on humans.' :
                  'Agents and sub-agents with different roles manage the process, validate the result, and finish the process. Time and cost are significantly reduced. Depending on the criticality, humans may still participate in exceptional cases.'
            ) : (
              isTool ? 'Сотрудники сами управляют процессом, используя нейросети как инструмент.' :
                mode === 'process' ? 'Автоматизация взаимодействия с нейросетями, создание агентов, сотрудники выступают валидаторами результата в концепции работы Human in the loop. Скорость всего процесса все еще зависит от человека.' :
                  'AI-first: агенты и субагенты с различными ролями сами управляют процессом, валидируют результат и завершают процесс. Время и стоимость обработки всего процесса значительно снижаются. Зачастую требуется перестроение существующих процессов с нуля. В зависимости от процесса и важности результата, человек все еще может принимать участие в критических ситуациях.'
            )}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:col-span-1 lg:grid-cols-1">
          <Metric label="SLA" value={isTool ? (lang === 'ru' ? '2 часа' : '2 hours') : mode === 'process' ? (lang === 'ru' ? '1 час' : '1 hour') : (lang === 'ru' ? '5-15 мин' : '5-15 mins')} tone={isTool ? 'warn' : 'good'} />
          <Metric label={lang === 'ru' ? 'Стоимость' : 'Cost'} value={isTool ? '- 10-20%' : mode === 'process' ? '- 30-50%' : '- 70-90%'} tone={isTool ? 'neutral' : 'good'} />
          <Metric label={lang === 'ru' ? 'Усталость' : 'Fatigue'} value={isTool ? (lang === 'ru' ? 'растет' : 'growing') : mode === 'process' ? (lang === 'ru' ? 'средняя' : 'medium') : (lang === 'ru' ? 'минимум' : 'minimum')} tone={isTool ? 'bad' : mode === 'process' ? 'warn' : 'good'} />
        </div>
      </div>
    </Shell>
  );
}
