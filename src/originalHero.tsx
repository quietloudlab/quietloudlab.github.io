import { Fragment, useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { WorkLink } from './work';
import './originalHero.css';

// Restored from the live quietloudlab homepage, with the current positioning.
const HEADLINE = 'quietloudlab is an applied research and design studio.';
const MEDIA = ['img0.png', 'img1.png', 'gif1.webm', 'img2.jpg', 'img3.jpg', 'gif2.webm', 'img4.png', 'img8.png', 'gif5.webm', 'img5.jpg', 'gif3.webm', 'img6.png', 'img9.png', 'img7.png', 'gif6.webm'];
const VIDEOS = MEDIA.filter(file => file.endsWith('.webm'));
const mediaPath = (file: string) => `/images/trail/${file}`;
type TrailItem = { id: number; x: number; y: number; rotation: number; file: string };

export function OriginalHero({ navigate }: { navigate: (to: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastPosition = useRef<{ x: number; y: number } | null>(null);
  const nextId = useRef(0);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedMotion = useReducedMotion();
  const visible = useInView(ref);
  const [mobile, setMobile] = useState(() => window.innerWidth < 768);
  const [trail, setTrail] = useState<TrailItem[]>([]);
  const [videoIndex, setVideoIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  useEffect(() => () => { if (idleTimer.current) clearTimeout(idleTimer.current); }, []);

  const clearTrail = () => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    setTrail([]);
    lastPosition.current = null;
  };

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const update = () => setMobile(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!visible || mobile || reducedMotion) {
      setTrail([]);
      lastPosition.current = null;
    }
  }, [visible, mobile, reducedMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (visible && !paused && !reducedMotion) void video.play().catch(() => {});
    else video.pause();
  }, [visible, paused, reducedMotion, mobile, videoIndex]);

  const onMove = (event: MouseEvent<HTMLElement>) => {
    if (mobile || reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(clearTrail, 1600);
    const previous = lastPosition.current;
    if (previous && Math.hypot(event.clientX - previous.x, event.clientY - previous.y) < 150) return;
    lastPosition.current = { x: event.clientX, y: event.clientY };
    const bounds = event.currentTarget.getBoundingClientRect();
    const id = nextId.current++;
    const item = { id, x: event.clientX - bounds.left - 88, y: event.clientY - bounds.top - 88, rotation: Math.random() * 10 - 5, file: MEDIA[id % MEDIA.length] };
    setTrail(current => [...current.slice(-8), item]);
  };

  return <header ref={ref} className="original-hero" aria-label="Introduction" onMouseMove={onMove} onMouseLeave={clearTrail}>
    <div className="original-hero-media" aria-hidden="true">
      {mobile ? reducedMotion
        ? <img className="original-hero-mobile-media" src={mediaPath('img0.png')} alt="" />
        : <video ref={videoRef} key={videoIndex} className="original-hero-mobile-media" src={mediaPath(VIDEOS[videoIndex])} poster={mediaPath('img0.png')} muted playsInline preload="metadata" onEnded={() => setVideoIndex(current => (current + 1) % VIDEOS.length)} />
        : <AnimatePresence>{trail.map(item => <motion.div key={item.id} className="original-hero-trail-item" style={{ left: item.x, top: item.y, rotate: item.rotation }} initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .25 }}>
          {item.file.endsWith('.webm') ? <video src={mediaPath(item.file)} muted playsInline autoPlay loop /> : <img src={mediaPath(item.file)} alt="" decoding="async" />}
        </motion.div>)}</AnimatePresence>}
    </div>
    <div className="original-hero-inner">
      <motion.div className="original-hero-headline" style={{ y: reducedMotion ? 0 : headlineY }}>
        <h1 className="hero-stroke-title" tabIndex={-1} aria-label={HEADLINE}>
          <motion.span className="hero-stroke" aria-hidden="true" initial={{ opacity: reducedMotion ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : .8, ease: [.16, 1, .3, 1] }} />
          <span className="hero-stroke-text" aria-hidden="true">{HEADLINE.split(' ').map((word, index) => <Fragment key={word}><span className="original-hero-word-mask"><motion.span initial={{ y: reducedMotion ? 0 : '14%', opacity: reducedMotion ? 1 : .4 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reducedMotion ? 0 : .5, ease: [.16, 1, .3, 1], delay: reducedMotion ? 0 : index * .035 }}>{word}</motion.span></span>{' '}</Fragment>)}</span>
        </h1>
      </motion.div>
    </div>
    <div className="original-hero-bottom" onMouseMove={event => event.stopPropagation()}>
      <WorkLink href="/contact" navigate={navigate} className="original-hero-cta">Start a conversation</WorkLink>
      {mobile && !reducedMotion ? <button className="original-hero-motion" onClick={() => setPaused(current => !current)}>{paused ? 'Play motion' : 'Pause motion'}</button> : null}
    </div>
  </header>;
}
