import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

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

/* A working sample of the Atlas. Names and descriptions come from the published
   open-source package, @quietloudlab/ai-interaction-atlas 1.0.15. */
const LAYERS = ['All layers', 'Inbound', 'Internal', 'Outbound', 'Interactive'] as const;
const PATTERNS: [string, typeof LAYERS[number], string][] = [
  ['Detect', 'Inbound', 'Locate and identify objects in image, video, audio, or other data.'],
  ['Synthesize', 'Internal', 'Get the key points from multiple sources combined into one.'],
  ['Transform', 'Outbound', 'Modify style or format of existing content.'],
  ['Adapt', 'Interactive', 'Updates system behavior based on implicit or explicit feedback.'],
  ['Retrieve', 'Inbound', 'Find relevant documents or items from large collections using semantic search.'],
  ['Verify', 'Internal', 'Evaluate content/claims against evidence to determine accuracy, consistency, or compliance.'],
  ['Translate', 'Outbound', 'Convert content from one language or format to another.'],
  ['Plan', 'Interactive', 'Optimizes or generates a sequence of future actions to achieve a goal.'],
];
export function AtlasSample() {
  const [layer, setLayer] = useState<typeof LAYERS[number]>('All layers');
  return <div className="atlas-sample">
    <div className="atlas-sample-layers" role="group" aria-label="Filter AI patterns by layer">{LAYERS.map(name => <button key={name} type="button" aria-pressed={layer === name} onClick={() => setLayer(name)}>{name}</button>)}</div>
    <ul className="atlas-sample-grid">{PATTERNS.map(([name, group, text]) => {
      const on = layer === 'All layers' || layer === group;
      return <li key={name} data-on={on} data-layer={group} aria-hidden={!on}><small>{group}</small><strong>{name}</strong><p>{text}</p></li>;
    })}</ul>
  </div>;
}

/* Studio, being used: one map assembling, node by node, on a ten-second loop.
   Labels are from the example map in the product screenshot. */
const NODES: [number, number, string, string, string][] = [
  [24, 196, 'touch', 'Mobile app', 'Patient App'],
  [214, 196, 'human', 'Select option', 'Select Condition + Goal'],
  [214, 316, 'human', 'Choose winner', 'Grant Data Permissions'],
  [439, 256, 'system', 'Logic gate', 'Validate Consent'],
  [439, 116, 'ai', 'Extract', 'Extract Signals'],
  [634, 40, 'ai', 'Represent', 'Represent State'],
  [634, 176, 'data', 'Structured text', 'Feature Summary'],
];
const EDGES: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6]];
// The same map, top to bottom, for narrow screens.
const TALL: [number, number][] = [[95, 8], [84, 98], [84, 188], [95, 278], [95, 368], [12, 468], [178, 468]];
const REACH = 40;

export function StudioLoop() {
  const ref = useRef<HTMLDivElement>(null), svg = useRef<SVGSVGElement>(null);
  const visible = useInView(ref, { amount: .3 });
  const reduced = !!useReducedMotion();
  const [step, setStep] = useState(NODES.length);
  const [tall, setTall] = useState(() => window.innerWidth < 640);
  const [over, setOver] = useState<number | null>(null);
  const [moved, setMoved] = useState<{ node: number; x: number; y: number } | null>(null);
  const grab = useRef<{ x: number; y: number } | null>(null);
  const spring = useRef(0);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 639px)'), update = () => setTall(query.matches);
    query.addEventListener('change', update);
    return () => { query.removeEventListener('change', update); cancelAnimationFrame(spring.current); };
  }, []);
  useEffect(() => {
    // The map waits, complete, while someone is handling it.
    if (over !== null || moved) { setStep(NODES.length); return; }
    if (!visible || reduced) return;
    const timer = setInterval(() => setStep(current => current >= NODES.length + 3 ? 1 : current + 1), 1000);
    return () => clearInterval(timer);
  }, [visible, reduced, over, moved === null]);

  const drag = (event: PointerEvent, node: number) => {
    if (!grab.current || !svg.current) return;
    const unit = svg.current.viewBox.baseVal.width / svg.current.clientWidth;
    const dx = (event.clientX - grab.current.x) * unit, dy = (event.clientY - grab.current.y) * unit, far = Math.hypot(dx, dy);
    const give = far ? REACH * (1 - Math.exp(-far / REACH)) / far : 0;
    setMoved({ node, x: dx * give, y: dy * give });
  };
  const release = () => {
    if (!grab.current) return;
    grab.current = null;
    const from = moved, start = performance.now();
    if (!from) return;
    const back = (now: number) => {
      const p = reduced ? 1 : Math.min(1, (now - start) / 300), left = Math.pow(1 - p, 3) * Math.cos(p * 5);
      setMoved(p < 1 ? { ...from, x: from.x * left, y: from.y * left } : null);
      if (p < 1) spring.current = requestAnimationFrame(back);
    };
    spring.current = requestAnimationFrame(back);
  };
  const place = (i: number): [number, number] => {
    const [x, y] = tall ? TALL[i] : [NODES[i][0], NODES[i][1]];
    return moved?.node === i ? [x + moved.x, y + moved.y] : [x, y];
  };
  const width = (i: number) => NODES[i][2] === 'human' ? 172 : 150;
  return <div ref={ref} className="studio-loop"><svg ref={svg} viewBox={tall ? '0 0 340 540' : '0 0 800 420'} role="img" aria-label="An example system map being assembled in AI Interaction Studio">
    {EDGES.map(([from, to]) => {
      const [x1, y1] = place(from), [x2, y2] = place(to);
      const down = tall || NODES[from][0] === NODES[to][0];
      const a = down ? [x1 + width(from) / 2, y1 + 64] : [x1 + width(from), y1 + 32], b = down ? [x2 + width(to) / 2, y2] : [x2, y2 + 32], m = (a[0] + b[0]) / 2, n = (a[1] + b[1]) / 2;
      return <path key={`${from}-${to}`} pathLength={1} data-on={step > to} data-lit={over === from || over === to} d={down ? `M${a} C${a[0]} ${n} ${b[0]} ${n} ${b}` : `M${a} C${m} ${a[1]} ${m} ${b[1]} ${b}`} />;
    })}
    {NODES.map(([, , kind, label, name], i) => {
      const [x, y] = place(i);
      return <g key={name} data-kind={kind} data-on={step > i} data-now={step === i + 1} data-held={moved?.node === i} style={{ transformOrigin: `${x + 75}px ${y + 32}px` }}
        onPointerEnter={event => { if (event.pointerType === 'mouse') setOver(i); }} onPointerLeave={() => { if (!grab.current) setOver(null); }}
        onPointerDown={event => { cancelAnimationFrame(spring.current); grab.current = { x: event.clientX, y: event.clientY }; event.currentTarget.setPointerCapture(event.pointerId); }}
        onPointerMove={event => drag(event, i)} onPointerUp={release} onPointerCancel={release}>
        <rect x={x} y={y} width={width(i)} height="64" rx={kind === 'touch' ? 24 : 9} /><text x={x + 14} y={y + 25} className="studio-loop-kind">{label}</text><text x={x + 14} y={y + 45}>{name}</text></g>;
    })}
  </svg></div>;
}
