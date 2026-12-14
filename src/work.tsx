import React, { useEffect, useState } from 'react';
import { RESEARCH_TRACKS, WORK_ARCHIVE, WORK_FILTERS, WORK_PROJECTS, type WorkNeed, type WorkProject } from './workData';
import { CaseStory } from './caseStory';
import { pushRoute, routeHref, routeLocation } from './navigation';
import './work.css';

type WorkProps = { path: string; onNavigate: (to: string) => void; onEnquire: (intent: string) => void };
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

function readNeed() { return validNeed(routeLocation().searchParams.get('view')); }

function WorkVisual({ project, large = false }: { project: WorkProject; large?: boolean }) {
  if (project.visual === 'postnl') return <div className="work-visual work-visual-postnl" role="img" aria-label="Workshop approach: map the work, find the friction, consider an AI role, choose a next step.">
    <div className="postnl-map"><div className="postnl-start">Start with<br /><em>the work.</em></div><div className="postnl-steps"><span><b>01</b> Map the workflow</span><span><b>02</b> Find the friction</span><span><b>03</b> Consider an AI role</span><span><b>04</b> Choose a next step</span></div></div>
    <span className="work-visual-note">Workshop approach</span>
  </div>;
  if (project.visual === 'pathology') return <div className="work-visual work-visual-pathology" role="img" aria-label="Four opportunities: complete order data, flag preparation needs, support report coding, review before submission.">
    <div className="pathology-map"><div className="pathology-line" aria-hidden="true" />{['Order data', 'Lab preparation', 'Report coding', 'Submission review'].map((item, i) => <div key={item} className="pathology-node"><span className="pathology-dot">0{i + 1}</span><span>{item}</span></div>)}</div>
    <span className="work-visual-note">Workflow opportunities</span>
  </div>;
  return <div className={`work-visual work-visual-image work-visual-${project.slug}${project.imageFit === 'contain' ? ' is-contain' : ''}${project.imageTone === 'dark' ? ' is-dark' : ''}`}><img src={project.image} alt={project.alt} loading={large ? 'eager' : 'lazy'} decoding="async" width={project.imageWidth ?? 1600} height={project.imageHeight ?? 1000} /></div>;
}

const CARD_DESCRIPTIONS: Record<string, string> = {
  lore: 'Exploring new ways for people to remember together through a shared-memory product prototype.',
  'otherside-journal': 'An independent product exploring computational assistance without delegated interpretation.',
  'ai-interaction-atlas': 'An open framework and working canvas for understanding and designing human–AI interactions.',
  'collaboration-canvas': 'Exploring how AI can contribute to collective creativity while keeping authorship visible.',
  postnl: 'Investigating what AI could enable a service-design team to do within its everyday practice.',
  'sugar-creek': 'Connecting production data to human decisions in an IBM/Bosch project that reduced brewery losses.',
  pathology: 'Investigating upstream information problems across a fragmented professional workflow.',
  'designing-with-futures': 'Using fictional evidence to help groups imagine futures and connect them to present-day decisions.',
};

export function ProjectCard({ project, navigate, filter = 'all' }: { project: WorkProject; navigate: WorkProps['onNavigate']; filter?: WorkNeed }) {
  const href = `/work/${project.slug}${filter === 'all' ? '' : `?from=${filter}`}`;
  return <article className="work-card">
    <WorkLink href={href} navigate={navigate} className="work-card-link">
      <WorkVisual project={project} />
      <div className="work-card-copy"><h3 className="work-project-name">{project.name}</h3><p className="work-card-result">{CARD_DESCRIPTIONS[project.slug] ?? project.result}</p><span className="work-card-action">View project</span></div>
    </WorkLink>
  </article>;
}

export function WorkReference({ project, navigate, compact = false, kicker }: { project: WorkProject; navigate: WorkProps['onNavigate']; compact?: boolean; kicker?: string }) {
  return <WorkLink href={`/work/${project.slug}`} navigate={navigate} className={`work-reference${compact ? ' is-compact' : ''}`}>
    <WorkVisual project={project} />
    <div className="work-reference-copy">{kicker && <span className="work-reference-kicker">{kicker}</span>}<h3>{project.name}</h3>{!compact && <p>{project.title}</p>}</div>
  </WorkLink>;
}

function Inquiry({ title, text, label, onClick, children }: { title: string; text: string; label: string; onClick: () => void; children?: React.ReactNode }) {
  return <section className="work-inquiry"><div><h2>{title}</h2><p>{text}</p>{children}</div><button type="button" className="work-button" onClick={onClick}>{label}</button></section>;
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
  const order = ['lore', 'otherside-journal', 'ai-interaction-atlas', 'postnl', 'sugar-creek', 'collaboration-canvas', 'designing-with-futures', 'pathology'];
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
    <div className="index-browser-controls"><div className="work-filters" role="group" aria-label="Filter work by what you need">{WORK_FILTERS.map(item => <button type="button" key={item.id} aria-pressed={item.id === filter} aria-controls={resultId} onClick={() => update(item.id, layout)}>{item.label}</button>)}</div><div className="index-view-switch" role="group" aria-label="Work layout">{(['list', 'grid'] as const).map(view => <button type="button" key={view} aria-pressed={layout === view} aria-controls={resultId} onClick={() => update(filter, view)}>{view === 'list' ? 'List' : 'Grid'}</button>)}</div></div>
    
    <div id={resultId} className={`work-grid ${layout === 'list' ? 'work-list' : ''}`}>{filtered.map(project => <ProjectCard key={project.slug} project={project} navigate={onNavigate} filter={filter} />)}</div>
  </section>;
}

function WorkIndex({ onNavigate, onEnquire }: Omit<WorkProps, 'path'>) {
  const [filter, setFilter] = useState<WorkNeed>(readNeed);
  const current = WORK_FILTERS.find(item => item.id === filter)!;
  return <div className="work-page work-index">
    <header className="work-heading"><h1 tabIndex={-1}>Work</h1></header>
    <WorkBrowser onNavigate={onNavigate} onFilterChange={setFilter} />
    <section className="work-history" aria-labelledby="work-history-heading"><div><h2 id="work-history-heading">Sharing what we learn<br />through the work.</h2><WorkLink navigate={onNavigate} href="/speaking" className="work-text-link">Explore talks & workshops</WorkLink></div><div className="work-history-list">{WORK_ARCHIVE.map(item => <WorkLink key={item.name} href={item.href} navigate={onNavigate} className="work-history-row"><span><strong>{item.name}</strong><span>{item.detail}</span></span><span>{item.year}</span></WorkLink>)}</div></section>
    <Inquiry title="What are you exploring?" text="Have a difficult interaction problem, an emerging technological capability or a product opportunity you’d like to explore?" label="Start a conversation" onClick={() => onEnquire(filter === 'all' ? 'I’d like to discuss a project.' : `I’d like help to ${current.label.toLowerCase()}.`)} />
  </div>;
}


const CASE_ENGAGEMENTS: Record<string, { href: string; label: string }> = {
  lore: { href: '/practice#prototypes', label: 'Experimental product R&D' },
  'otherside-journal': { href: '/practice#prototypes', label: 'Experimental product R&D' },
  'collaboration-canvas': { href: '/practice#prototypes', label: 'Experimental product R&D' },
  'ai-interaction-atlas': { href: '/practice#product-interaction', label: 'Product design & development' },
  postnl: { href: '/practice#workshops', label: 'Workshops & team learning' },
  'sugar-creek': { href: '/practice#starting-points', label: 'Workflow discovery' },
  pathology: { href: '/practice#starting-points', label: 'Workflow discovery' },
  'designing-with-futures': { href: '/speaking', label: 'Talks & workshops' },
};

function CasePage({ project, onNavigate, onEnquire }: Omit<WorkProps, 'path'> & { project: WorkProject }) {
  const from = validNeed(routeLocation().searchParams.get('from'));
  const back = from === 'all' ? '/work' : `/work?view=${from}`;
  const related = project.related.map(slug => WORK_PROJECTS.find(item => item.slug === slug)!);
  const engagement = CASE_ENGAGEMENTS[project.slug];
  const tracks = RESEARCH_TRACKS.filter(track => track.projects.includes(project.slug));
  const liveLinks = project.slug === 'ai-interaction-atlas' ? project.sources.slice(0, 2) : [];
  const furtherSources = project.sources.filter(source => !liveLinks.includes(source));
  return <article className={`work-page work-detail work-detail-${project.slug}`}>
    <header className="work-case-heading"><WorkLink href={back} navigate={onNavigate} className="work-text-link">Browse {from === 'all' ? 'all work' : WORK_FILTERS.find(item => item.id === from)!.label.toLowerCase()}</WorkLink><h1 tabIndex={-1}>{project.title}</h1><p className="work-case-summary">{project.summary}</p></header>
    <figure className="work-case-figure case-spread">{project.video ? <video controls playsInline preload="none" poster={project.image} aria-label="Collaboration Canvas demonstration: selecting and clustering AI-generated ideas"><source src={project.video} type="video/mp4" /><p>Your browser does not support video. <a href={project.video}>Download the demonstration</a>.</p></video> : <WorkVisual project={project} large />}<figcaption>{project.caption}</figcaption></figure>
    <div className="case-study-layout case-spread"><aside className="case-project-details" aria-label="Project details"><dl className="work-case-meta"><div><dt>Context</dt><dd>{project.credit}</dd></div><div><dt>Role</dt><dd>{project.role}</dd></div><div><dt>When</dt><dd>{project.period}</dd></div></dl><section className="case-deliverables" aria-label="Project deliverables"><h2>Project deliverables</h2><ul>{project.outputs.map(output => <li key={output}>{output}</li>)}</ul></section></aside><div className="case-study-content">
    {liveLinks.length > 0 && <div className="work-live-links">{liveLinks.map(source => <WorkLink key={source.url} href={source.url} navigate={onNavigate} className="work-text-link">{source.label}</WorkLink>)}</div>}
    <CaseStory project={project} />
    {project.quote && <blockquote className="work-quote"><p>“{project.quote.text}”</p><footer><a href={project.quote.url}>{project.quote.by}</a></footer></blockquote>}
    {furtherSources.length > 0 && <section className="work-source-links" aria-label="Explore the project further"><h2>Sources & further reading</h2>{furtherSources.map(source => <WorkLink key={source.url} href={source.url} navigate={onNavigate} className="work-text-link">{source.label}</WorkLink>)}</section>}
    {tracks.length > 0 && <section className="work-source-links work-research-links" aria-label="Related research"><h2>Related research</h2>{tracks.map(track => <WorkLink key={track.id} href={`/research#${track.id}`} navigate={onNavigate} className="work-text-link">{track.name}</WorkLink>)}</section>}
    </div></div>
    <Inquiry title="Working through something similar?" text={project.cta + '.'} label="Discuss your project" onClick={() => onEnquire(`${project.cta} · Inspired by ${project.name}`)}>{engagement && <WorkLink href={engagement.href} navigate={onNavigate} className="work-text-link work-engagement-link">{engagement.label}</WorkLink>}</Inquiry>
    <section className="work-related" aria-labelledby="related-work-heading"><div className="work-related-heading"><h2 id="related-work-heading">Related work</h2><WorkLink href="/work" navigate={onNavigate} className="work-text-link">All work</WorkLink></div><div className="case-related-links">{related.map(item => <WorkReference key={item.slug} project={item} navigate={onNavigate} />)}</div></section>
  </article>;
}

export function WorkPage({ path, onNavigate, onEnquire }: WorkProps) {
  const normalized = path.replace(/\/$/, '');
  const slug = normalized.slice('/work/'.length);
  const project = WORK_PROJECTS.find(item => item.slug === slug);
  const isIndex = normalized === '/work';
  useEffect(() => {
    const frame = requestAnimationFrame(() => document.querySelector<HTMLElement>('.work-page h1')?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [normalized, isIndex, project]);
  if (isIndex) return <WorkIndex onNavigate={onNavigate} onEnquire={onEnquire} />;
  if (project) return <CasePage key={project.slug} project={project} onNavigate={onNavigate} onEnquire={onEnquire} />;
  return <div className="work-page work-not-found"><p className="work-eyebrow">Work</p><h1 tabIndex={-1}>That project isn’t here.</h1><WorkLink href="/work" navigate={onNavigate} className="work-text-link">Explore all work</WorkLink></div>;
}
