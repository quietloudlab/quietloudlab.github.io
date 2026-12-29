import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RESEARCH_TRACKS, WORK_ARCHIVE, WORK_FILTERS, WORK_PROJECTS, type WorkNeed, type WorkProject } from './workData';
import { CaseIndex, CaseStory } from './caseStory';
import { ConnectionDiagram, UpstreamDiagram, WorkflowDiagram } from './glyphs';
import { hasNavigated, pushRoute, routeHref, routeLocation } from './navigation';
import { Lines, useFollower } from './signal';
import './work.css';

type WorkProps = { path: string; onNavigate: (to: string) => void; onEnquire: (intent: string) => void; closing: (intent: string) => React.ReactNode };
type LinkProps = { href: string; navigate: WorkProps['onNavigate']; children: React.ReactNode; className?: string; label?: string };

export function WorkLink({ href, navigate, children, className, label }: LinkProps) {
  const internal = href.startsWith('/');
  return <a href={routeHref(href)} className={className} aria-label={label} onClick={internal ? event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault(); navigate(href);
  } : undefined}>{children}</a>;
}

function validNeed(value: string | null): WorkNeed {
  return WORK_FILTERS.find(filter => filter.id === value)?.id ?? 'all';
}

const countFor = (need: WorkNeed) => WORK_PROJECTS.filter(project => need === 'all' || project.needs.includes(need)).length;

function readNeed() { return validNeed(routeLocation().searchParams.get('view')); }

const DIAGRAMS = {
  postnl: { Drawing: WorkflowDiagram, steps: ['Map the workflow', 'Find the friction', 'Consider an AI role', 'Choose a next step'], label: 'Workshop approach: map the work, find the friction, consider an AI role, choose a next step.' },
  pathology: { Drawing: UpstreamDiagram, steps: ['Order data', 'Lab preparation', 'Report coding', 'Submission review'], label: 'Four opportunities: complete order data, flag preparation needs, support report coding, review before submission.' },
  bridge: { Drawing: ConnectionDiagram, steps: ['Describe a need', 'See who fits, unranked', 'Ask to connect', 'Meet when they accept'], label: 'How a connection forms: describe a need, see who fits in no particular order, ask to connect, and meet when the business accepts.' },
};

/* Cards and references use one art-directed crop; the case study opens on the full artwork. */
function WorkVisual({ project, large = false }: { project: WorkProject; large?: boolean }) {
  if (project.visual !== 'image') {
    const { Drawing, steps, label } = DIAGRAMS[project.visual];
    return <div data-cover={project.slug} className={`work-visual work-visual-diagram is-${project.visual}`} role="img" aria-label={label}>
      <Drawing />
      <div className="work-diagram-steps" aria-hidden="true">{steps.map(step => <span key={step}>{step}</span>)}</div>
    </div>;
  }
  const cover = large ? undefined : project.cover;
  return <div data-cover={project.slug} className={`work-visual work-visual-image work-visual-${project.slug}${cover ? ' has-cover' : project.imageFit === 'contain' ? ' is-contain' : ''}${project.imageTone === 'dark' ? ' is-dark' : ''}`}><img src={cover?.src ?? project.image} alt={cover?.alt ?? project.alt} loading={large ? 'eager' : 'lazy'} decoding="async" width={cover?.width ?? project.imageWidth ?? 1600} height={cover?.height ?? project.imageHeight ?? 1000} style={cover?.position ? { objectPosition: cover.position } : undefined} /></div>;
}

const CARD_DESCRIPTIONS: Record<string, string> = {
  lore: 'Exploring new ways for people to remember together through a shared-memory product prototype.',
  'otherside-journal': 'An independent product exploring computational assistance without delegated interpretation.',
  'ai-interaction-atlas': 'An open framework and working canvas for understanding and designing human–AI interactions.',
  'collaboration-canvas': 'Exploring how AI can contribute to collective creativity while keeping authorship visible.',
  'the-bridge': 'A live platform where AI helps buyers find certified small businesses, and people make every decision.',
  postnl: 'Investigating what AI could enable a service-design team to do within its everyday practice.',
  'sugar-creek': 'Connecting production data to human decisions in an IBM/Bosch project that reduced brewery losses.',
  pathology: 'Investigating upstream information problems across a fragmented professional workflow.',
  'designing-with-futures': 'Using fictional evidence to help groups imagine futures and connect them to present-day decisions.',
};

/* A repeating 12-column rhythm: full, 5+7, 7+5, full, 7+5. A card left on its own takes the row. */
const RHYTHM = [12, 5, 7, 7, 5, 12, 7, 5];
export const cardSpan = (index: number, count: number) => index === count - 1 && [1, 3, 6].includes(index % 8) ? 12 : RHYTHM[index % 8];

export function ProjectCard({ project, navigate, filter = 'all', span = 6, order = 0 }: { project: WorkProject; navigate: WorkProps['onNavigate']; filter?: WorkNeed; span?: number; order?: number }) {
  const href = `/work/${project.slug}${filter === 'all' ? '' : `?from=${filter}`}`;
  return <article className={`work-card is-${span}`} style={{ '--i': order } as React.CSSProperties}>
    <WorkLink href={href} navigate={navigate} className="work-card-link">
      <WorkVisual project={project} />
      <div className="work-card-copy"><h3 className="work-project-name">{project.name}</h3><p className="work-card-result">{CARD_DESCRIPTIONS[project.slug] ?? project.result}</p><span className="work-card-action">View project</span></div>
    </WorkLink>
  </article>;
}

/* The list is a true index: large names, quiet facts, and one preview that follows the pointer. */
function WorkRows({ projects, navigate, filter }: { projects: WorkProject[]; navigate: WorkProps['onNavigate']; filter: WorkNeed }) {
  const [shown, setShown] = useState<string | null>(null);
  // Parked in the free space before the description column; it only travels vertically.
  const follow = useFollower<HTMLDivElement>(rows => rows.right - 560 - 48 - 300 - 12);
  return <div className="work-rows" onPointerLeave={() => setShown(null)}>
    {projects.map(project => <div key={project.slug} onPointerEnter={() => setShown(project.slug)}><WorkLink href={`/work/${project.slug}${filter === 'all' ? '' : `?from=${filter}`}`} navigate={navigate} className="work-row"><h3>{project.name}</h3><span>{project.type}</span><span>{project.period}</span></WorkLink></div>)}
    <div ref={follow} className="row-preview" data-on={!!shown} aria-hidden="true">{projects.map(project => <div key={project.slug} data-on={shown === project.slug}><WorkVisual project={project} /></div>)}</div>
  </div>;
}

export function WorkReference({ project, navigate, compact = false, kicker }: { project: WorkProject; navigate: WorkProps['onNavigate']; compact?: boolean; kicker?: string }) {
  return <WorkLink href={`/work/${project.slug}`} navigate={navigate} className={`work-reference${compact ? ' is-compact' : ''}`}>
    <WorkVisual project={project} />
    <div className="work-reference-copy">{kicker && <span className="work-reference-kicker">{kicker}</span>}<h3>{project.name}</h3>{!compact && <p>{project.title}</p>}</div>
  </WorkLink>;
}

function Inquiry({ title, text, label, onClick, children }: { title: string; text: string; label: string; onClick: () => void; children?: React.ReactNode }) {
  return <section className="work-inquiry"><div><h2>{title}</h2><p>{text}</p></div><button type="button" className="work-button" onClick={onClick}>{label}</button>{children}</section>;
}

export function WorkBrowser({ onNavigate, embedded = false, onFilterChange }: { onNavigate: WorkProps['onNavigate']; embedded?: boolean; onFilterChange?: (need: WorkNeed) => void }) {
  const [filter, setFilter] = useState<WorkNeed>(embedded ? 'all' : readNeed);
  const [layout, setLayout] = useState<'list' | 'grid'>(() => routeLocation().searchParams.get('layout') === 'list' ? 'list' : 'grid');
  useEffect(() => {
    if (embedded) return;
    const update = () => { const next = readNeed(); setFilter(next); onFilterChange?.(next); setLayout(routeLocation().searchParams.get('layout') === 'list' ? 'list' : 'grid'); };
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, [embedded, onFilterChange]);
  const opened = useRef<WorkNeed | null>(filter);
  useEffect(() => { if (opened.current !== filter) opened.current = null; }, [filter]);
  const order = ['lore', 'otherside-journal', 'ai-interaction-atlas', 'the-bridge', 'postnl', 'sugar-creek', 'designing-with-futures', 'collaboration-canvas', 'pathology'];
  const filtered = WORK_PROJECTS.filter(project => filter === 'all' || project.needs.includes(filter)).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  const update = (need: WorkNeed, view: 'list' | 'grid') => {
    setFilter(need); setLayout(view); onFilterChange?.(need);
    if (!embedded) {
      const params = new URLSearchParams();
      if (need !== 'all') params.set('view', need);
      if (view !== 'grid') params.set('layout', view);
      pushRoute(`/work${params.size ? '?' + params : ''}`);
    }
  };
  const resultId = embedded ? 'home-work-results' : 'work-results';
  return <section aria-label="Explore work by need" className="work-browser">
    <div className="index-browser-controls"><div className="work-filters" role="group" aria-label="Filter work by what you need">{WORK_FILTERS.map(item => <button type="button" key={item.id} aria-pressed={item.id === filter} aria-controls={resultId} onClick={event => { update(item.id, layout); event.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); }}>{item.label}<sup aria-hidden="true">{countFor(item.id)}</sup></button>)}</div><div className="index-view-switch" role="group" aria-label="Work layout">{(['list', 'grid'] as const).map(view => <button type="button" key={view} aria-pressed={layout === view} aria-controls={resultId} onClick={() => update(filter, view)}>{view === 'list' ? 'List' : 'Grid'}</button>)}</div></div>
    <p className="sr-only" role="status">{filtered.length} projects</p>
    <div id={resultId}>{layout === 'list' ? <WorkRows projects={filtered} navigate={onNavigate} filter={filter} /> : <AnimatePresence mode="wait" initial={false}><motion.div key={filter} className={`work-grid${opened.current === filter ? '' : ' is-new'}`} exit={{ opacity: 0, transition: { duration: .15 } }}>{filtered.map((project, i) => <ProjectCard key={project.slug} project={project} navigate={onNavigate} filter={filter} span={cardSpan(i, filtered.length)} order={i} />)}</motion.div></AnimatePresence>}</div>
  </section>;
}

function WorkIndex({ onNavigate, closing }: Omit<WorkProps, 'path' | 'onEnquire'>) {
  const [filter, setFilter] = useState<WorkNeed>(readNeed);
  const current = WORK_FILTERS.find(item => item.id === filter)!;
  return <div className="work-page work-index">
    <header className="work-heading"><h1 tabIndex={-1}><Lines text="Work" /></h1></header>
    <WorkBrowser onNavigate={onNavigate} onFilterChange={setFilter} />
    <section className="work-history" aria-labelledby="work-history-heading"><div><h2 id="work-history-heading">Sharing what we learn<br />through the work.</h2><WorkLink navigate={onNavigate} href="/speaking" className="work-text-link">Explore talks & workshops</WorkLink></div><div className="work-history-list">{WORK_ARCHIVE.map(item => <WorkLink key={item.name} href={item.href} navigate={onNavigate} className="work-history-row"><span><strong>{item.name}</strong><span>{item.detail}</span></span><span>{item.year}</span></WorkLink>)}</div></section>
    {closing(filter === 'all' ? 'I’d like to discuss a project.' : `I’d like help to ${current.label.toLowerCase()}.`)}
  </div>;
}


const CASE_ENGAGEMENTS: Record<string, { href: string; label: string }> = {
  lore: { href: '/practice#prototypes', label: 'Experimental product R&D' },
  'otherside-journal': { href: '/practice#prototypes', label: 'Experimental product R&D' },
  'collaboration-canvas': { href: '/practice#prototypes', label: 'Experimental product R&D' },
  'ai-interaction-atlas': { href: '/practice#product-interaction', label: 'Product design & development' },
  'the-bridge': { href: '/practice#product-interaction', label: 'Product design & development' },
  postnl: { href: '/practice#workshops', label: 'Workshops & team learning' },
  'sugar-creek': { href: '/practice#starting-points', label: 'Workflow discovery' },
  pathology: { href: '/practice#starting-points', label: 'Workflow discovery' },
  'designing-with-futures': { href: '/speaking', label: 'Talks & workshops' },
};

function CasePage({ project, onNavigate, onEnquire }: Omit<WorkProps, 'path' | 'closing'> & { project: WorkProject }) {
  const from = validNeed(routeLocation().searchParams.get('from'));
  const back = from === 'all' ? '/work' : `/work?view=${from}`;
  const related = project.related.map(slug => WORK_PROJECTS.find(item => item.slug === slug)!);
  const engagement = CASE_ENGAGEMENTS[project.slug];
  const tracks = RESEARCH_TRACKS.filter(track => track.projects.includes(project.slug));
  const liveLinks = ['ai-interaction-atlas', 'the-bridge'].includes(project.slug) ? project.sources.slice(0, 2) : [];
  const furtherSources = project.sources.filter(source => !liveLinks.includes(source));
  return <article className={`work-page work-detail work-detail-${project.slug}`}>
    <header className="work-case-heading"><WorkLink href={back} navigate={onNavigate} className="work-text-link">Browse {from === 'all' ? 'all work' : WORK_FILTERS.find(item => item.id === from)!.label.toLowerCase()}</WorkLink><h1 tabIndex={-1}>{project.title}</h1><p className="work-case-summary">{project.summary}</p></header>
    <figure className="work-case-figure case-spread">{project.video ? <video controls playsInline preload="none" poster={project.image} aria-label="Collaboration Canvas demonstration: selecting and clustering AI-generated ideas"><source src={project.video} type="video/mp4" /><p>Your browser does not support video. <a href={project.video}>Download the demonstration</a>.</p></video> : <WorkVisual project={project} large />}<figcaption>{project.caption}</figcaption></figure>
    <div className="case-study-layout case-spread"><aside className="case-project-details" aria-label="Project details"><dl className="work-case-meta"><div><dt>Context</dt><dd>{project.credit}</dd></div><div><dt>Role</dt><dd>{project.role}</dd></div><div><dt>When</dt><dd>{project.period}</dd></div></dl><section className="case-deliverables" aria-label="Project deliverables"><h2>Project deliverables</h2><ul>{project.outputs.map(output => <li key={output}>{output}</li>)}</ul></section></aside><div className="case-study-content">
    {liveLinks.length > 0 && <div className="work-live-links">{liveLinks.map(source => <WorkLink key={source.url} href={source.url} navigate={onNavigate} className="work-text-link">{source.label}</WorkLink>)}</div>}
    <CaseStory project={project} />
    <CaseIndex />
    {project.quote && <blockquote className="work-quote"><p>“{project.quote.text}”</p><footer><a href={project.quote.url}>{project.quote.by}</a></footer></blockquote>}
    {furtherSources.length > 0 && <section className="work-source-links" aria-label="Explore the project further"><h2>Sources & further reading</h2>{furtherSources.map(source => <WorkLink key={source.url} href={source.url} navigate={onNavigate} className="work-text-link">{source.label}</WorkLink>)}</section>}
    {tracks.length > 0 && <section className="work-source-links work-research-links" aria-label="Related research"><h2>Related research</h2>{tracks.map(track => <WorkLink key={track.id} href={`/research#${track.id}`} navigate={onNavigate} className="work-text-link">{track.name}</WorkLink>)}</section>}
    </div></div>
    <Inquiry title="Working through something similar?" text={project.cta + '.'} label="Discuss your project" onClick={() => onEnquire(`${project.cta} · Inspired by ${project.name}`)}>{engagement && <WorkLink href={engagement.href} navigate={onNavigate} className="work-text-link work-engagement-link">{engagement.label}</WorkLink>}</Inquiry>
    <section className="work-related" aria-labelledby="related-work-heading"><div className="work-related-heading"><h2 id="related-work-heading">Related work</h2><WorkLink href="/work" navigate={onNavigate} className="work-text-link">All work</WorkLink></div><div className="case-related-pair">{related.slice(0, 2).map(item => <WorkReference key={item.slug} project={item} navigate={onNavigate} />)}</div></section>
  </article>;
}

export function WorkPage({ path, onNavigate, onEnquire, closing }: WorkProps) {
  const normalized = path.replace(/\/$/, '');
  const slug = normalized.slice('/work/'.length);
  const project = WORK_PROJECTS.find(item => item.slug === slug);
  const isIndex = normalized === '/work';
  useEffect(() => {
    if (!hasNavigated()) return;
    const frame = requestAnimationFrame(() => document.querySelector<HTMLElement>('.work-page h1')?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [normalized, isIndex, project]);
  if (isIndex) return <WorkIndex onNavigate={onNavigate} closing={closing} />;
  if (project) return <CasePage key={project.slug} project={project} onNavigate={onNavigate} onEnquire={onEnquire} />;
  return <div className="work-page work-not-found"><p className="work-eyebrow">Work</p><h1 tabIndex={-1}>That project isn’t here.</h1><WorkLink href="/work" navigate={onNavigate} className="work-text-link">Explore all work</WorkLink></div>;
}
