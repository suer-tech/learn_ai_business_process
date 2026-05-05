import { useState } from 'react';
import { Bot, GitBranch, Hand, MessageSquareWarning, XCircle } from 'lucide-react';
import { Shell, StepperControls, Metric, useStepper, BpmnCanvas, BStart, BEnd, BTask, BGw, BFlow, TokenStream, H, Elbow, type Lang, type NodeState } from './shared';

export function FallbackScheme({ lang }: { lang: Lang }) {
  const [rule, setRule] = useState(false);
  const sim = useStepper(rule ? 5 : 4, 1000);
  const st = (i: number): NodeState => i < sim.step ? 'complete' : i === sim.step ? 'active' : 'idle';

  const nofbPos = [
    { x: 35, y: 130 },
    { x: 160, y: 130, delay: 0.3 }, // 90+70
    { x: 360, y: 130, delay: 0.3 }, // 290+70
    { x: 570, y: 130, delay: 1.0 }, // 500+70 (bottleneck)
    { x: 720, y: 130 },
  ];
  const fbPos = [
    { x: 30, y: 190 },
    { x: 145, y: 190, delay: 0.3 }, // 75+70
    { x: 325, y: 190, delay: 0.3 }, // 255+70
    { x: 450, y: 190 }, // gw
    { x: 605, y: 80, delay: 0.5 },  // 530+75
    { x: 738, y: 80 },
  ];

  return (
    <Shell
      title={lang === 'ru' ? 'Схема перехвата: fallback' : 'Fallback interception scheme'}
      subtitle={lang === 'ru' ? 'Сложная жалоба не должна упираться в сухой ответ. Настройте ветку: негативная эмоция → живой менеджер.' : 'Complex complaints should not get a dry response. Set up branching: negative emotion → live manager.'}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <StepperControls sim={sim} label={rule ? (lang === 'ru' ? 'сложный токен перехвачен' : 'complex token intercepted') : (lang === 'ru' ? 'сложный токен теряется' : 'complex token lost')} />
        <button type="button" onClick={() => { setRule(true); sim.reset(); }}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-zinc-900 px-4 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
          <GitBranch className="h-4 w-4" />
          {lang === 'ru' ? 'Настроить fallback' : 'Configure fallback'}
        </button>
      </div>

      {!rule ? (
        /* ── Without fallback ─── */
        <BpmnCanvas viewBox="0 0 800 260">
          <BStart cx={35} cy={130} />
          <BFlow d={H(49, 130, 90, 130)} tone={st(0) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 0} />
          
          <TokenStream nodes={nofbPos} playing={sim.playing} tone="bad" />

          <BTask x={90} y={104} label={lang === 'ru' ? 'Вопрос клиента' : 'Client question'} icon={MessageSquareWarning} state={st(0)} />

          <BFlow d={H(230, 130, 290, 130)} tone={st(1) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 1} />
          <BTask x={290} y={104} label={lang === 'ru' ? 'ИИ-агент' : 'AI agent'} icon={Bot} state={st(1)} />

          <BFlow d={H(430, 130, 500, 130)} tone={st(2) !== 'idle' ? 'bad' : 'neutral'} anim={sim.step === 2} />
          <BTask x={500} y={104} label={lang === 'ru' ? 'Сухой ответ' : 'Dry response'} icon={XCircle} state={st(2) === 'idle' ? 'idle' : 'error'} />

          <BFlow d={H(640, 130, 700, 130)} tone={st(3) !== 'idle' ? 'bad' : 'neutral'} anim={sim.step === 3} />
          <BEnd cx={720} cy={130} ok={false} />
          <text x={720} y={160} textAnchor="middle" className="text-[10px] font-semibold fill-red-500">{lang === 'ru' ? 'Клиент потерян' : 'Client lost'}</text>
        </BpmnCanvas>
      ) : (
        /* ── With fallback ─── */
        <BpmnCanvas viewBox="0 0 760 400">
          <BStart cx={30} cy={190} />
          <BFlow d={H(44, 190, 75, 190)} tone={st(0) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 0} />
          
          <TokenStream nodes={fbPos} playing={sim.playing} tone="good" />

          <BTask x={75} y={164} label={lang === 'ru' ? 'Вопрос клиента' : 'Client question'} icon={MessageSquareWarning} state={st(0)} />

          <BFlow d={H(215, 190, 255, 190)} tone={st(1) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 1} />
          <BTask x={255} y={164} label={lang === 'ru' ? 'ИИ-агент' : 'AI agent'} icon={Bot} state={st(1)} />

          <BFlow d={H(395, 190, 430, 190)} tone={st(2) !== 'idle' ? 'accent' : 'neutral'} anim={sim.step === 2} />
          <BGw cx={450} cy={190} state={st(2)} label={lang === 'ru' ? 'Эмоция?' : 'Emotion?'} />

          {/* Negative → Live manager (top) */}
          <BFlow d={Elbow(468, 190, 530, 80)} tone="good" anim={sim.step === 3} label={lang === 'ru' ? 'негатив' : 'negative'} lx={500} ly={128} />
          <BTask x={530} y={54} w={150} label={lang === 'ru' ? 'Живой менеджер' : 'Live manager'} icon={Hand} state={sim.step >= 3 ? 'good' : 'idle'} />
          <BFlow d={H(680, 80, 720, 80)} tone="good" anim={sim.step === 4} />
          <BEnd cx={738} cy={80} />
          <text x={738} y={112} textAnchor="middle" className="text-[10px] font-semibold fill-emerald-500">{lang === 'ru' ? 'Клиент сохранён' : 'Client saved'}</text>

          {/* Standard → Auto-reply (bottom) */}
          <BFlow d={Elbow(468, 190, 530, 310)} tone="accent" anim={sim.step === 3} label={lang === 'ru' ? 'обычный' : 'standard'} lx={500} ly={260} />
          <BTask x={530} y={284} w={150} label={lang === 'ru' ? 'Автоответ' : 'Auto-reply'} icon={Bot} state={sim.step >= 3 ? 'good' : 'idle'} />
          <BFlow d={H(680, 310, 720, 310)} tone="good" anim={sim.step === 4} />
          <BEnd cx={738} cy={310} />
        </BpmnCanvas>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Metric label="Fallback rule" value={rule ? 'ON' : 'OFF'} tone={rule ? 'good' : 'bad'} />
        <Metric label={lang === 'ru' ? 'Статус' : 'Status'} value={rule ? (lang === 'ru' ? 'клиент сохранен' : 'client saved') : (lang === 'ru' ? 'риск потери' : 'risk of loss')} tone={rule ? 'good' : 'bad'} />
      </div>
    </Shell>
  );
}
