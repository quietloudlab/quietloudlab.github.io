import { useRef } from 'react';
import { bell, bloom, ease, mix, toward, useStage } from './signal';
import './questionField.css';

// Editorial metaphors, not data. Each question is answered by how the same marks behave:
// 0 legible systems: attention raises stems and reveals what is connected to what.
// 1 co-creativity: one curve is yours; the dashed one replies a moment later.
// 2 collective intelligence: separate peaks gather around the point of attention.
// 3 thoughtful work: restless marks settle and slow down.
const PROFILES = [
  { name: 'relationships', values: [.22, .1, .62, .5, .1, .42, .78, .11, .78], links: 1, reply: 0, calm: 0 },
  { name: 'contributions', values: [.36, .14, .74, .5, .1, 0, .78, .11, 0], links: 0, reply: 1, calm: 0 },
  { name: 'collective', values: [.24, .1, .52, .5, .11, .7, .76, .1, .58], links: .6, reply: 0, calm: 0 },
  { name: 'clusters', values: [.22, .16, .44, .5, .2, .6, .78, .16, .5], links: 0, reply: 0, calm: 1 },
];

export function QuestionField({ focus }: { focus: number }) {
  const index = PROFILES[focus] ? focus : 0;
  const active = useRef(index);
  active.current = index;
  const state = useRef({ v: [...PROFILES[index].values], links: PROFILES[index].links, reply: PROFILES[index].reply, calm: PROFILES[index].calm, answer: .64, modes: [0, 1, 2, 3].map((i): number => i === index ? 1 : 0) });
  const point = useRef(.5);
  const ref = useStage<HTMLCanvasElement>(({ ctx, w, h, x, level, t, dt, arrive, still }, element) => {
    if (!ctx) return;
    const s = state.current, profile = PROFILES[active.current];
    const pace = still ? 1e-4 : active.current === 3 ? 1.5 : .8;
    s.v = s.v.map((v, i) => toward(v, profile.values[i], dt || 1, pace));
    s.links = toward(s.links, profile.links, dt || 1, pace); s.reply = toward(s.reply, profile.reply, dt || 1, pace); s.calm = toward(s.calm, profile.calm, dt || 1, pace);
    s.modes = s.modes.map((m, i) => toward(m, i === active.current ? 1 : 0, dt || 1, pace));
    const [legible, together, gather] = s.modes;
    const light = getComputedStyle(element).getPropertyValue('--field-ink').trim() === '#282828';
    const ink = light ? '40,40,40' : '236,236,234';
    const fx = x / w, grow = ease(arrive), base = h * .84, scale = h * .74;
    const breathe = still ? 1 : 1 + .04 * Math.sin(t * Math.PI * 2 / 6);
    const lobes = [0, 1, 2].map(i => ({
      c: mix(mix(s.v[i * 3], fx, i === 0 ? together * level * .9 : 0), fx + (i - 1) * .085, gather * level * .82),
      w: s.v[i * 3 + 1], h: s.v[i * 3 + 2] * (1 + gather * level * .22) * (1 - s.calm * level * .55),
    }));
    // The reply trails by about a quarter of a second, and never quite copies.
    s.answer = toward(s.answer, mix(.64, Math.min(.9, Math.max(.1, lobes[0].c + (lobes[0].c > .62 ? -.2 : .2))), level), dt || 1, .75);
    const reply = (px: number) => s.reply * (.58 + .2 * level) * bell(px, s.answer, .15);
    const field = (px: number) => {
      const restless = still ? 0 : s.calm * (1 - level) * .1 * Math.sin(px * 58 + t * 2.4) * Math.sin(px * 23 - t * 1.6);
      const settled = s.calm * level * .72 * bell(px, fx, .2);
      return grow * breathe * Math.max(.012, Math.max(...lobes.map(l => l.h * bell(px, l.c, l.w)), settled) + restless + legible * level * .34 * bell(px, fx, .055));
    };
    const X = (px: number) => px * w, Y = (v: number) => base - v * scale;
    bloom(ctx, x, base - h * .24, Math.min(h * .95, w * .4), level * .85);

    const step = w < 600 ? 9 : 12;
    ctx.lineWidth = 1;
    for (let sx = step / 2; sx < w; sx += step) {
      const px = sx / w, v = field(px), near = level * bell(px, fx, .12);
      ctx.strokeStyle = `rgba(${ink},${.42 + .5 * near})`;
      ctx.beginPath(); ctx.moveTo(sx, base); ctx.lineTo(sx, Y(v)); ctx.stroke();
      const r = reply(px) * grow;
      if (r > .02) { ctx.setLineDash([2, 4]); ctx.strokeStyle = `rgba(${ink},.55)`; ctx.beginPath(); ctx.moveTo(sx + 3, base); ctx.lineTo(sx + 3, Y(r)); ctx.stroke(); ctx.setLineDash([]); }
      ctx.fillStyle = `rgba(${ink},.95)`;
      ctx.beginPath(); ctx.arc(sx, base + 13, 1 + Math.max(v, r) * 3.4, 0, 6.283); ctx.fill();
    }
    const curve = (fn: (px: number) => number, dash: number[], alpha: number) => {
      if (alpha < .02) return;
      ctx.setLineDash(dash); ctx.strokeStyle = `rgba(${ink},${alpha})`; ctx.lineWidth = 1.2; ctx.beginPath();
      for (let sx = 0; sx <= w; sx += 5) { const y = Y(fn(sx / w)); if (sx) ctx.lineTo(sx, y); else ctx.moveTo(sx, y); }
      ctx.stroke(); ctx.setLineDash([]);
    };
    curve(field, [], .85 * s.reply); curve(px => Math.max(.012, reply(px) * grow), [4, 5], .85 * s.reply);
    const arc = (from: number, to: number, alpha: number) => {
      const y1 = Y(field(from)), y2 = Y(field(to)), top = Math.max(6, Math.min(y1, y2) - h * .16);
      ctx.strokeStyle = `rgba(${ink},${alpha})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(from), y1);
      ctx.bezierCurveTo(X(mix(from, to, .33)), top, X(mix(from, to, .67)), top, X(to), y2); ctx.stroke();
    };
    const linked = s.links * grow;
    if (linked > .02) {
      arc(lobes[0].c, lobes[1].c, linked * (.3 + .5 * level)); arc(lobes[1].c, lobes[2].c, linked * (.3 + .5 * level));
      if (level > .02) for (const lobe of lobes) if (Math.abs(lobe.c - fx) > .05) arc(fx, lobe.c, legible * level * .8);
      ctx.fillStyle = `rgba(${ink},${linked})`;
      for (const lobe of lobes) { ctx.beginPath(); ctx.arc(X(lobe.c), Y(field(lobe.c)), 3 + level * 1.5, 0, 6.283); ctx.fill(); }
    }
  }, { reach: 60, ghost: true, scroll: .35, deps: [index] });
  const move = (next: number) => { point.current = Math.max(0, Math.min(1, next)); ref.nudge(point.current); const el = ref.current; el?.setAttribute('aria-valuenow', String(Math.round(point.current * 100))); };

  return <canvas ref={ref} className="studio-question-field" data-theme={PROFILES[index].name} role="slider" tabIndex={0}
    aria-label="Move your attention across the diagram" aria-valuemin={0} aria-valuemax={100} aria-valuenow={50}
    onFocus={event => { if (event.currentTarget.matches(':focus-visible')) move(point.current); }}
    onKeyDown={event => {
      const by = { ArrowRight: .05, ArrowUp: .05, ArrowLeft: -.05, ArrowDown: -.05 }[event.key];
      if (by) { event.preventDefault(); move(point.current + by); }
      if (event.key === 'Home' || event.key === 'End') { event.preventDefault(); move(event.key === 'Home' ? 0 : 1); }
    }} />;
}
