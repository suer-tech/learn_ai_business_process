import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, BadgeCheck, Workflow } from 'lucide-react';
import { Shell, SimControls, BpmnCanvas, BStart, BEnd, BTask, BFlow, TokenStream, H, type Lang, type NodeState } from './shared';

export function RoadmapGame({ lang }: { lang: Lang }) {
  const [current, setCurrent] = useState(0);
  const [error, setError] = useState('');
  const [playing, setPlaying] = useState(false);
  const steps = [
    lang === 'ru' ? 'Аудит' : 'Audit',
    lang === 'ru' ? 'Подготовка данных' : 'Data prep',
    lang === 'ru' ? 'Архитектура' : 'Architecture',
    lang === 'ru' ? 'Пилот' : 'Pilot',
    lang === 'ru' ? 'Продакшн' : 'Production',
  ];

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setCurrent((v) => { if (v >= steps.length) { setPlaying(false); return v; } return v + 1; });
      setError('');
    }, 950);
    return () => window.clearInterval(id);
  }, [playing, steps.length]);

  const clickStep = (idx: number) => {
    if (idx === current) { setCurrent(v => v + 1); setError(''); return; }
    if (idx > current) {
      setError(lang === 'ru'
        ? 'Стоп! ИИ обучается на мусоре, проект завален. Вернитесь на этап подготовки.'
        : 'Stop! AI is training on junk, project failed. Go back to preparation.');
    }
  };

  const done = current >= steps.length;
  const st = (i: number): NodeState => i < current ? 'complete' : i === current && !done ? 'active' : 'idle';

  // Snake layout: row 1 → stages 0-2 (left to right), row 2 → stages 3-4 (right to left)
  const row1Y = 80;
  const row2Y = 250;
  const positions = [
    { x: 90,  y: row1Y },
    { x: 270, y: row1Y },
    { x: 450, y: row1Y },
    { x: 450, y: row2Y },
    { x: 250, y: row2Y },
  ];

  const tpMap = [
    { x: 35, y: 106 },
    { x: 160, y: 106, delay: 0.3 }, // 90+70
    { x: 340, y: 106, delay: 0.3 }, // 270+70
    { x: 520, y: 106, delay: 0.3 }, // 450+70
    { x: 520, y: 276, delay: 0.3 }, // 450+70
    { x: 320, y: 276, delay: 0.3 }, // 250+70
    { x: 185, y: 276 }, // end
  ];

  return (
    <Shell
      title={lang === 'ru' ? 'Интерактивный Roadmap' : 'Interactive Roadmap'}
      subtitle={lang === 'ru' ? 'Проведите токен от аудита до продакшна. Если перепрыгнуть этап — мост рушится.' : 'Guide the token from audit to production. Skipping a stage collapses the bridge.'}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <SimControls
          playing={playing}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onPrev={() => setCurrent(v => Math.max(0, v - 1))}
          onNext={() => setCurrent(v => Math.min(steps.length, v + 1))}
          onReset={() => { setPlaying(false); setCurrent(0); setError(''); }}
          label={done
            ? (lang === 'ru' ? 'готово к эксплуатации' : 'ready for production')
            : `${lang === 'ru' ? 'этап' : 'stage'} ${Math.min(current + 1, steps.length)}/${steps.length}`}
        />
      </div>

      <BpmnCanvas viewBox="0 0 660 370">
        <BStart cx={35} cy={row1Y + 26} />
        
        <TokenStream nodes={tpMap} playing={playing && !error} tone={error ? 'bad' : 'accent'} speed={250} />

        {steps.map((label, i) => {
          const pos = positions[i];
          const isErrorTarget = error && i > current && i <= current + 1;

          return (
            <g key={i}>
              {/* Flow arrows */}
              {i === 0 && (
                <BFlow d={H(49, row1Y + 26, pos.x, row1Y + 26)}
                  tone={st(0) === 'complete' ? 'good' : st(0) === 'active' ? 'accent' : 'neutral'} anim={st(0) === 'active'} />
              )}
              {i === 1 && (
                <BFlow d={H(positions[0].x + 140, row1Y + 26, pos.x, row1Y + 26)}
                  tone={isErrorTarget ? 'bad' : st(1) === 'complete' ? 'good' : st(1) === 'active' ? 'accent' : 'neutral'} anim={st(1) === 'active'} />
              )}
              {i === 2 && (
                <BFlow d={H(positions[1].x + 140, row1Y + 26, pos.x, row1Y + 26)}
                  tone={isErrorTarget ? 'bad' : st(2) === 'complete' ? 'good' : st(2) === 'active' ? 'accent' : 'neutral'} anim={st(2) === 'active'} />
              )}
              {/* U-turn from stage 2 to stage 3 */}
              {i === 3 && (
                <BFlow
                  d={`M${positions[2].x + 140} ${row1Y + 26} L${positions[2].x + 160} ${row1Y + 26} L${positions[2].x + 160} ${row2Y + 26} L${pos.x + 140} ${row2Y + 26}`}
                  tone={isErrorTarget ? 'bad' : st(3) === 'complete' ? 'good' : st(3) === 'active' ? 'accent' : 'neutral'} anim={st(3) === 'active'} />
              )}
              {/* Stage 3 → 4 (right to left) */}
              {i === 4 && (
                <BFlow d={H(positions[3].x, row2Y + 26, pos.x + 140, row2Y + 26)}
                  tone={isErrorTarget ? 'bad' : st(4) === 'complete' ? 'good' : st(4) === 'active' ? 'accent' : 'neutral'} anim={st(4) === 'active'} />
              )}

              {/* Broken bridge animation */}
              {isErrorTarget && (
                <motion.line
                  x1={pos.x - 15} y1={pos.y + 10}
                  x2={pos.x - 15} y2={pos.y + 42}
                  className="stroke-red-500" strokeWidth={3} strokeLinecap="round"
                  animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 0.5 }}
                />
              )}

              <BTask
                x={pos.x} y={pos.y}
                label={label}
                icon={i === 4 ? BadgeCheck : Workflow}
                state={st(i)}
                onClick={() => clickStep(i)}
                pulse={st(i) === 'active'}
              />
            </g>
          );
        })}

        {/* End event */}
        <BFlow d={H(positions[4].x, row2Y + 26, 200, row2Y + 26)} tone={done ? 'good' : 'neutral'} />
        <BEnd cx={185} cy={row2Y + 26} ok={done} />

        {/* Click hint */}
        {!done && !playing && current < steps.length && (
          <text x={positions[Math.min(current, 4)].x + 70} y={positions[Math.min(current, 4)].y + 68} textAnchor="middle" className="text-[9px] fill-indigo-500 dark:fill-indigo-400 font-semibold">
            ↑ {lang === 'ru' ? 'кликните' : 'click'}
          </text>
        )}
      </BpmnCanvas>

      {error && (
        <motion.div
          className="mt-5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-semibold text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-300"
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        >
          <div className="mb-3 flex items-center gap-2"><AlertTriangle className="h-4 w-4" />{error}</div>
          <motion.div className="h-2 rounded-full bg-red-300" initial={{ width: '100%' }} animate={{ width: '18%' }} />
        </motion.div>
      )}
      {done && (
        <motion.div
          className="mt-5 flex items-center gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300"
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        >
          <BadgeCheck className="h-5 w-5" />
          {lang === 'ru' ? 'Маршрут пройден: проект готов к промышленной эксплуатации.' : 'Roadmap complete: project is ready for production.'}
        </motion.div>
      )}
    </Shell>
  );
}
