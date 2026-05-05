import { useEffect, useState, useRef, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import {
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
} from 'lucide-react';
import { useDictionary } from '../../hooks/useDictionary';

export type Lang = 'ru' | 'en';
export type Tone = 'neutral' | 'good' | 'bad' | 'warn' | 'accent';
export type NodeState = 'idle' | 'active' | 'complete' | 'error' | 'good';

/* ── useStepper ──────────────────────────────────────────── */
export function useStepper(count: number, intervalMs = 1200) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((v) => { if (v >= count - 1) return v; return v + 1; });
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [count, intervalMs, playing]);
  return {
    step, playing, setPlaying, setStep,
    play: () => setPlaying(true),
    pause: () => setPlaying(false),
    prev: () => setStep((v) => Math.max(0, v - 1)),
    next: () => setStep((v) => Math.min(count - 1, v + 1)),
    reset: () => { setPlaying(false); setStep(0); },
  };
}

/* ── Shell ────────────────────────────────────────────────── */
export function Shell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  const { lang } = useDictionary();
  const eyebrow = lang === 'ru' ? 'Интерактивная карта' : 'Interactive map';
  const practice = lang === 'ru' ? 'Практика' : 'Practice';
  return (
    <section className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="border-b border-zinc-200 bg-zinc-50 px-4 py-4 dark:border-zinc-800 dark:bg-zinc-900/60 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="mt-1 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{eyebrow}</p>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">{title}</h3>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{subtitle}</p>
            </div>
          </div>
          <div className="hidden h-9 items-center rounded-lg border border-zinc-200 bg-white px-3 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 sm:flex">
            <Sparkles className="h-4 w-4" /><span className="ml-2">{practice}</span>
          </div>
        </div>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </section>
  );
}

/* ── SimControls ─────────────────────────────────────────── */
export function SimControls({ playing, onPlay, onPause, onPrev, onNext, onReset, label }: {
  playing: boolean; onPlay: () => void; onPause: () => void; onPrev: () => void; onNext: () => void; onReset: () => void; label?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={onPrev} className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"><SkipBack className="h-4 w-4" /></button>
      <button type="button" onClick={playing ? onPause : onPlay} className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </button>
      <button type="button" onClick={onNext} className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"><SkipForward className="h-4 w-4" /></button>
      <button type="button" onClick={onReset} className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"><RotateCcw className="h-4 w-4" /></button>
      {label && <span className="ml-1 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{label}</span>}
    </div>
  );
}
export function StepperControls({ sim, label, onReset }: { sim: ReturnType<typeof useStepper>; label?: string; onReset?: () => void }) {
  const handleReset = () => {
    if (onReset) {
      onReset();
    } else {
      sim.reset();
    }
    
    // Clear inline styles and classes for all checkmarks immediately
    const checkEls = document.querySelectorAll('.btask-check-all');
    checkEls.forEach(el => {
      if (el instanceof SVGElement) {
        el.style.display = '';
        el.setAttribute('class', el.getAttribute('class')?.replace('visible', 'hidden') || '');
      }
    });

    // Reset styles for all task rectangles immediately
    const rects = document.querySelectorAll('rect[data-base-class]');
    rects.forEach(r => {
      const baseClass = r.getAttribute('data-base-class') || '';
      if (baseClass) r.setAttribute('class', baseClass);
    });
  };
  return <SimControls playing={sim.playing} onPlay={sim.play} onPause={sim.pause} onPrev={sim.prev} onNext={sim.next} onReset={handleReset} label={label} />;
}

/* ── ToggleButton ────────────────────────────────────────── */
export function ToggleButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick}
      className={clsx('rounded-lg border px-4 py-2 text-sm font-semibold transition-colors',
        active ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
          : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900'
      )}>{children}</button>
  );
}

/* ── Metric ──────────────────────────────────────────────── */
export function Metric({ label, value, tone = 'neutral' }: { label: string; value: string; tone?: Tone }) {
  const tc: Record<Tone, string> = {
    neutral: 'text-zinc-900 dark:text-zinc-50', good: 'text-emerald-600 dark:text-emerald-400',
    bad: 'text-red-600 dark:text-red-400', warn: 'text-amber-600 dark:text-amber-400', accent: 'text-indigo-600 dark:text-indigo-400',
  };
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{label}</p>
      <p className={clsx('mt-1 text-lg font-bold', tc[tone])}>{value}</p>
    </div>
  );
}

/* ── BPMN Canvas ─────────────────────────────────────────── */
export function BpmnCanvas({ children, viewBox = '0 0 800 340', minW = 680 }: { children: ReactNode; viewBox?: string; minW?: number }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div style={{ minWidth: minW }}>
        <svg viewBox={viewBox} className="w-full h-auto">
          <defs>
            <pattern id="bpmn-dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="0.8" className="fill-zinc-300/60 dark:fill-zinc-700/60" />
            </pattern>
            <marker id="arr" viewBox="0 0 10 8" refX="9" refY="4" markerWidth="7" markerHeight="5" orient="auto"><path d="M0 0L10 4L0 8z" className="fill-zinc-400 dark:fill-zinc-500" /></marker>
            <marker id="arr-g" viewBox="0 0 10 8" refX="9" refY="4" markerWidth="7" markerHeight="5" orient="auto"><path d="M0 0L10 4L0 8z" className="fill-emerald-500" /></marker>
            <marker id="arr-r" viewBox="0 0 10 8" refX="9" refY="4" markerWidth="7" markerHeight="5" orient="auto"><path d="M0 0L10 4L0 8z" className="fill-red-500" /></marker>
            <marker id="arr-w" viewBox="0 0 10 8" refX="9" refY="4" markerWidth="7" markerHeight="5" orient="auto"><path d="M0 0L10 4L0 8z" className="fill-amber-500" /></marker>
            <marker id="arr-a" viewBox="0 0 10 8" refX="9" refY="4" markerWidth="7" markerHeight="5" orient="auto"><path d="M0 0L10 4L0 8z" className="fill-indigo-500" /></marker>
          </defs>
          <rect width="100%" height="100%" fill="url(#bpmn-dots)" />
          {children}
        </svg>
      </div>
    </div>
  );
}

/* ── BPMN Start/End Events ───────────────────────────────── */
export function BStart({ cx, cy }: { cx: number; cy: number }) {
  return <circle cx={cx} cy={cy} r={14} className="fill-none stroke-emerald-500 dark:stroke-emerald-400" strokeWidth={2} />;
}
export function BEnd({ cx, cy, ok = true }: { cx: number; cy: number; ok?: boolean }) {
  return <circle cx={cx} cy={cy} r={14} className={clsx('fill-none', ok ? 'stroke-emerald-500 dark:stroke-emerald-400' : 'stroke-red-500 dark:stroke-red-400')} strokeWidth={3} />;
}

/* ── BPMN Task ───────────────────────────────────────────── */
const ns: Record<NodeState, string> = {
  idle: 'fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700',
  active: 'fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950/60 dark:stroke-indigo-400',
  complete: 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500',
  error: 'fill-red-50 stroke-red-400 dark:fill-red-950/60 dark:stroke-red-500',
  good: 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500',
};
const ntxt: Record<NodeState, string> = {
  idle: 'text-zinc-700 dark:text-zinc-200',
  active: 'text-indigo-700 dark:text-indigo-200',
  complete: 'text-emerald-700 dark:text-emerald-200',
  error: 'text-red-700 dark:text-red-200',
  good: 'text-emerald-700 dark:text-emerald-200',
};

export function BTask({ x, y, w = 140, h = 52, label, icon: Icon, state = 'idle', onClick, pulse }: {
  x: number; y: number; w?: number; h?: number; label: string;
  icon?: React.ComponentType<{ className?: string }>; state?: NodeState; onClick?: () => void; pulse?: boolean;
}) {
  return (
    <g className={onClick ? 'cursor-pointer' : undefined} onClick={onClick}>
      {pulse && <motion.rect x={x-3} y={y-3} width={w+6} height={h+6} rx={11} className={clsx('fill-none', state === 'error' ? 'stroke-red-400/60' : 'stroke-indigo-400/60')} strokeWidth={2} animate={{ opacity: [0.2, 0.7, 0.2] }} transition={{ repeat: Infinity, duration: 1.5 }} />}
      <rect x={x} y={y} width={w} height={h} rx={8} className={clsx(`btask-bg-${Math.round(x)}-${Math.round(y)}`, ns[state])} data-base-class={ns[state]} strokeWidth={1.5} />
      <foreignObject x={x} y={y} width={w} height={h}>
        <div className={clsx('flex h-full w-full items-center justify-center gap-1.5 px-2', ntxt[state])}>
          {Icon && <Icon className="h-[16px] w-[16px] shrink-0" />}
          <span className="text-[11px] font-semibold leading-tight text-center">{label}</span>
        </div>
      </foreignObject>
      <foreignObject x={x+w-20} y={y+4} width={16} height={16} className={clsx('btask-check-all', `btask-check-${Math.round(x)}-${Math.round(y)}`, (state === 'complete' || state === 'good') ? 'visible' : 'hidden')}>
        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
      </foreignObject>
    </g>
  );
}

/* ── BPMN Gateway ────────────────────────────────────────── */
export function BGw({ cx, cy, state = 'idle', label }: { cx: number; cy: number; state?: NodeState; label?: string }) {
  const c: Record<NodeState, string> = {
    idle: 'fill-white stroke-zinc-400 dark:fill-zinc-900 dark:stroke-zinc-600',
    active: 'fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950/60 dark:stroke-indigo-400',
    complete: 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500',
    error: 'fill-red-50 stroke-red-400 dark:fill-red-950/60 dark:stroke-red-500',
    good: 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/60 dark:stroke-emerald-500',
  };
  return (
    <g>
      <rect x={cx-18} y={cy-18} width={36} height={36} rx={3} transform={`rotate(45 ${cx} ${cy})`} className={c[state]} strokeWidth={1.5} />
      <text x={cx} y={cy+1} textAnchor="middle" dominantBaseline="central" className="text-[13px] font-bold fill-zinc-500 dark:fill-zinc-400">✕</text>
      {label && <text x={cx} y={cy+34} textAnchor="middle" className="text-[10px] fill-zinc-500 dark:fill-zinc-400">{label}</text>}
    </g>
  );
}

/* ── BPMN Flow Arrow ─────────────────────────────────────── */
const sc: Record<Tone, string> = {
  neutral: 'stroke-zinc-400 dark:stroke-zinc-600',
  good: 'stroke-emerald-500 dark:stroke-emerald-400',
  bad: 'stroke-red-500 dark:stroke-red-400',
  warn: 'stroke-amber-500 dark:stroke-amber-400',
  accent: 'stroke-indigo-500 dark:stroke-indigo-400',
};
const am: Record<Tone, string> = { neutral: 'arr', good: 'arr-g', bad: 'arr-r', warn: 'arr-w', accent: 'arr-a' };

export function BFlow({ d, tone = 'neutral', anim, dash, label, lx, ly }: {
  d: string; tone?: Tone; anim?: boolean; dash?: boolean; label?: string; lx?: number; ly?: number;
}) {
  return (
    <g>
      <motion.path d={d} className={clsx('fill-none', sc[tone])} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={dash ? '6 4' : anim ? '8 4' : undefined} markerEnd={`url(#${am[tone]})`}
        animate={anim ? { strokeDashoffset: [0, -24] } : undefined}
        transition={anim ? { repeat: Infinity, duration: 0.8, ease: 'linear' } : undefined}
      />
      {label && lx != null && ly != null && (
        <text x={lx} y={ly} textAnchor="middle" className="text-[9px] font-semibold fill-zinc-500 dark:fill-zinc-400">{label}</text>
      )}
    </g>
  );
}

/* ── BPMN Queue Dots ─────────────────────────────────────── */
export function BDots({ cx, cy, n, tone = 'bad' }: { cx: number; cy: number; n: number; tone?: Tone }) {
  if (n <= 0) return null;
  const f: Record<Tone, string> = { neutral: 'fill-zinc-400', good: 'fill-emerald-500', bad: 'fill-red-500', warn: 'fill-amber-500', accent: 'fill-indigo-500' };
  return <g>{Array.from({ length: Math.min(n, 12) }).map((_, i) => (
    <motion.circle key={i} cx={cx + (i % 4) * 7 - 10} cy={cy + Math.floor(i / 4) * 7} r={2.5} className={f[tone]}
      animate={{ scale: [0.7, 1, 0.7] }} transition={{ repeat: Infinity, duration: 1, delay: i * 0.05 }} />
  ))}</g>;
}

/* ── Token Stream (Progressive Waves) ────────────────────── */
export type TNode = { x: number; y: number; delay?: number };

export function TokenStream({ nodes, playing, speed = 250, tone = 'accent', prob = 1.0, step = 0 }: {
  nodes: TNode[];
  playing: boolean;
  speed?: number;
  tone?: Tone;
  prob?: number;
  step?: number;
}) {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; r: number }[]>([]);
  const stateRef = useRef({
    pList: [] as { id: number; x: number; y: number; target: number; wait: number }[],
    wave: 1,
    spawned: 0,
    spawnTimer: 0,
    pId: 0,
    lastT: performance.now()
  });

  useEffect(() => {
    if (step === 0) {
      stateRef.current.pList = [];
      stateRef.current.wave = 1;
      stateRef.current.spawned = 0;
      stateRef.current.spawnTimer = 0;
      setParticles([]);

      const rects = document.querySelectorAll('rect[data-base-class]');
      rects.forEach(r => {
        const baseClass = r.getAttribute('data-base-class') || '';
        if (baseClass) {
          r.setAttribute('class', baseClass);
        }

        const checkMatch = r.className.baseVal.match(/btask-bg-(\d+-\d+)/);
        if (checkMatch) {
          const checkSelector = `.btask-check-${checkMatch[1]}`;
          const checkEl = document.querySelector(checkSelector);
          if (checkEl instanceof SVGElement) {
            checkEl.style.display = '';
          }
        }
      });
    }
  }, [step]);

  useEffect(() => {
    stateRef.current.lastT = performance.now();
    let req: number;
    
    const tick = (t: number) => {
      const state = stateRef.current;
      
      if (!playing) {
        state.lastT = t;
        req = requestAnimationFrame(tick);
        return;
      }
      
      const dt = Math.min((t - state.lastT) / 1000, 0.1);
      state.lastT = t;
      
      state.spawnTimer -= dt;
      if (state.spawnTimer <= 0) {
        if (nodes.length > 0 && Math.random() < prob) {
          state.pList.push({ id: ++state.pId, x: nodes[0].x, y: nodes[0].y, target: 1, wait: nodes[0].delay || 0 });
        }
        state.spawned++;
        if (state.spawned >= state.wave) {
          state.wave++;
          state.spawned = 0;
          state.spawnTimer = 2.0;
        } else {
          state.spawnTimer = 0.25;
        }
      }
      
      const qCount = nodes.map(() => 0);
      
      state.pList.forEach(p => {
        if (p.target >= nodes.length) return;
        
        if (p.wait > 0) {
          p.wait -= dt;
          qCount[p.target - 1]++;
          return;
        }
        
        const tNode = nodes[p.target];
        const dx = tNode.x - p.x;
        const dy = tNode.y - p.y;
        const dist = Math.hypot(dx, dy);
        const move = speed * dt;
        
        if (dist <= move) {
          p.x = tNode.x;
          p.y = tNode.y;
          p.wait = tNode.delay || 0;
          p.target++;
          if (p.wait > 0 && p.target - 1 < nodes.length) {
             qCount[p.target - 1]++;
          }
        } else {
          p.x += (dx / dist) * move;
          p.y += (dy / dist) * move;
        }
      });
      
      // Remove tokens that have finished their journey
      state.pList = state.pList.filter(p => p.target < nodes.length || p.wait > 0);
      
      const visualQ = nodes.map(() => 0);
      const rectQueueSize = new Map<Element, number>();
      const nodeToRect = new Map<number, Element>();
      const rects = document.querySelectorAll('rect[data-base-class]');

      nodes.forEach((n, idx) => {
         let matchedRect: Element | null = null;
         rects.forEach(r => {
           const rx = parseFloat(r.getAttribute('x') || '0');
           const ry = parseFloat(r.getAttribute('y') || '0');
           const rw = parseFloat(r.getAttribute('width') || '140');
           const rh = parseFloat(r.getAttribute('height') || '52');
           
           if (n.x >= rx - 20 && n.x <= rx + rw + 20 && n.y >= ry - 20 && n.y <= ry + rh + 20) {
             matchedRect = r;
           }
         });

         if (matchedRect) {
            nodeToRect.set(idx, matchedRect);
            rectQueueSize.set(matchedRect, (rectQueueSize.get(matchedRect) || 0) + (qCount[idx] || 0));
         }
      });

      const renderList = state.pList.map(p => {
         let vx = p.x;
         let vy = p.y;
         let r = 5;
         let q = 0;
         if (p.wait > 0 && p.target - 1 < nodes.length) {
            const qi = visualQ[p.target - 1]++;
            // Stack them visibly above the node (vy = p.y - 35)
            vx = p.x + (qi % 5) * 8 - 16;
            vy = p.y - 35 - Math.floor(qi / 5) * 8;
            r = 4;

            const rEl = nodeToRect.get(p.target - 1);
            q = rEl ? (rectQueueSize.get(rEl) || 0) : qCount[p.target - 1];
         }
         return { id: p.id, x: vx, y: vy, r, q };
      });
      
      rectQueueSize.forEach((q, rect) => {
         const baseClass = rect.getAttribute('data-base-class') || '';
         const originalClasses = Array.from(rect.classList).filter(c => !c.includes('fill-') && !c.includes('stroke-'));
         
         const checkMatch = rect.className.baseVal.match(/btask-bg-(\d+-\d+)/);
         const checkSelector = checkMatch ? `.btask-check-${checkMatch[1]}` : null;
         const checkEl = checkSelector ? document.querySelector(checkSelector) : null;

         if (q > 5) {
            rect.setAttribute('class', [...originalClasses, 'fill-red-50 stroke-red-500 dark:fill-red-950/60 dark:stroke-red-400'].join(' '));
            if (checkEl instanceof SVGElement) checkEl.style.display = 'none';
         } else if (q >= 3) {
            rect.setAttribute('class', [...originalClasses, 'fill-amber-50 stroke-amber-500 dark:fill-amber-950/60 dark:stroke-amber-400'].join(' '));
            if (checkEl instanceof SVGElement) checkEl.style.display = 'none';
         } else {
            rect.setAttribute('class', [...originalClasses, baseClass].join(' '));
             if (checkEl instanceof SVGElement) {
                const isVisibleByDefault = baseClass.includes('fill-emerald-') || baseClass.includes('complete') || baseClass.includes('good');
                if (isVisibleByDefault) {
                   checkEl.style.display = 'block';
                } else {
                   checkEl.style.display = 'none';
                }
             }
         }
      });

      setParticles(renderList);
      req = requestAnimationFrame(tick);
    };
    req = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(req);
  }, [playing, nodes, speed]);

  const f: Record<Tone, string> = { neutral: 'fill-zinc-400', good: 'fill-emerald-500', bad: 'fill-red-500', warn: 'fill-amber-500', accent: 'fill-indigo-500' };

  return (
    <g>
      {particles.map(p => {
        let fillClass = f[tone];
        if (p.q > 5) fillClass = 'fill-red-500';
        else if (p.q >= 3) fillClass = 'fill-amber-500';
        return (
          <circle key={p.id} cx={p.x} cy={p.y} r={p.r} className={clsx('shadow-sm drop-shadow-md stroke-white stroke-1 dark:stroke-zinc-900', fillClass)} />
        );
      })}
    </g>
  );
}

/* ── Helpers ──────────────────────────────────────────────── */
export const H = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1}L${x2} ${y2}`;
export const Elbow = (x1: number, y1: number, x2: number, y2: number, mx?: number) => {
  const m = mx ?? (x1 + x2) / 2;
  return `M${x1} ${y1}L${m} ${y1}L${m} ${y2}L${x2} ${y2}`;
};
