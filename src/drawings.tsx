import { bell, bloom, clamp, ease, mix, useStage } from './signal';

/* Page openings and threads. Each one starts from the same quiet line as the rest of the site. */

/** Research: a dotted horizon along the top of the dark chapter. It is flat on arrival, rises once, then answers the pointer. */
export function HorizonLine() {
  const ref = useStage<HTMLCanvasElement>(({ ctx, w, h, x, level, t, arrive, still }) => {
    if (!ctx) return;
    const base = h - 14, rise = still ? 1 : ease(arrive);
    const field = (p: number) => .2 * bell(p, .24, .1) + .5 * bell(p, .56, .13) + .82 * bell(p, .84, .1);
    bloom(ctx, x, base, h * .9, level * .5);
    ctx.lineWidth = 1; ctx.fillStyle = '#141414';
    for (let sx = 6; sx < w; sx += 12) {
      const p = sx / w, breathe = still ? 1 : 1 + .06 * Math.sin(t + p * 9);
      const v = (rise * breathe * field(p) * .62 + level * .5 * bell(sx, x, 120)) * h * .8;
      ctx.strokeStyle = `rgba(20,20,20,${.25 + .5 * clamp(v / h)})`;
      ctx.beginPath(); ctx.moveTo(sx, base); ctx.lineTo(sx, base - v); ctx.stroke();
      ctx.beginPath(); ctx.arc(sx, base + 7, 1 + v / h * 2.6, 0, 6.283); ctx.fill();
    }
  }, { reach: 120 });
  return <canvas ref={ref} className="horizon-line" aria-hidden="true" />;
}

/** Talks and workshops: one present, several futures. The branch nearest attention becomes the solid one. */
export function ForkLine() {
  const ref = useStage<HTMLCanvasElement>(({ ctx, w, h, y, level, t, arrive, still }) => {
    if (!ctx) return;
    const mid = h * .5, fork = .3, grow = ease(arrive), ends = [-.42, -.2, .02, .24, .43];
    const near = level > .03 ? ends.reduce((best, end, i) => Math.abs(mid + end * h - y) < Math.abs(mid + ends[best] * h - y) ? i : best, 0) : 2;
    ctx.lineWidth = 1.3;
    ends.forEach((end, i) => {
      const on = i === near, lift = level > .03 && on ? 1 : 0;
      ctx.setLineDash(on ? [] : [2, 6]); ctx.strokeStyle = `rgba(20,20,20,${on ? .9 : .5})`; ctx.beginPath();
      for (let k = 0; k <= 120; k++) {
        const p = k / 120; if (p > grow) break;
        const s = clamp((p - fork) / (1 - fork)), open = s * s * (3 - 2 * s);
        const wave = still ? 0 : Math.sin(p * 7 + t * .7 + i) * h * (.012 + .02 * lift) * open;
        const px = p * w, py = mid + end * h * open + wave;
        if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py);
      }
      ctx.stroke(); ctx.setLineDash([]);
      if (grow > .98) { ctx.fillStyle = on ? '#141414' : '#fff'; ctx.strokeStyle = 'rgba(20,20,20,.8)'; ctx.beginPath(); ctx.arc(w - 6, mid + end * h, on ? 4.5 : 3, 0, 6.283); ctx.fill(); ctx.stroke(); }
    });
    if (grow > fork) { ctx.fillStyle = '#141414'; ctx.beginPath(); ctx.arc(fork * w, mid, 3.5, 0, 6.283); ctx.fill(); }
  }, { reach: 60, ghost: true });
  return <canvas ref={ref} className="fork-line" aria-hidden="true" />;
}

/** Three ways of working together: touching once, taking turns, running side by side. */
export function PartnershipDrawing() {
  const ref = useStage<HTMLCanvasElement>(({ ctx, w, h, x, level, t, arrive }) => {
    if (!ctx) return;
    const mid = h * .5, grow = ease(arrive), third = w / 3, drift = t * .5;
    // Distance between the two lines, from one meeting to a constant company.
    const gap = (p: number) => {
      const once = 1 - bell(p, .165, .075), twine = Math.cos((p - .36) * 52 + drift), close = .17;
      const soft = (v: number) => { const c = clamp(v); return c * c * (3 - 2 * c); };
      const a = soft((p - .22) * 6), b = soft((p - .6) * 6);
      return mix(mix(once, twine * .55, a), close, b);
    };
    const sway = (p: number) => Math.sin(p * 9 + drift * .7) * h * .05;
    const loud = (p: number) => 1 + level * .55 * bell(p * w, x, third * .5);
    const line = (side: number, dash: number[]) => {
      ctx.setLineDash(dash); ctx.beginPath();
      for (let px = 0; px <= w * grow; px += 4) { const p = px / w, py = mid + sway(p) + side * gap(p) * h * .3 * loud(p); if (px) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
      ctx.stroke(); ctx.setLineDash([]);
    };
    ctx.lineWidth = 1.3; ctx.strokeStyle = 'rgba(20,20,20,.88)';
    line(1, []); line(-1, [2, 6]);
    ctx.fillStyle = '#141414';
    let before = gap(0);
    for (let px = 4; px <= w * grow; px += 4) { const now = gap(px / w); if (before * now < 0) { ctx.beginPath(); ctx.arc(px, mid + sway(px / w), 2.6, 0, 6.283); ctx.fill(); } before = now; }
    if (grow > .2) { ctx.beginPath(); ctx.arc(w * .165, mid + sway(.165), 3.4, 0, 6.283); ctx.fill(); }
  }, { reach: 60, ghost: true });
  return <canvas ref={ref} className="partnership-drawing" aria-hidden="true" />;
}

const TEMPLATES = [
  { name: 'Contextual Swim Lanes', lanes: ['Goals', 'Snapshot Moments', 'Pains / Frustrations', 'Needs', 'Core AI Enablements', 'Ideal Future State'] },
  { name: 'Action Banks', lanes: ['Human Actions', 'AI Actions', 'System Actions'] },
];

/** PostNL's two workshop canvases, redrawn. The workflow line from the top of the story runs through every lane. */
export function TemplateDrawing() {
  const ref = useStage<HTMLCanvasElement>(({ ctx, w, h, x, y, level, t, arrive, still }) => {
    if (!ctx) return;
    const down = w < 700, grow = ease(arrive), length = down ? h : w, across = down ? w : h;
    const at = (p: number): [number, number] => {
      const snag = bell(p, down ? .27 : .29, .05), a = (p - .28) * 120, live = still ? 0 : t * .4;
      const swell = level * 26 * bell(p * length, down ? y : x, 120);
      const off = across * (down ? .78 : .66) + Math.sin(p * 11 + live) * (down ? 14 : 30) + snag * Math.cos(a) * (down ? 22 : 44) - swell;
      const along = p * length + snag * Math.sin(a * .9) * (down ? 14 : 24);
      return down ? [off, along] : [along, off];
    };
    ctx.lineWidth = 1.4; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(20,20,20,.88)'; ctx.beginPath();
    for (let i = 0; i <= 1200 * grow; i++) { const [px, py] = at(i / 1200); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
    ctx.stroke();
    for (let i = 0; i < 9; i++) { const p = (i + .5) / 9; if (p > grow) break; const [px, py] = at(p); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(px, py, 5, 0, 6.283); ctx.fill(); ctx.stroke(); }
  }, { reach: 40, ghost: true });
  return <figure className="template-drawing">
    <canvas ref={ref} aria-hidden="true" />
    {TEMPLATES.map(({ name, lanes }) => <div key={name}><h3>{name}</h3><ul>{lanes.map(lane => <li key={lane}>{lane}</li>)}</ul></div>)}
  </figure>;
}
