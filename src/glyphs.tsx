import { useRef, useState } from 'react';
import { bell, clamp, ease, mix, toward, useStage } from './signal';
import { WorkLink } from './work';

/* The three practice marks. At rest they state the idea; with attention they carry it out. */
export function ServiceDrawing({ kind, flush = false }: { kind: string; flush?: boolean }) {
  const state = useRef({ phase: 0 });
  const ref = useStage<SVGSVGElement>(({ level, arrive, dt, t }, svg) => {
    const s = state.current;
    s.phase += dt * level / .7;
    const all = (name: string) => svg.querySelectorAll<SVGElement>(`[data-part=${name}]`);
    const set = (node: Element | undefined, attrs: Record<string, number | string>) => { if (node) for (const key in attrs) node.setAttribute(key, String(attrs[key])); };
    const grow = ease(arrive);
    if (kind === 'prototypes') {
      const reach = (apex: number) => mix(34, apex, grow);
      const path = (y: number) => `M8 34 C44 34 50 ${y} 80 ${y} S116 34 152 34`;
      set(all('alt')[0], { d: path(reach(8)) }); set(all('alt')[1], { d: path(reach(60)) });
      const y = reach(34 + mix(-12 + Math.sin(t * 1.05) * 1.6, 26 * Math.sin(s.phase * 1.5 - .5), clamp(level * 1.3)));
      set(all('path')[0], { d: path(y) }); set(all('mid')[0], { cy: y });
    } else if (kind === 'workflow') {
      const loose = ease(level);
      let d = '';
      for (let i = 0; i <= 160; i++) { const p = i / 160, near = bell(p, .5, .13) * (1 - loose) * grow, a = (p - .5) * 46; d += `${i ? 'L' : 'M'}${(8 + p * 144 + near * Math.sin(a) * 13).toFixed(1)} ${(34 + Math.sin(p * 6.283 + t * .6) * 2 + near * Math.cos(a) * 21).toFixed(1)}`; }
      set(all('path')[0], { d });
    } else if (kind === 'product-interaction') {
      const p = level > .03 ? (s.phase * .42) % 1 : -1;
      const at = p * 128 + 14;
      set(all('pulse')[0], { cx: p < 0 ? 80 : at, r: p < 0 ? 2 : 3 });
      [22, 80, 136].forEach((x, i) => set(all('box')[i], { 'stroke-width': 1.1 + (p < 0 ? 0 : 1.1 * bell(at, x, 13)), 'fill-opacity': p < 0 ? 0 : .1 * bell(at, x, 15) }));
    } else {
      const d = mix(26 + Math.sin(t * 1.05) * .7, 8, ease(level)) * mix(1.35, 1, grow);
      [-1, 0, 1].forEach((i, n) => { set(all('ring')[n], { cx: 80 + i * d }); set(all('dot')[n], { cx: 80 + i * d }); });
      set(all('axis')[0], { d: `M${80 - d - 24} 34 H${80 + d + 24}` });
    }
  }, { host: 'a, summary, article', reach: 1 });
  return <svg ref={ref} className="studio-service-drawing" viewBox={`${flush ? (kind === 'workshops' ? 29 : 6) : 0} 0 160 68`} aria-hidden="true">
    {kind === 'workflow' ? <><path data-part="path" d="M8 34 H152" /><circle className="drawing-node" cx="8" cy="34" r="2" /><circle className="drawing-node" cx="152" cy="34" r="2" /></> : kind === 'prototypes' ? <>
      <path data-part="alt" d="M8 34 C44 34 50 8 80 8 S116 34 152 34" className="drawing-alternative" />
      <path data-part="alt" d="M8 34 C44 34 50 60 80 60 S116 34 152 34" className="drawing-alternative" />
      <path data-part="path" d="M8 34 C44 34 50 22 80 22 S116 34 152 34" />
      <circle className="drawing-node" cx="8" cy="34" r="2" /><circle data-part="mid" className="drawing-node" cx="80" cy="22" r="2" /><circle className="drawing-node" cx="152" cy="34" r="2" />
    </> : kind === 'product-interaction' ? <>
      <rect data-part="box" x="8" y="20" width="28" height="28" rx="4" className="drawing-alternative" />
      <path d="M36 34 H62 M98 34 H120" />
      <rect data-part="box" x="62" y="16" width="36" height="36" rx="6" />
      <rect data-part="box" x="120" y="10" width="32" height="48" rx="7" />
      <path d="M128 20 H144 M128 26 H140 M128 48 H144" className="drawing-alternative" />
      <circle data-part="pulse" className="drawing-node" cx="80" cy="34" r="2" />
    </> : <>
      <circle data-part="ring" cx="54" cy="34" r="24" /><circle data-part="ring" cx="80" cy="34" r="24" className="drawing-alternative" /><circle data-part="ring" cx="106" cy="34" r="24" />
      <path data-part="axis" d="M30 34 H130" className="drawing-alternative" />
      <circle data-part="dot" className="drawing-node" cx="54" cy="34" r="2" /><circle data-part="dot" className="drawing-node" cx="80" cy="34" r="2" /><circle data-part="dot" className="drawing-node" cx="106" cy="34" r="2" />
    </>}
  </svg>;
}

/* How we work: two circles that close on each other from commissioned to shared. */
export function ModesDiagram({ modes, navigate }: { modes: { name: string; text: string; href: string; link: string }[]; navigate: (to: string) => void }) {
  const [active, setActive] = useState(0);
  const gap = [.92, .56, .16][active];
  return <div className="modes-stage">
    <svg className="modes-drawing" viewBox="0 0 480 480" aria-hidden="true" style={{ '--gap': gap } as React.CSSProperties}>
      <defs><clipPath id="modes-left"><circle className="modes-left" cx="240" cy="240" r="140" /></clipPath></defs>
      <g clipPath="url(#modes-left)"><circle className="modes-right modes-shared" cx="240" cy="240" r="140" /></g>
      <circle className="modes-left" cx="240" cy="240" r="140" /><circle className="modes-right" cx="240" cy="240" r="140" strokeDasharray="3 7" />
      <circle className="modes-left modes-node" cx="240" cy="240" r="4" /><circle className="modes-right modes-node" cx="240" cy="240" r="4" />
    </svg>
    <div className="studio-modes">{modes.map((mode, i) => <article key={mode.name} data-active={i === active} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
      <h3>{mode.name}</h3><p>{mode.text}</p><WorkLink href={mode.href} navigate={navigate} className="studio-text-link">{mode.link}</WorkLink>
    </article>)}</div>
  </div>;
}

/* PostNL: work flows along a line, snags where the friction is, and clears once it is seen. */
export function WorkflowDiagram() {
  const state = useRef({ resolve: 0, particles: Array.from({ length: 26 }, (_, i) => i / 26) });
  const ref = useStage<HTMLCanvasElement>(({ ctx, w, h, level, t, dt, arrive, still }) => {
    if (!ctx) return;
    const s = state.current;
    const knot = .44, cycle = still ? 0 : clamp(Math.sin(t * Math.PI * 2 / 9 - 1.2) * 2.4);
    s.resolve = still ? 1 : toward(s.resolve, Math.max(cycle, level), dt, .9);
    const tangle = 1 - s.resolve, mid = h * .46, grow = ease(arrive);
    const line = (p: number): [number, number] => {
      const near = bell(p, knot, .075), a = (p - knot) * 95;
      return [mix(.07, .93, p) * w + near * tangle * Math.sin(a * .9) * h * .2, mid + Math.sin(p * 6.4) * h * .06 + near * tangle * Math.cos(a) * h * .26 * grow];
    };
    ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.3, w / 620); ctx.strokeStyle = 'rgba(20,20,20,.85)'; ctx.beginPath();
    for (let i = 0; i <= 1600 * grow; i++) { const [lx, ly] = line(i / 1600); if (i) ctx.lineTo(lx, ly); else ctx.moveTo(lx, ly); }
    ctx.stroke();
    if (still) { ctx.strokeStyle = 'rgba(20,20,20,.2)'; s.resolve = 0; ctx.beginPath(); for (let i = 0; i <= 1600; i++) { const p = i / 1600, near = bell(p, knot, .075), a = (p - knot) * 95; ctx.lineTo(mix(.07, .93, p) * w + near * Math.sin(a * .9) * h * .2, mid + Math.sin(p * 6.4) * h * .06 + near * Math.cos(a) * h * .26); } ctx.stroke(); s.resolve = 1; }
    // A second, dashed line takes part only where it helps.
    ctx.setLineDash([3, 6]); ctx.strokeStyle = `rgba(20,20,20,${.7 * s.resolve * grow})`; ctx.beginPath();
    for (let i = 0; i <= 240; i++) { const p = mix(knot - .16, knot + .3, i / 240); const [lx, ly] = line(p); const off = Math.sin(i / 240 * Math.PI) * h * .19 * s.resolve; if (i) ctx.lineTo(lx, ly + off); else ctx.moveTo(lx, ly + off); }
    ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#141414';
    s.particles = s.particles.map(p => (p + dt * .06 * (1 - .93 * tangle * bell(p, knot, .09))) % 1);
    for (const p of s.particles) if (p < grow) { const [lx, ly] = line(p); ctx.beginPath(); ctx.arc(lx, ly, Math.max(2, w / 330), 0, 6.283); ctx.fill(); }
    [.02, .3, .64, .98].forEach(p => { const [lx, ly] = line(p); ctx.fillStyle = '#ececea'; ctx.strokeStyle = 'rgba(20,20,20,.9)'; ctx.beginPath(); ctx.arc(lx, ly, Math.max(5, w / 150) * grow, 0, 6.283); ctx.fill(); ctx.stroke(); });
  }, { host: 'a, figure', reach: 1 });
  return <canvas ref={ref} className="work-diagram" />;
}

/* Pathology: a signal that thins out upstream leaves every later station guessing. */
export function UpstreamDiagram() {
  const state = useRef({ resolve: 0 });
  const ref = useStage<HTMLCanvasElement>(({ ctx, w, h, level, t, dt, arrive, still }) => {
    if (!ctx) return;
    const s = state.current;
    const cycle = still ? 0 : clamp(Math.sin(t * Math.PI * 2 / 9 + .6) * 2.4);
    s.resolve = still ? .3 : toward(s.resolve, Math.max(cycle, level), dt, 1);
    const grow = ease(arrive), mid = h * .47, stations = [.12, .373, .627, .88], amp = h * .15;
    ctx.lineWidth = 1.3;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < 300; i++) {
        const p = mix(.02, .98, i / 300), q = mix(.02, .98, (i + 1) / 300);
        if (p > grow) break;
        const lost = clamp((p - .16) * 7) * (1 - s.resolve * clamp(1.5 - Math.max(0, p - s.resolve)));
        const f = (v: number) => mid + Math.sin(v * 74 - t * 3) * amp * (1 - lost * .96) * (pass ? -.45 : 1);
        ctx.strokeStyle = `rgba(245,245,243,${(pass ? .35 : .95) * (1 - lost * .72)})`;
        if (lost > .5 && i % 4 > 1) continue;
        ctx.beginPath(); ctx.moveTo(p * w, f(p)); ctx.lineTo(q * w, f(q)); ctx.stroke();
      }
    }
    stations.forEach((p, i) => {
      const on = i === 0 ? 1 : clamp(s.resolve * 3 - i * .55), r = Math.max(9, h * .075);
      ctx.beginPath(); ctx.arc(p * w, mid, r * grow, 0, 6.283); ctx.fillStyle = '#17171a'; ctx.fill();
      ctx.strokeStyle = `rgba(245,245,243,${.4 + .6 * on})`; ctx.stroke();
      ctx.beginPath(); ctx.arc(p * w, mid, r * .42 * on * grow, 0, 6.283); ctx.fillStyle = '#f5f5f3'; ctx.fill();
    });
  }, { host: 'a, figure', reach: 1 });
  return <canvas ref={ref} className="work-diagram" />;
}

/* The Bridge: requests reach out from one side; only an accepted one becomes a crossing. Position never means rank. */
export function ConnectionDiagram() {
  const ref = useStage<HTMLCanvasElement>(({ ctx, w, h, level, t, arrive, still }) => {
    if (!ctx) return;
    const grow = ease(arrive), left = w * .12, right = w * .88, top = h * .14, tall = h * .66, r = Math.max(4, w / 170);
    const buyers = [.2, .5, .8], firms = [0, 1, 2, 3, 4, 5, 6];
    const cycle = still ? 0 : Math.floor(t / 8), beat = still ? 1 : (t % 8) / 8;
    // Each cycle deals the same businesses into new places.
    const place = (n: number, turn: number) => (n * 3 + turn * 2) % 7;
    const settle = ease(clamp(beat * 5)), fade = still ? 1 : 1 - clamp((beat - .92) / .08);
    const firmY = (n: number) => top + tall * mix(place(n, Math.max(0, cycle - 1)), place(n, cycle), settle) / 6;
    const from = top + tall * buyers[cycle % 3], matches = [0, 2, 5].map(n => (n + cycle) % 7), accepted = matches[cycle % 3];
    const curve = (n: number, p: number): [number, number] => { const s = p * p * (3 - 2 * p); return [mix(left, right, p), mix(from, firmY(n), s) - Math.sin(p * Math.PI) * h * .05]; };
    ctx.lineCap = 'round';
    const trace = (n: number, until: number) => { ctx.beginPath(); for (let i = 0; i <= 90 * until; i++) { const [px, py] = curve(n, i / 90); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke(); };
    const reach = still ? 1 : ease(clamp((beat - .03) / .2)), join = still ? 1 : ease(clamp((beat - .34) / .16));
    ctx.lineWidth = Math.max(1.2, w / 700); ctx.setLineDash([2, 7]); ctx.strokeStyle = `rgba(20,20,20,${.6 * fade * grow})`;
    matches.forEach(n => trace(n, reach)); ctx.setLineDash([]);
    if (join > 0) { ctx.lineWidth = Math.max(1.8, w / 420) * (1 + level * .4); ctx.strokeStyle = `rgba(20,20,20,${.92 * fade * grow})`; trace(accepted, join); }
    const dot = (px: number, py: number, solid: boolean) => { ctx.beginPath(); ctx.arc(px, py, r * grow, 0, 6.283); ctx.fillStyle = solid ? '#141414' : '#e6e9ee'; ctx.fill(); ctx.lineWidth = 1.3; ctx.strokeStyle = 'rgba(20,20,20,.9)'; ctx.stroke(); };
    buyers.forEach((b, i) => dot(left, top + tall * b, i === cycle % 3));
    firms.forEach(n => dot(right, firmY(n), n === accepted && join > .95 && fade > .5));
  }, { host: 'a, figure', reach: 1 });
  return <canvas ref={ref} className="work-diagram" />;
}

/* The four kinds of friction, as knots on one line. The one you attend to comes undone. */
const FRICTION = ['Knowledge fragmented across people and documents', 'Analysis that became a bottleneck', 'Difficulty demonstrating the value of the team’s work', 'Learning loops that were slow to close'];
export function FrictionDiagram() {
  const state = useRef([0, 0, 0, 0]);
  const ref = useStage<HTMLCanvasElement>(({ ctx, w, h, x, y, level, t, dt, arrive, still }) => {
    if (!ctx) return;
    // On a phone the line runs across, then returns for a second row.
    const rows = w < 600 ? 2 : 1, tall = h / rows, grow = ease(arrive), wide = w * rows;
    const knots = [.125, .375, .625, .875], at = (x + Math.min(rows - 1, Math.floor(y / tall)) * w) / wide;
    state.current = state.current.map((v, i) => still ? 0 : toward(v, level * clamp(1.35 - Math.abs(at - knots[i]) * 9), dt, .8));
    ctx.lineJoin = 'round'; ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(20,20,20,.88)'; ctx.beginPath();
    let last = -1;
    for (let i = 0; i <= 2400 * grow; i++) {
      const p = i / 2400, row = Math.min(rows - 1, Math.floor(p * rows));
      let lx = p * wide - row * w, ly = tall * (rows > 1 ? row + .36 : .5) + Math.sin(p * 9 + (still ? 0 : t * .3)) * tall * .025;
      knots.forEach((k, n) => {
        const a = (p - k) * [170, 130, 210, 150][n], near = bell(p, k, .034) * (1 - state.current[n]);
        lx += near * Math.sin(a * [.9, 1, .8, 1.1][n]) * wide * .035; ly += near * Math.cos(a) * tall * [.3, .22, .27, .33][n];
      });
      if (row !== last) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
      last = row;
    }
    ctx.stroke();
  }, { reach: 40, ghost: true });
  return <figure className="friction"><canvas ref={ref} aria-hidden="true" /><figcaption>{FRICTION.map(text => <span key={text}>{text}</span>)}</figcaption></figure>;
}
