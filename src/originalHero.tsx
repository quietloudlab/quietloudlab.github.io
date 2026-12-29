import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { DotField, setPaused, useGlow, usePaused } from './signal';
import './originalHero.css';

// Restored from the live quietloudlab homepage, with the current positioning.
const HEADLINE = 'quietloudlab is an applied research and design studio.';
type Media = { file: string; ratio: number; video?: boolean };
const MEDIA: Media[] = [
  { file: 'gif5', ratio: 1, video: true }, { file: 'img2', ratio: 1 }, { file: 'img0', ratio: 1 }, { file: 'gif2', ratio: 1, video: true }, { file: 'img5', ratio: 4 / 3 },
  { file: 'gif3', ratio: 9 / 16, video: true }, { file: 'img4', ratio: 1 }, { file: 'gif1', ratio: 1, video: true }, { file: 'img9', ratio: 1 }, { file: 'img3', ratio: 1 },
  { file: 'gif6', ratio: 1, video: true }, { file: 'img6', ratio: 1 }, { file: 'img8', ratio: 1 }, { file: 'img7', ratio: 2048 / 1754 }, { file: 'img1', ratio: 1 },
];
const still = (file: string) => `/images/trail/${file}.webp`;
const clip = (file: string) => `/images/trail/${file}.webm`;
type TrailItem = { id: number; x: number; y: number; width: number; rotation: number; media: Media };

// One picture per corner, clear of the words. Every few seconds the oldest gives way to the next, in that corner's other spot.
const CORNERS = 4;
const STILL: [number, number, number, number][] = [[.2, .19, 170, 2], [.86, .24, 260, 0], [.72, .81, 300, 3], [.24, .79, 190, 9], [.33, .17, 220, 5], [.73, .2, 190, 4], [.87, .77, 230, 8], [.13, .82, 220, 6]];

function useDecoded(enabled: boolean) {
  const ready = useRef(new Set<string>());
  useEffect(() => {
    if (!enabled) return;
    let live = true;
    void (async () => { for (const media of MEDIA) { if (!live) return; const image = new Image(); image.src = still(media.file); try { await image.decode(); ready.current.add(media.file); } catch { /* Never spawn it. */ } } })();
    return () => { live = false; };
  }, [enabled]);
  return ready;
}

let introduced = false;

export function OriginalHero(_props: { navigate: (to: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = !!useReducedMotion();
  const paused = usePaused();
  const visible = useInView(ref);
  const [trail, setTrail] = useState<TrailItem[]>([]);
  const ready = useDecoded(true);
  const nextId = useRef(0), nextMedia = useRef(0);
  const lastPoint = useRef<{ x: number; y: number; at: number } | null>(null);
  const [placed, setPlaced] = useState<{ slot: number; media: Media; delay: number }[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const glow = useGlow<HTMLSpanElement>({ host: 'header', reach: 1 });
  const [first] = useState(() => !introduced && !reduced);
  useEffect(() => { introduced = true; }, []);

  // Nothing appears twice: skip what is on screen and the last two that left.
  const onScreen = useRef<string[]>([]), gone = useRef<string[]>([]);
  useEffect(() => {
    // Before the residents arrive, their pictures are already spoken for.
    const now = [...(placed.length ? placed : [0, 1, 2, 3].map(slot => ({ media: MEDIA[STILL[slot][3]] }))), ...trail].map(item => item.media.file);
    const left = onScreen.current.filter(file => !now.includes(file));
    if (left.length) gone.current = [...gone.current, ...left].slice(-2);
    onScreen.current = now;
  }, [placed, trail]);
  const pick = useCallback(() => {
    for (let i = 0; i < MEDIA.length; i++) {
      const candidate = MEDIA[nextMedia.current++ % MEDIA.length];
      if (ready.current.has(candidate.file) && !onScreen.current.includes(candidate.file) && !gone.current.includes(candidate.file)) { onScreen.current = [...onScreen.current, candidate.file]; return candidate; }
    }
    return null;
  }, [ready]);

  const spawn = useCallback((x: number, y: number, width: number, hold: number) => {
    const media = pick();
    if (!media) return;
    const id = nextId.current++;
    const item = { id, x, y, width: media.ratio < .8 ? width * .72 : width, rotation: ((id * 37) % 9) - 4, media };
    setTrail(current => [...current.slice(-7), item]);
    timers.current.push(setTimeout(() => setTrail(current => current.filter(other => other.id !== id)), hold));
  }, [pick]);

  // The hero opens with evidence of making, before anyone touches it.
  useEffect(() => {
    if (reduced || paused || !visible) return;
    const take = (slot: number, delay = 0) => ({ slot, delay, media: MEDIA[STILL[slot % STILL.length][3]] });
    const begin = placed.length ? undefined : setTimeout(() => { setPlaced([0, 1, 2, 3].map((slot, i) => take(slot, i * .08))); }, first ? 650 : 0);
    const repeat = setInterval(() => { if (document.hidden) return; const media = pick(); if (media) setPlaced(current => {
      if (!current.length) return current;
      const slot = (current[0].slot + CORNERS) % STILL.length;
      return [...current.slice(1), { slot, delay: 0, media }];
    }); }, 2800);
    return () => { clearTimeout(begin); clearInterval(repeat); };
  }, [reduced, paused, visible, first]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const onMove = (event: PointerEvent<HTMLElement>) => {
    if (reduced) return;
    const now = performance.now(), previous = lastPoint.current;
    if (event.pointerType !== 'mouse' && !event.buttons) return;
    const distance = previous ? Math.hypot(event.clientX - previous.x, event.clientY - previous.y) : 0;
    if (previous && distance < 130) return;
    lastPoint.current = { x: event.clientX, y: event.clientY, at: now };
    if (!previous) return;
    // Slow is small and quiet; fast is large and loud.
    const speed = distance / Math.max(16, now - previous.at);
    const bounds = event.currentTarget.getBoundingClientRect();
    spawn(event.clientX - bounds.left, event.clientY - bounds.top, speed < .7 ? 120 : speed < 1.7 ? 160 : 210, 1500);
  };

  return <header ref={ref} className="original-hero" aria-label="Introduction" onPointerMove={onMove} onPointerLeave={() => { lastPoint.current = null; }}>
    <DotField />
      <div className="original-hero-media" aria-hidden="true">
        {reduced ? STILL.slice(0, CORNERS).map(([x, y, width, index]) => <div key={index} className="original-hero-trail-item" style={{ left: `${x * 100}%`, top: `calc(50% + ${((y - .5) * 100).toFixed(1)}% * var(--spread, 1))`, width: `calc(clamp(120px, ${width / 14.4}vw, ${width * 1.2}px) * var(--shot, 1))`, translate: '-50% -50%', aspectRatio: MEDIA[index].ratio }}><img src={still(MEDIA[index].file)} alt="" /></div>)
          : <><AnimatePresence>{placed.map(({ slot, media, delay }) => { const [x, y, size] = STILL[slot % STILL.length], width = media.ratio < .8 ? size * .62 : size; return <motion.div key={slot} className="original-hero-trail-item" style={{ left: `${x * 100}%`, top: `calc(50% + ${((y - .5) * 100).toFixed(1)}% * var(--spread, 1))`, width: `calc(clamp(${media.ratio < .8 ? 78 : 120}px, ${width / 14.4}vw, ${width * 1.2}px) * var(--shot, 1))`, aspectRatio: media.ratio, x: '-50%', y: '-50%' }}
            initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1, transition: { duration: .6, delay, ease: [.2, .7, .2, 1] } }} exit={{ opacity: 0, filter: 'blur(10px)', transition: { duration: .6 } }}>
            <img src={still(media.file)} alt="" />{media.video && <video src={clip(media.file)} poster={still(media.file)} muted playsInline autoPlay loop />}
          </motion.div>; })}</AnimatePresence>
          <AnimatePresence>{trail.map(item => <motion.div key={item.id} className="original-hero-trail-item" style={{ left: item.x - item.width / 2, top: item.y - item.width / item.media.ratio / 2, width: item.width, aspectRatio: item.media.ratio, rotate: item.rotation }}
            initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1, transition: { duration: .26, ease: [.2, .7, .2, 1] } }} exit={{ opacity: 0, filter: 'blur(10px)', transition: { duration: .5 } }}>
            <img src={still(item.media.file)} alt="" />{item.media.video && <video src={clip(item.media.file)} poster={still(item.media.file)} muted playsInline autoPlay loop />}
          </motion.div>)}</AnimatePresence></>}
      </div>
    <div className="original-hero-inner">
      <h1 className="hero-stroke-title" tabIndex={-1}>
        <span ref={glow} className="hero-stroke" data-first={first} aria-hidden="true" />
        <span className="hero-stroke-text">{HEADLINE}</span>
      </h1>
    </div>
    {!reduced && <button type="button" className="hero-pause" aria-label={paused ? 'Play motion' : 'Pause motion'} onClick={() => setPaused(!paused)}>{paused ? <Play size={13} fill="currentColor" strokeWidth={0} /> : <Pause size={13} fill="currentColor" strokeWidth={0} />}</button>}
  </header>;
}
