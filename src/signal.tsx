import { useEffect, useLayoutEffect, useRef, useSyncExternalStore, type RefObject } from 'react';

/* The site has one motion idea: quiet at rest, louder with attention.
   Every living drawing reads the same 0–1 signal (fast attack, slow release) from
   pointer proximity, keyboard focus, touch and scroll speed. One frame loop serves
   them all, and only for drawings that are on screen. */

export const LOUD = { red: '255,72,75', magenta: '196,28,132', violet: '92,30,210', blue: '143,216,255' };
const ATTACK = .18, RELEASE = .9;

export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
export const bell = (x: number, center: number, width: number) => Math.exp(-Math.pow((x - center) / width, 2));
export const toward = (value: number, target: number, dt: number, seconds: number) => value + (target - value) * (1 - Math.exp(-dt / (seconds / 3)));

const pointer = { x: -1e5, y: -1e5 };
let scrollEnergy = 0, lastScroll = 0, listening = false;
function listen() {
  if (listening) return;
  listening = true;
  const move = (event: PointerEvent) => { pointer.x = event.clientX; pointer.y = event.clientY; };
  const leave = () => { pointer.x = -1e5; pointer.y = -1e5; };
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('pointerdown', move, { passive: true });
  const end = (event: PointerEvent) => { if (event.pointerType !== 'mouse') leave(); };
  window.addEventListener('pointerup', end, { passive: true });
  window.addEventListener('pointercancel', end, { passive: true });
  document.documentElement.addEventListener('pointerleave', leave);
  lastScroll = window.scrollY;
}

/* One switch pauses every ambient loop (WCAG 2.2.2). */
let paused = false;
const pauseListeners = new Set<() => void>();
export const setPaused = (next: boolean) => { paused = next; pauseListeners.forEach(fn => fn()); };
export const usePaused = () => useSyncExternalStore(fn => { pauseListeners.add(fn); return () => pauseListeners.delete(fn); }, () => paused);

type Tick = (now: number, dt: number) => void;
const ticks = new Set<Tick>();
let frame = 0, last = 0;
const loop = (now: number) => {
  const dt = Math.min(.05, (now - last) / 1000 || .016);
  last = now;
  const speed = Math.abs(window.scrollY - lastScroll) / Math.max(dt, .008);
  lastScroll = window.scrollY;
  const target = clamp(speed / 2600);
  scrollEnergy = toward(scrollEnergy, target, dt, target > scrollEnergy ? ATTACK : RELEASE);
  ticks.forEach(tick => tick(now / 1000, dt));
  frame = ticks.size ? requestAnimationFrame(loop) : 0;
};
const addTick = (tick: Tick) => { ticks.add(tick); if (!frame) { last = performance.now(); frame = requestAnimationFrame(loop); } };

export type Stage = {
  level: number; x: number; y: number; w: number; h: number;
  /** 0→1 once, over 900ms, when a quarter of the drawing is first on screen. */
  arrive: number; t: number; dt: number; ctx: CanvasRenderingContext2D | null; still: boolean;
};
type Options = {
  /** How far outside the drawing attention is still felt, in px. */
  reach?: number;
  /** Take attention from a surrounding link or row instead of the drawing itself. */
  host?: string;
  /** With nobody there, a faint sweep every few seconds shows that the drawing can respond. */
  ghost?: boolean;
  /** Redraw the still version when these change. */
  deps?: unknown[];
  scroll?: number;
};

export function useStage<T extends HTMLElement | SVGElement>(draw: (stage: Stage, element: T) => void, options: Options = {}): RefObject<T | null> & { nudge: (x: number) => void } {
  const ref = useRef<T>(null) as RefObject<T | null> & { nudge: (x: number) => void };
  const drawRef = useRef(draw);
  drawRef.current = draw;
  const manual = useRef<{ x: number; until: number } | null>(null);
  const redraw = useRef<() => void>(() => {});
  ref.nudge = x => { manual.current = { x, until: performance.now() + 2600 }; redraw.current(); };

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    listen();
    const { reach = 80, host, ghost = false, scroll = 0 } = options;
    const target = (host && element.closest<HTMLElement>(host)) || element;
    const canvas = element instanceof HTMLCanvasElement ? element : null;
    const ctx = canvas?.getContext('2d') ?? null;
    const still = prefersReduced();
    const stage: Stage = { level: 0, x: 0, y: 0, w: 1, h: 1, arrive: still ? 1 : 0, t: 0, dt: 0, ctx, still };
    let placed = false, seen = false, quietFor = 2, clock = Math.random() * 6;

    const size = () => {
      stage.w = element.clientWidth || element.getBoundingClientRect().width || 1;
      stage.h = element.clientHeight || element.getBoundingClientRect().height || 1;
      if (canvas && ctx) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(stage.w * dpr); canvas.height = Math.round(stage.h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      if (!placed) { stage.x = stage.w * .5; stage.y = stage.h * .5; placed = true; }
    };
    const paint = () => { ctx?.clearRect(0, 0, stage.w, stage.h); drawRef.current(stage, element); };

    if (still) {
      redraw.current = () => { if (manual.current) { stage.x = manual.current.x * stage.w; stage.level = 1; } paint(); };
      size(); paint();
      const observer = new ResizeObserver(() => { size(); paint(); });
      observer.observe(element);
      return () => observer.disconnect();
    }

    const tick: Tick = (_now, dt) => {
      const rect = target.getBoundingClientRect();
      const dx = Math.max(rect.left - pointer.x, 0, pointer.x - rect.right);
      const dy = Math.max(rect.top - pointer.y, 0, pointer.y - rect.bottom);
      let level = clamp(1 - Math.hypot(dx, dy) / Math.max(1, reach));
      let tx = pointer.x - (host ? element.getBoundingClientRect().left : rect.left);
      let ty = pointer.y - (host ? element.getBoundingClientRect().top : rect.top);
      const held = manual.current && manual.current.until > performance.now() ? manual.current : null;
      if (held) { level = 1; tx = held.x * stage.w; ty = stage.h * .5; }
      else if (level < .02 && host && target.matches(':focus-visible')) { level = 1; tx = stage.w * .5; ty = stage.h * .5; }
      if (scroll) level = Math.max(level, scrollEnergy * scroll);
      quietFor = level > .05 ? 0 : quietFor + dt;
      if (ghost && !paused && quietFor > 2.4) {
        const phase = ((quietFor - 2.4) % 9) / 5;
        if (phase < 1) { level = Math.max(level, Math.sin(phase * Math.PI) * .55); tx = mix(.12, .88, phase) * stage.w; ty = stage.h * .5; }
      }
      if (level > .02 && tx > -1e4) { stage.x = toward(stage.x, tx, dt, .22); stage.y = toward(stage.y, ty, dt, .22); }
      stage.level = toward(stage.level, level, dt, level > stage.level ? ATTACK : RELEASE);
      if (seen) stage.arrive = Math.min(1, stage.arrive + dt / .9);
      if (!paused) clock += dt;
      stage.t = clock; stage.dt = dt;
      paint();
    };
    size();
    const resize = new ResizeObserver(size);
    resize.observe(element);
    const view = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .25 || entry.intersectionRect.height > window.innerHeight * .4) seen = true;
      if (entry.isIntersecting) addTick(tick); else ticks.delete(tick);
    }, { threshold: [0, .25, .5] });
    view.observe(element);
    return () => { ticks.delete(tick); resize.disconnect(); view.disconnect(); };
  }, []);

  useEffect(() => { redraw.current(); }, options.deps ?? []);
  return ref;
}

/** The loud colour, as a soft light. Only ever drawn in proportion to the signal. */
export function bloom(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, alpha: number) {
  if (alpha < .01) return;
  const spot = (cx: number, cy: number, r: number, rgb: string, a: number) => {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(${rgb},${a * alpha})`); g.addColorStop(.5, `rgba(${rgb},${a * alpha * .38})`); g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  };
  spot(x + radius * .5, y - radius * .1, radius, LOUD.violet, .62);
  spot(x + radius * .95, y - radius * .28, radius * .7, LOUD.blue, .26);
  spot(x, y, radius * .85, LOUD.magenta, .5);
  spot(x - radius * .42, y + radius * .1, radius * .75, LOUD.red, .72);
}

/** Quiet baseline of dots; the ones near attention swell. */
export function DotField() {
  const ref = useStage<HTMLCanvasElement>(({ ctx, w, h, x, y, level }) => {
    if (!ctx) return;
    const pitch = 22, reach = 170;
    ctx.fillStyle = 'rgba(0,0,0,.17)';
    for (let gx = (w % pitch) / 2; gx < w; gx += pitch) for (let gy = (h % pitch) / 2; gy < h; gy += pitch) {
      const near = level * clamp(1 - Math.hypot(gx - x, gy - y) / reach);
      const r = .8 + near * 2.2;
      ctx.beginPath(); ctx.arc(gx, gy, r, 0, 6.283); ctx.fill();
    }
  }, { reach: 1 });
  return <canvas ref={ref} className="dot-field" aria-hidden="true" />;
}

/** A flat line that wakes near the pointer (404). */
export function SignalLine() {
  const ref = useStage<HTMLCanvasElement>(({ ctx, w, h, x, level: attention, t, arrive, still }) => {
    if (!ctx) return;
    const level = still ? 1 : attention, base = h * .74;
    bloom(ctx, x, base - h * .2, h * .7, level * .7);
    ctx.strokeStyle = 'rgba(20,20,20,.8)'; ctx.fillStyle = '#141414'; ctx.lineWidth = 1;
    for (let sx = 6; sx < w; sx += 12) {
      const v = level * bell(sx, x, 110) * h * .56 * (1 + .12 * Math.sin(t * 5 + sx * .05)) * ease(arrive);
      ctx.beginPath(); ctx.moveTo(sx, base); ctx.lineTo(sx, base - v - 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(sx, base + 9, 1 + v / h * 4, 0, 6.283); ctx.fill();
    }
  }, { reach: 160, ghost: true });
  return <canvas ref={ref} className="signal-line" aria-hidden="true" />;
}

/** Two strands drifting against each other. The leading strand is solid, the following one dashed;
    they trade places at every crossing, so making becomes understanding and back. */
export function PracticeWave() {
  const ref = useStage<HTMLCanvasElement>(({ ctx, w, h, x, level, t, arrive }) => {
    if (!ctx) return;
    const mid = h / 2, k = Math.PI * 2 / Math.max(420, w * .42), drift = t * Math.PI * 2 / 14;
    const amp = (sx: number) => h * (.2 + .24 * level * bell(sx, x, w * .16)) * ease(arrive);
    const a = (sx: number) => Math.sin(sx * k + drift) * amp(sx), b = (sx: number) => -Math.sin(sx * k - drift) * amp(sx);
    const strand = (pick: (p: number, q: number) => number, dash: number[], alpha: number) => {
      ctx.setLineDash(dash); ctx.strokeStyle = `rgba(245,245,243,${alpha})`; ctx.beginPath();
      for (let sx = 0; sx <= w; sx += 4) { const y = mid - pick(a(sx), b(sx)); if (sx) ctx.lineTo(sx, y); else ctx.moveTo(sx, y); }
      ctx.stroke();
    };
    ctx.lineWidth = 1.3;
    strand(Math.max, [], .95); strand(Math.min, [2, 6], .75);
    ctx.setLineDash([]); ctx.fillStyle = '#f5f5f3';
    let before = a(0) - b(0);
    for (let sx = 4; sx <= w; sx += 4) {
      const now = a(sx) - b(sx);
      if (before * now < 0) { ctx.beginPath(); ctx.arc(sx, mid - a(sx), 2.2 + level * 3 * bell(sx, x, w * .16), 0, 6.283); ctx.fill(); }
      before = now;
    }
  }, { reach: 140, ghost: true, scroll: .5 });
  return <canvas ref={ref} className="practice-wave" role="img" aria-label="Two interwoven lines represent the continuing exchange between understanding and making" />;
}

/** Sets --level / --x on an element so CSS light can follow the same signal. */
export function useGlow<T extends HTMLElement>(options: Options = {}) {
  return useStage<T>(({ level, x, w, arrive }, element) => {
    element.style.setProperty('--level', (level * ease(arrive)).toFixed(3));
    element.style.setProperty('--arrive', ease(arrive).toFixed(3));
    element.style.setProperty('--x', (x / w).toFixed(3));
  }, options);
}

/** Letters rise from the baseline like stems as attention passes. I and U, the liquid ones, also lean. */
export function LivingWordmark({ children }: { children: React.ReactNode }) {
  const letters = useRef<{ node: SVGPathElement; x: number; level: number; liquid: boolean }[]>([]);
  const ref = useStage<HTMLDivElement>(({ level, x, w, arrive, t, still }, element) => {
    if (!letters.current.length) letters.current = [...element.querySelectorAll('path')].map(node => {
      const box = node.getBBox();
      return { node, x: (box.x + box.width / 2) / 246, level: 0, liquid: box.width < 5 };
    });
    element.style.setProperty('--level', level.toFixed(3)); element.style.setProperty('--x', (x / w).toFixed(3));
    if (still) return;
    for (const letter of letters.current) {
      const ripple = arrive > 0 && arrive < 1 ? bell(letter.x, arrive * 1.3 - .15, .1) : 0;
      const lvl = Math.max(level * bell(letter.x, x / w, .1), ripple);
      const s = 1 + lvl * .62 + (level > .02 ? .02 * level * Math.sin(t * 4 + letter.x * 20) : 0);
      const lean = clamp((x / w - letter.x) * 8, -1, 1) * lvl * (letter.liquid ? 14 : 5);
      letter.node.setAttribute('transform', `translate(${(21.43 * Math.tan(lean * Math.PI / 180)).toFixed(3)} ${(21.43 * (1 - s)).toFixed(3)}) skewX(${(-lean).toFixed(3)}) scale(1 ${s.toFixed(4)})`);
    }
  }, { reach: 120, ghost: true });
  return <div ref={ref} className="living-wordmark" aria-hidden="true">{children}</div>;
}

/** Large statements arrive line by line, once. The words are always in the page. */
export function Lines({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || prefersReduced()) return;
    if (element.getBoundingClientRect().top < window.innerHeight * .8 && window.scrollY > 0) return;
    element.dataset.lines = 'waiting';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      let line = -1, top = -1e5;
      for (const word of element.children as unknown as HTMLElement[]) {
        if (Math.abs(word.offsetTop - top) > 6) { line++; top = word.offsetTop; }
        word.style.setProperty('--line', String(line));
      }
      element.dataset.lines = 'shown';
      observer.disconnect();
    }, { threshold: .2 });
    observer.observe(element);
    return () => { observer.disconnect(); delete element.dataset.lines; };
  }, [text]);
  return <span ref={ref} className={`lines ${className ?? ''}`}>{text.split(' ').map((word, i) => [i ? ' ' : '', <span key={i}>{word}</span>])}</span>;
}

// It stays inside its own list, so it never covers the controls above.
const parked = (node: HTMLElement, top: number, height: number) => {
  const rows = node.parentElement!.getBoundingClientRect();
  return clamp(top, Math.max(70, rows.top), Math.max(70, rows.top, Math.min(window.innerHeight - height - 12, rows.bottom - height)));
};

/** A small image that trails the pointer across a list of rows. */
export function useFollower<T extends HTMLElement>(park?: (rows: DOMRect) => number) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    listen();
    let x = 0, y = 0, started = false;
    const tick: Tick = (_now, dt) => {
      const node = ref.current;
      if (!node || pointer.x < -1e4) return;
      if (!started || node.dataset.on !== 'true') { x = pointer.x; y = pointer.y; started = true; }
      const lag = prefersReduced() ? .001 : .36;
      x = toward(x, pointer.x, dt, lag); y = toward(y, pointer.y, dt, lag);
      const width = node.offsetWidth, height = node.offsetHeight;
      node.style.transform = `translate(${park && node.parentElement ? park(node.parentElement.getBoundingClientRect()) : Math.min(window.innerWidth - width - 20, x + 28)}px, ${parked(node, y - height / 2, height)}px)`;
    };
    addTick(tick);
    return () => { ticks.delete(tick); };
  }, []);
  return ref;
}
