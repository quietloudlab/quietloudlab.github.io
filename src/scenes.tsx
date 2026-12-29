import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play, Plus } from 'lucide-react';
import { ELEMENTS, nameOf, nextFrom, type Element as AtlasElement } from './atlas';

/* A time-based interaction, shown over time: one device, several states. */
export function PhoneSequence({ frames, alt, pace = 1700 }: { frames: string[]; alt: string; pace?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: .35 });
  const reduced = !!useReducedMotion();
  const [playing, setPlaying] = useState(!reduced);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!playing || !visible) return;
    const timer = setTimeout(() => setIndex(current => (current + 1) % frames.length), index === frames.length - 1 ? pace * 1.6 : pace);
    return () => clearTimeout(timer);
  }, [playing, visible, index, frames.length, pace]);
  return <div ref={ref} className="phone-sequence">
    <div className="phone-sequence-device" role="img" aria-label={alt}>{frames.map((src, i) => <img key={src} src={src} alt="" data-on={i === index} data-past={i < index} loading="lazy" decoding="async" />)}</div>
    <div className="phone-sequence-controls">
      <button type="button" aria-label={playing ? 'Pause sequence' : 'Play sequence'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={12} fill="currentColor" strokeWidth={0} /> : <Play size={12} fill="currentColor" strokeWidth={0} />}</button>
      {frames.map((src, i) => <button type="button" key={src} className="phone-sequence-step" aria-label={`Step ${i + 1} of ${frames.length}`} aria-current={i === index ? 'step' : undefined} onClick={() => { setIndex(i); setPlaying(false); }}><span style={{ animationDuration: `${pace}ms` }} data-run={playing && visible && i === index} data-done={i < index} /></button>)}
    </div>
  </div>;
}

/* Studio, being used: one map assembles itself, then it is yours. Drag to rearrange,
   select to read, and connect whatever the Atlas says could come next.
   Labels are from the example map in the product screenshot. */
type StudioNode = { id: string; ref: string; x: number; y: number; name: string };
const WIDE: StudioNode[] = [
  { id: 'app', ref: 'tp_mobile', x: 24, y: 196, name: 'Patient App' },
  { id: 'goal', ref: 'human_select_option', x: 214, y: 196, name: 'Select Condition + Goal' },
  { id: 'grant', ref: 'human_choose', x: 214, y: 316, name: 'Grant Data Permissions' },
  { id: 'gate', ref: 'system_rules', x: 439, y: 256, name: 'Validate Consent' },
  { id: 'signals', ref: 'task_extract', x: 439, y: 116, name: 'Extract Signals' },
  { id: 'state', ref: 'task_represent', x: 634, y: 40, name: 'Represent State' },
  { id: 'summary', ref: 'data_structured_text', x: 634, y: 176, name: 'Feature Summary' },
];
const EDGES: [string, string][] = [['app', 'goal'], ['goal', 'grant'], ['grant', 'gate'], ['gate', 'signals'], ['signals', 'state'], ['signals', 'summary']];
// The same map, top to bottom, for narrow screens.
const TALL: [number, number][] = [[95, 8], [84, 98], [84, 188], [95, 278], [95, 368], [12, 468], [178, 468]];
const BOX = { wide: [800, 420], tall: [340, 640] } as const, H = 64;
const start = (tall: boolean) => WIDE.map((node, i) => tall ? { ...node, x: TALL[i][0], y: TALL[i][1] } : node);
const kindOf = (node: StudioNode) => ELEMENTS.get(node.ref)!.kind;
const widthOf = (node: StudioNode) => kindOf(node) === 'human' ? 172 : 150;

/** The nearest clear space to a node, or nothing when the canvas is full. */
function clearing(nodes: StudioNode[], near: StudioNode, width: number, [w, h]: readonly [number, number]) {
  let best: { x: number; y: number; far: number } | null = null;
  for (let x = 12; x <= w - width - 12; x += 8) for (let y = 12; y <= h - H - 12; y += 8) {
    if (nodes.some(node => x < node.x + widthOf(node) + 16 && x + width + 16 > node.x && y < node.y + H + 16 && y + H + 16 > node.y)) continue;
    const far = Math.hypot(x - near.x - 200, (y - near.y) * 1.2);
    if (!best || far < best.far) best = { x, y, far };
  }
  return best;
}

export function StudioLoop() {
  const ref = useRef<HTMLDivElement>(null), svg = useRef<SVGSVGElement>(null);
  const visible = useInView(ref, { amount: .3 });
  const reduced = !!useReducedMotion();
  const [tall, setTall] = useState(() => window.innerWidth < 640);
  const [nodes, setNodes] = useState(() => start(window.innerWidth < 640));
  const [edges, setEdges] = useState(EDGES);
  const [step, setStep] = useState(WIDE.length);
  const [yours, setYours] = useState(false);
  const [over, setOver] = useState<string | null>(null), [chosen, setChosen] = useState<string | null>(null), [held, setHeld] = useState<string | null>(null);
  const grab = useRef<{ id: string; px: number; py: number; x: number; y: number; moved: boolean } | null>(null);
  const count = useRef(0);
  const box = tall ? BOX.tall : BOX.wide;
  const reset = (narrow = tall) => { setNodes(start(narrow)); setEdges(EDGES); setChosen(null); setYours(false); setStep(WIDE.length); };
  useEffect(() => {
    const query = window.matchMedia('(max-width: 639px)'), update = () => { setTall(query.matches); reset(query.matches); };
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    // The map waits, complete, once someone is handling it.
    if (yours || over) { setStep(99); return; }
    if (!visible || reduced) return;
    setStep(current => Math.min(current, WIDE.length));
    const timer = setInterval(() => setStep(current => current >= WIDE.length + 3 ? 1 : current + 1), 1000);
    return () => clearInterval(timer);
  }, [visible, reduced, over, yours]);

  const put = (id: string, x: number, y: number) => setNodes(current => current.map(node => node.id === id ? { ...node, x: Math.max(4, Math.min(box[0] - widthOf(node) - 4, x)), y: Math.max(4, Math.min(box[1] - H - 4, y)) } : node));
  const drag = (event: PointerEvent) => {
    const at = grab.current;
    if (!at || !svg.current) return;
    const unit = box[0] / svg.current.clientWidth, dx = (event.clientX - at.px) * unit, dy = (event.clientY - at.py) * unit;
    if (!at.moved && Math.hypot(dx, dy) < 5) return;
    at.moved = true; setYours(true); setHeld(at.id); put(at.id, at.x + dx, at.y + dy);
  };
  const release = (cancelled = false) => {
    const at = grab.current;
    grab.current = null; setHeld(null);
    if (at && !at.moved && !cancelled) { setYours(true); setChosen(current => current === at.id ? null : at.id); }
  };
  const node = nodes.find(entry => entry.id === chosen), about = node && ELEMENTS.get(node.ref)!;
  const options = node ? nextFrom(node.ref).filter(next => next.id !== 'data_any' && !nodes.some(entry => entry.ref === next.id)).sort((a, b) => Number(a.kind === 'data') - Number(b.kind === 'data')).slice(0, 4) : [];
  const room = node && clearing(nodes, node, 172, box);
  const connect = (next: AtlasElement) => {
    if (!node) return;
    const spot = clearing(nodes, node, next.kind === 'human' ? 172 : 150, box);
    if (!spot) return;
    const id = `added-${count.current++}`;
    setNodes(current => [...current, { id, ref: next.id, x: spot.x, y: spot.y, name: next.name }]);
    setEdges(current => [...current, [node.id, id]]);
    setChosen(id);
  };
  const remove = () => {
    if (!node) return;
    setNodes(current => current.filter(entry => entry.id !== node.id));
    setEdges(current => current.filter(edge => !edge.includes(node.id)));
    setChosen(null); setOver(null);
  };
  const shown = (id: string) => step > nodes.findIndex(entry => entry.id === id);
  const near = over ?? chosen;
  return <div ref={ref} className="studio-loop">
    <svg ref={svg} viewBox={`0 0 ${box[0]} ${box[1]}`} role="group" aria-label="An example system map in AI Interaction Studio. Arrow keys move the selected node.">
      {edges.map(([a, b]) => {
        const f = nodes.find(entry => entry.id === a), t = nodes.find(entry => entry.id === b);
        if (!f || !t) return null;
        // Lines leave from whichever side faces the other node.
        const fw = widthOf(f), tw = widthOf(t), apart = t.x - f.x - fw, behind = f.x - t.x - tw, below = t.y >= f.y;
        const across = !tall && (apart > 12 || behind > 12);
        const p = across ? [apart > 12 ? f.x + fw : f.x, f.y + 32] : [f.x + fw / 2, below ? f.y + H : f.y], q = across ? [apart > 12 ? t.x : t.x + tw, t.y + 32] : [t.x + tw / 2, below ? t.y : t.y + H];
        const m = (p[0] + q[0]) / 2, n = (p[1] + q[1]) / 2;
        return <path key={`${a}-${b}`} pathLength={1} data-on={shown(b)} data-lit={near === a || near === b} d={across ? `M${p} C${m} ${p[1]} ${m} ${q[1]} ${q}` : `M${p} C${p[0]} ${n} ${q[0]} ${n} ${q}`} />;
      })}
      {nodes.map((entry, i) => {
        const { x, y, name, id } = entry, kind = kindOf(entry), what = ELEMENTS.get(entry.ref)!, same = what.name === name;
        return <g key={id} data-kind={kind} data-on={step > i} data-now={step === i + 1} data-held={held === id} data-chosen={chosen === id} style={{ transformOrigin: `${x + 75}px ${y + 32}px` }}
          role="button" tabIndex={0} aria-pressed={chosen === id} aria-label={same ? name : `${name}, ${what.name}`}
          onKeyDown={event => {
            if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setYours(true); setChosen(chosen === id ? null : id); }
            const by = ({ ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] } as Record<string, number[]>)[event.key];
            if (by && chosen === id) { event.preventDefault(); put(id, x + by[0], y + by[1]); }
          }}
          onFocus={() => setOver(id)} onBlur={() => setOver(null)}
          onPointerEnter={event => { if (event.pointerType === 'mouse') setOver(id); }} onPointerLeave={() => { if (!grab.current) setOver(null); }}
          onPointerDown={event => { grab.current = { id, px: event.clientX, py: event.clientY, x, y, moved: false }; event.currentTarget.setPointerCapture(event.pointerId); }}
          onPointerMove={drag} onPointerUp={() => release()} onPointerCancel={() => release(true)}>
          <rect x={x} y={y} width={widthOf(entry)} height={H} rx={kind === 'touch' ? 24 : 9} /><text x={x + 14} y={y + 25} className="studio-loop-kind">{same ? nameOf(kind) : what.name}</text><text x={x + 14} y={y + 45}>{name}</text></g>;
      })}
    </svg>
    <div className="studio-inspector" data-open={!!about}>
      {node && about && <div key={node.id}><p><strong>{about.name}</strong> {about.text}</p>
        <div className="studio-next">{room && options.map(next => <button type="button" key={next.id} data-kind={next.kind} onClick={() => connect(next)}><Plus size={13} aria-hidden="true" />{next.name}</button>)}</div></div>}
      {!about && <p>Drag a node, or select one to see what it could connect to.</p>}
      {yours && <div className="studio-tools">{node && <button type="button" onClick={remove}>Remove</button>}<button type="button" onClick={() => reset()}>Reset</button></div>}
    </div>
  </div>;
}
