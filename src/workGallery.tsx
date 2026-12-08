import { Fragment, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Maximize2, X } from 'lucide-react';
import type { WorkGalleryGroup } from './workData';

function GallerySection({ group, index, overview, editorial, children }: { group: WorkGalleryGroup; index: number; overview: boolean; editorial: boolean; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const horizontal = group.presentation === 'scroll' && !overview;
  const [edges, setEdges] = useState({ start: true, end: false });
  const updateEdges = () => {
    const element = track.current;
    if (element) {
      const start = element.scrollLeft <= 2;
      const end = element.scrollLeft + element.clientWidth >= element.scrollWidth - 2;
      setEdges(previous => previous.start === start && previous.end === end ? previous : { start, end });
    }
  };
  useEffect(() => {
    updateEdges();
    if (!horizontal || !track.current) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track.current);
    for (const child of track.current.children) observer.observe(child);
    return () => observer.disconnect();
  }, [horizontal]);
  const move = (direction: -1 | 1) => {
    const element = track.current;
    if (!element) return;
    const offsets = [...element.children].map(child => (child as HTMLElement).offsetLeft);
    const target = direction > 0
      ? offsets.find(offset => offset > element.scrollLeft + 2) ?? element.scrollWidth
      : offsets.reverse().find(offset => offset < element.scrollLeft - 2) ?? 0;
    element.scrollTo({ left: target, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return <section className="work-gallery" aria-labelledby={`gallery-${index}`}>
    <div className={editorial ? "sr-only" : "gallery-heading"}><h2 id={`gallery-${index}`} tabIndex={-1}>{group.heading}</h2><p>{horizontal ? 'Scroll to explore · Select to enlarge' : 'Select an image to explore'}</p></div>
    <div ref={track} id={trackId} className={horizontal ? 'gallery-filmstrip' : `work-gallery-grid${group.columns === 3 ? ' is-3' : ''}`} role={horizontal ? 'region' : undefined} aria-label={horizontal ? `${group.heading} images` : undefined} tabIndex={horizontal ? 0 : undefined} onScroll={horizontal ? updateEdges : undefined} onKeyDown={horizontal ? event => {
      if (event.target !== event.currentTarget) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1); }
      if (event.key === 'Home' || event.key === 'End') { event.preventDefault(); event.currentTarget.scrollTo({ left: event.key === 'Home' ? 0 : event.currentTarget.scrollWidth }); }
    } : undefined}>{children}</div>
    {horizontal && <div className="gallery-scroll-controls"><span>{group.figures.length} images</span><div role="group" aria-label={`${group.heading} navigation`}><button type="button" aria-controls={trackId} disabled={edges.start} onClick={() => move(-1)}>Previous</button><button type="button" aria-controls={trackId} disabled={edges.end} onClick={() => move(1)}>Next</button></div></div>}
  </section>;
}


export function WorkGallery({ groups, editorial = false, beforeGroup }: { groups?: WorkGalleryGroup[]; editorial?: boolean; beforeGroup?: (group: WorkGalleryGroup, index: number) => ReactNode }) {
  const [overview, setOverview] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [open, setOpen] = useState(false);
  const carousel = useRef<HTMLDivElement>(null);
  const activeIndex = useRef(0);
  const gestureStart = useRef({ x: 0, y: 0 });
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0.5, y: 0.5 });
  const panToPointer = () => {
    const el = stage.current;
    if (el) el.scrollTo({ left: Math.max(0, el.scrollWidth - el.clientWidth) * pointer.current.x, top: Math.max(0, el.scrollHeight - el.clientHeight) * pointer.current.y, behavior: 'instant' });
  };
  const items = (groups ?? []).flatMap(group => group.figures.map(figure => ({ ...figure, group: group.heading })));
  const current = selected === null ? null : items[selected];

  useEffect(() => {
    if (!open || selected === null) return;
    // Warm only the adjacent images while the viewer is in use.
    for (const index of [selected - 1, selected + 1]) {
      if (items[index]) { const adjacent = new Image(); adjacent.src = items[index].src; }
    }
  }, [open, current?.src]);

  useEffect(() => {
    const element = dialog.current;
    if (!open || !element) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    element.showModal();
    const track = carousel.current;
    const align = () => { if (track) track.scrollTo({ left: activeIndex.current * track.clientWidth, behavior: 'instant' }); };
    align();
    const observer = new ResizeObserver(align);
    if (track) observer.observe(track);
    return () => {
      observer.disconnect();
      element.close();
      document.body.style.overflow = previousOverflow;
      trigger.current?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (zoomed) panToPointer();
    else stage.current?.scrollTo(0, 0);
    // Keep keyboard navigation on the image that is actually in view.
    if (document.activeElement?.classList.contains('gallery-viewer-stage')) {
      stage.current?.focus({ preventScroll: true });
    }
    const thumbnail = rail.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (thumbnail && rail.current) rail.current.scrollTo({ left: thumbnail.offsetLeft - rail.current.clientWidth / 2 + thumbnail.clientWidth / 2 });
  }, [selected, zoomed]);

  if (!groups?.length) return null;
  const choose = (index: number) => {
    activeIndex.current = index;
    pointer.current = { x: .5, y: .5 };
    setSelected(index); setZoomed(false); setOpen(true);
    const track = carousel.current;
    if (open && track) track.scrollTo({ left: index * track.clientWidth, behavior: 'instant' });
  };
  const previous = () => { if (selected !== null && selected > 0) choose(selected - 1); };
  const next = () => { if (selected !== null && selected < items.length - 1) choose(selected + 1); };
  const close = () => { setOpen(false); };

  return <div className={`project-gallery${overview ? ' is-overview' : ''}${editorial ? ' is-editorial' : ''}`}>
    {!editorial && items.length > 5 && <div className="gallery-directory">
      <div className="gallery-directory-top"><p>Project gallery <span>{items.length} images</span></p><div className="gallery-view-switch" role="group" aria-label="Gallery layout"><button type="button" aria-pressed={!overview} onClick={() => setOverview(false)}>Gallery</button><button type="button" aria-pressed={overview} onClick={() => setOverview(true)}>Overview</button></div></div>
      <nav aria-label="Gallery chapters">{groups.map((group, i) => <a key={group.heading} href={`#gallery-${i}`} onClick={event => { event.preventDefault(); const target = document.getElementById(`gallery-${i}`); target?.scrollIntoView({ behavior: 'auto' }); target?.focus({ preventScroll: true }); }}>{group.heading}<span>{group.figures.length}</span></a>)}</nav>
    </div>}
    {groups.map((group, groupIndex) => <Fragment key={group.heading}>{beforeGroup?.(group, groupIndex)}<GallerySection group={group} index={groupIndex} overview={overview} editorial={editorial}>
        {group.figures.map(figure => {
          const index = items.findIndex(item => item.src === figure.src);
          const expand = (button: HTMLButtonElement) => { trigger.current = button; choose(index); };
          const picture = <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" decoding="async" />;
          return <figure key={figure.src} className={`is-${figure.layout ?? 'half'}${figure.tone ? ` is-${figure.tone}` : ''}`} style={{ '--image-ratio': figure.width / figure.height } as CSSProperties}>
            {figure.layout === 'strip' && !overview ? <div className="gallery-strip-frame"><div className="work-gallery-scroll" tabIndex={0} role="group" aria-label={figure.caption}>{picture}</div><button type="button" className="gallery-strip-expand" aria-label={`Enlarge: ${figure.caption}`} onClick={event => expand(event.currentTarget)}><Maximize2 size={16} aria-hidden="true" /> View image</button></div> : <button type="button" className="gallery-image" aria-label={`Enlarge: ${figure.caption}`} onClick={event => expand(event.currentTarget)}>{picture}<span className="gallery-expand" aria-hidden="true"><Maximize2 size={16} /> View image</span></button>}
            {!editorial && <figcaption>{figure.caption}</figcaption>}
          </figure>;
        })}
    </GallerySection></Fragment>)}
    <dialog ref={dialog} className="gallery-dialog" aria-label="Project image viewer" onCancel={close} onClose={close} onClick={event => { if (event.target === event.currentTarget) close(); }} onKeyDown={event => {
      if (event.key === 'Tab') {
        const focusable = [...event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), [tabindex="0"]')];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
        return;
      }
      if (zoomed || (event.target instanceof HTMLElement && event.target.closest('.gallery-thumbnails'))) return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); previous(); }
      if (event.key === 'ArrowRight') { event.preventDefault(); next(); }
    }}>
      {current && <div className="gallery-viewer-shell">
        <div className="gallery-viewer-toolbar"><p>{current.group}</p><button type="button" className="gallery-close" onClick={close} aria-label="Close image viewer" autoFocus><X size={20} aria-hidden="true" /><span>Close</span></button></div>
        <div ref={carousel} className={`gallery-carousel${zoomed ? ' is-zoomed' : ''}`} role="region" aria-label="Project images; scroll horizontally to browse" onScroll={event => {
          if (zoomed) return;
          const track = event.currentTarget;
          const index = Math.max(0, Math.min(items.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
          if (index !== activeIndex.current) { activeIndex.current = index; setSelected(index); setZoomed(false); }
        }}>
          {items.map((item, i) => <div className="gallery-carousel-slide" key={item.src} aria-hidden={i !== selected}>
        <div ref={i === selected ? stage : undefined} className={`gallery-viewer-stage${zoomed && i === selected ? ' is-zoomed' : ''}${item.tone === 'dark' ? ' is-dark' : ''}`} tabIndex={i === selected ? 0 : -1} role="button" aria-pressed={zoomed && i === selected} aria-label={zoomed && i === selected ? 'Zoom out; move pointer or use arrow keys to explore image' : 'Zoom in on image'} onPointerDown={event => { gestureStart.current = { x: event.clientX, y: event.clientY }; }} onClick={event => {
            if (Math.hypot(event.clientX - gestureStart.current.x, event.clientY - gestureStart.current.y) > 8) return;
            if (i === selected) setZoomed(value => !value);
          }} onPointerMove={event => {
            if (i !== selected) return;
            if (event.pointerType === 'touch' && !event.buttons) return;
            const rect = event.currentTarget.getBoundingClientRect();
            pointer.current = { x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)), y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)) };
            if (zoomed) panToPointer();
          }} onKeyDown={event => {
            if (i !== selected) return;
            if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.stopPropagation(); setZoomed(value => !value); }
            if (zoomed && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
              event.preventDefault(); event.stopPropagation();
              pointer.current = { x: Math.max(0, Math.min(1, pointer.current.x + (event.key === 'ArrowRight' ? .1 : event.key === 'ArrowLeft' ? -.1 : 0))), y: Math.max(0, Math.min(1, pointer.current.y + (event.key === 'ArrowDown' ? .1 : event.key === 'ArrowUp' ? -.1 : 0))) };
              panToPointer();
            }
          }}>
          <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading={Math.abs(i - (selected ?? 0)) <= 1 ? 'eager' : 'lazy'} decoding="async" draggable={false} onLoad={() => { if (zoomed && i === selected) panToPointer(); }} style={zoomed && i === selected ? { width: Math.min(item.width, item.layout === 'strip' ? 3828 : 2400) } : undefined} />
        </div>
          </div>)}
        </div>
        <div className="gallery-viewer-caption" aria-live="polite"><p>{current.caption}</p><span>{selected! + 1} / {items.length}</span></div>
        {items.length > 1 && <div className="gallery-thumbnails" ref={rail} role="group" aria-label="Choose an image">{items.map((item, i) => <button key={item.src} type="button" aria-label={`View: ${item.caption}`} aria-pressed={selected === i} onClick={() => choose(i)}><img src={item.src} alt="" width={item.width} height={item.height} loading="eager" decoding="async" /></button>)}</div>}
      </div>}
    </dialog>
  </div>;
}
