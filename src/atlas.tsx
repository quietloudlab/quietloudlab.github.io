import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ATLAS_LINKS, ATLAS_ROWS, type Dimension } from './atlasData';

/* The Atlas, small enough to walk through. Every name, description, link and reason
   is generated from the published package; see scripts/build-atlas-data.mjs. */
export type Element = { id: string; kind: Dimension; name: string; layer: string; text: string; note: string };
export const ELEMENTS = new Map<string, Element>(ATLAS_ROWS.map(([id, kind, name, layer, text, note]) => [id, { id, kind, name, layer, text, note }]));
export const DIMENSIONS: { kind: Dimension; name: string; one: string; start: string }[] = [
  { kind: 'ai', name: 'AI patterns', one: 'AI pattern', start: 'task_extract' },
  { kind: 'human', name: 'Human actions', one: 'Human action', start: 'human_review' },
  { kind: 'system', name: 'System operations', one: 'System operation', start: 'system_rules' },
  { kind: 'data', name: 'Data artifacts', one: 'Data artifact', start: 'data_score' },
  { kind: 'constraint', name: 'Constraints', one: 'Constraint', start: 'const_human_loop' },
  { kind: 'touch', name: 'Touchpoints', one: 'Touchpoint', start: 'tp_chat' },
];
export const nameOf = (kind: Dimension) => DIMENSIONS.find(entry => entry.kind === kind)!.one;
type Link = { id: string; why: string };
const before = new Map<string, Link[]>(), after = new Map<string, Link[]>();
for (const [from, to, why] of ATLAS_LINKS) {
  after.set(from, [...(after.get(from) ?? []), { id: to, why }]);
  before.set(to, [...(before.get(to) ?? []), { id: from, why }]);
}
export const nextFrom = (id: string) => (after.get(id) ?? []).map(link => ELEMENTS.get(link.id)!);
const SHOWN = 6;
type Side = { links: Link[]; more: number };

/** A readable few on each side, mixing data with actions, never the same thing twice. */
function sides(id: string): { left: Side; right: Side; rules: Link[] } {
  const seen = new Set([id]);
  const take = (all: Link[]): Side => {
    const fresh = all.filter(link => !seen.has(link.id) && link.id !== 'data_any');
    const data = fresh.filter(link => ELEMENTS.get(link.id)!.kind === 'data'), rest = fresh.filter(link => ELEMENTS.get(link.id)!.kind !== 'data');
    const some = rest.slice(0, Math.max(3, SHOWN - data.length)), links = [...data.slice(0, SHOWN - some.length), ...some];
    links.forEach(link => seen.add(link.id));
    return { links, more: fresh.length - links.length };
  };
  const incoming = before.get(id) ?? [], isRule = (link: Link) => ELEMENTS.get(link.id)!.kind === 'constraint';
  const right = take(after.get(id) ?? []), left = take(incoming.filter(link => !isRule(link)));
  return { left, right, rules: incoming.filter(isRule).slice(0, 3) };
}

const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function AtlasMap({ index = false }: { index?: boolean }) {
  const [id, setId] = useState('task_extract');
  const [trail, setTrail] = useState<string[]>(['task_extract']);
  const [over, setOver] = useState<string | null>(null);
  const [curves, setCurves] = useState<{ id: string; d: string }[]>([]);
  const reduced = !!useReducedMotion();
  const stage = useRef<HTMLDivElement>(null), card = useRef<HTMLDivElement>(null);
  const from = useRef<DOMRect | null>(null);
  const item = ELEMENTS.get(id)!, { left, right, rules } = useMemo(() => sides(id), [id]);
  const linked = useMemo(() => new Set([...left.links, ...right.links, ...rules].map(link => link.id)), [left, right, rules]);

  const go = (next: string, source?: globalThis.Element | null, fresh = false) => {
    if (next === id) return;
    from.current = source?.getBoundingClientRect() ?? null;
    setOver(null); setId(next);
    setTrail(current => fresh ? [next] : current.includes(next) ? current.slice(0, current.indexOf(next) + 1) : [...current, next].slice(-4));
  };

  // Lines are measured from resting positions, so they hold still while cards travel.
  const draw = useCallback(() => {
    const root = stage.current, middle = card.current;
    if (!root || !middle) return;
    const spot = (node: HTMLElement) => { let x = 0, y = 0, el: HTMLElement | null = node; while (el && el !== root) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent as HTMLElement | null; } return { x, y, w: node.offsetWidth, h: node.offsetHeight }; };
    if (getComputedStyle(root).getPropertyValue('--flow').trim() === 'down') { setCurves([]); return; }
    const c = spot(middle);
    setCurves([...root.querySelectorAll<HTMLElement>('[data-side]')].map(node => {
      const n = spot(node), start = node.dataset.side === 'left', y = n.y + n.h / 2;
      const nodes = root.querySelectorAll(`[data-side=${node.dataset.side}]`), at = [...nodes].indexOf(node);
      const port = c.y + c.h / 2 + (at - (nodes.length - 1) / 2) * Math.min(9, c.h / 2 / nodes.length);
      const a = start ? [n.x + n.w, y] : [c.x + c.w, port], b = start ? [c.x, port] : [n.x, y], m = (a[0] + b[0]) / 2;
      return { id: node.dataset.id!, d: `M${a}C${m} ${a[1]} ${m} ${b[1]} ${b}` };
    }));
  }, []);
  useIsoLayout(() => {
    draw();
    const node = card.current, start = from.current;
    from.current = null;
    if (!node || !start) return;
    node.focus({ preventScroll: true });
    if (reduced) return;
    // The choice moves to the middle: what you touched is what you are now looking at.
    const end = node.getBoundingClientRect();
    node.animate([{ transform: `translate(${start.left + start.width / 2 - end.left - end.width / 2}px, ${start.top + start.height / 2 - end.top - end.height / 2}px) scale(.62)`, opacity: .5 }, { transform: 'none', opacity: 1 }], { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }, [id, draw, reduced]);
  useEffect(() => {
    const watch = new ResizeObserver(draw);
    if (stage.current) watch.observe(stage.current);
    return () => watch.disconnect();
  }, [draw]);

  const chip = (link: Link, i: number, side?: 'left' | 'right') => {
    const node = ELEMENTS.get(link.id)!;
    return <li key={link.id} style={{ '--i': i } as CSSProperties}><button type="button" className="atlas-chip" data-kind={node.kind} data-side={side} data-id={link.id} data-lit={over === link.id} aria-label={`${node.name}, ${nameOf(node.kind)}`}
      onClick={event => go(link.id, event.currentTarget)} onPointerEnter={event => { if (event.pointerType === 'mouse') setOver(link.id); }} onPointerLeave={() => setOver(null)} onFocus={() => setOver(link.id)} onBlur={() => setOver(null)}>{node.name}</button></li>;
  };
  const column = (side: 'left' | 'right', { links, more }: Side) => <div className="atlas-side" data-empty={!links.length}>
    <ul aria-label={side === 'left' ? 'Comes before' : 'Comes after'}>{links.map((link, i) => chip(link, i, side))}</ul>{more > 0 && <small>+{more}</small>}
  </div>;
  const hovered = over ? [...left.links, ...right.links, ...rules].find(link => link.id === over) : undefined;
  const whisper = hovered ? hovered.why || ELEMENTS.get(hovered.id)!.text : item.note;

  return <div className="atlas" data-index={index}>
    <div className="atlas-dimensions" role="group" aria-label="Dimensions of the Atlas">{DIMENSIONS.map(({ kind, name, start }) => <button key={kind} type="button" data-kind={kind} aria-pressed={item.kind === kind} onClick={event => { if (item.kind !== kind) go(start, event.currentTarget, true); }}>{name}<sup>{ATLAS_ROWS.filter(row => row[1] === kind).length}</sup></button>)}</div>
    <div ref={stage} className="atlas-stage">
      <svg className="atlas-lines" aria-hidden="true">{curves.map((curve, i) => <path key={`${id}-${curve.id}`} d={curve.d} pathLength={1} data-lit={over === curve.id} style={{ '--i': i } as CSSProperties} />)}</svg>
      <div key={`l-${id}`} className="atlas-slot">{column('left', left)}</div>
      <div className="atlas-middle">
        <div ref={card} className="atlas-card" data-kind={item.kind} tabIndex={-1} role="group" aria-label={`${item.name}, ${nameOf(item.kind)}`}>
          <small>{nameOf(item.kind)}{item.layer && <span>{item.layer}</span>}</small><strong>{item.name}</strong><p>{item.text}</p>
          {rules.length > 0 && <ul key={`c-${id}`} className="atlas-rules" aria-label="Constraints that apply">{rules.map((link, i) => chip(link, i))}</ul>}
        </div>
      </div>
      <div key={`r-${id}`} className="atlas-slot">{column('right', right)}</div>
    </div>
    <div className="atlas-foot">
      <p key={whisper} className="atlas-why">{whisper}</p>
      {trail.length > 1 && <ol className="atlas-trail" aria-label="Your path">{trail.map(step => <li key={step}><button type="button" data-kind={ELEMENTS.get(step)!.kind} aria-current={step === id ? 'step' : undefined} onClick={event => go(step, event.currentTarget)}>{ELEMENTS.get(step)!.name}</button></li>)}</ol>}
    </div>
    {index && <ul className="atlas-index" aria-label={DIMENSIONS.find(entry => entry.kind === item.kind)!.name}>{ATLAS_ROWS.filter(row => row[1] === item.kind).map(([other, kind, name]) => <li key={other}><button type="button" data-kind={kind} data-linked={linked.has(other)} aria-pressed={other === id} onClick={event => go(other, event.currentTarget, true)}>{name}</button></li>)}</ul>}
  </div>;
}
