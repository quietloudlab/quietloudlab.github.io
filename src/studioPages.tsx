import { useState, type ReactNode } from 'react';
import { Plus } from 'lucide-react';
import { WorkLink, ProjectCard, WorkReference } from './work';
import { RESEARCH_TRACKS, WORK_PROJECTS, type WorkGalleryGroup } from './workData';
import { routeLocation } from './navigation';
import { QuestionField } from './questionField';
import { ModesDiagram, ServiceDrawing } from './glyphs';
import { Lines, PracticeWave, prefersReduced } from './signal';
import { AtlasMap } from './atlas';
import { StudioLoop } from './scenes';
import { HorizonLine, PartnershipDrawing } from './drawings';
import { WorkGallery } from './workGallery';

type Props = { navigate: (to: string) => void; onEnquire: (intent: string) => void };

export const SERVICES = [
  { id: 'prototypes', name: 'Experimental product R&D', title: 'Discover new product possibilities through experimentation.', situation: 'You have an emerging technological capability, an unresolved interaction problem or an opportunity that existing products don’t adequately address.', description: 'We combine research, design and development to invent and investigate new product possibilities. Through working experiments, we explore alternative interactions, discover what they enable people to do and identify directions worth developing further. If you already have a focused concept, a shorter 2–3 week prototype sprint can test it.', outputs: ['Functional experiments and interaction prototypes', 'Findings about human capabilities and product opportunities', 'Evidence-backed directions for further development'], proofs: [{ slug: 'otherside-journal', label: 'Independent product' }, { slug: 'lore', label: 'Commissioned product definition' }, { slug: 'collaboration-canvas', label: 'Prior work at IBM' }], invitation: 'I’d like to explore an emerging capability, interaction problem or product opportunity through experimental R&D.' },
  { id: 'product-interaction', name: 'Product design & development', title: 'Turn emerging capabilities into distinctive products.', situation: 'You’re developing a new product or introducing a capability that requires people to interact with technology differently.', description: 'We bring product strategy, interaction design and implementation together to develop differentiated products, tools and experiences. We specialize in situations where established design conventions fall short.', outputs: ['Product and interaction concepts', 'Working products, pilots or tools within an agreed scope', 'Evaluation, documentation and deployment or handoff'], proofs: [{ slug: 'the-bridge', label: 'Commissioned platform' }, { slug: 'otherside-journal', label: 'Independent product' }, { slug: 'ai-interaction-atlas', label: 'Independent framework & software' }], invitation: 'I’d like to design and develop a product or capability that asks people to interact with technology differently.' },
  { id: 'workshops', name: 'Workshops & team learning', title: 'Expand what your team can imagine and create.', situation: 'Your team is working with unfamiliar technology and needs new ways of identifying opportunities, exploring possibilities or designing interactions.', description: 'We bring our research and design methods into practical learning experiences. Together, we investigate real questions, explore alternative futures and develop concepts your team can take forward.', outputs: ['Shared methods and understanding', 'New concepts, scenarios and opportunity areas', 'Specific directions for further experimentation'], proofs: [{ slug: 'postnl', label: 'Commissioned workshop' }, { slug: 'designing-with-futures', label: 'Public workshop' }], invitation: 'I’d like to plan a workshop to help my team identify opportunities and explore what we could create with unfamiliar technology.' },
];

export function ServiceList({ navigate, onEnquire }: Props) {
  // Open the area someone followed a link to, otherwise the first.
  const [first] = useState(() => Math.max(0, SERVICES.findIndex(service => `#${service.id}` === routeLocation().hash)));
  return <div className="studio-services">{SERVICES.map((service, i) => <details id={service.id} key={service.id} ref={node => { if (node && i === first && !node.dataset.ready) node.open = true; if (node) node.dataset.ready = ''; }}>
    <summary><span className="studio-service-name">{service.name}<ServiceDrawing kind={service.id} flush /></span><span className="studio-service-heading"><span className="studio-service-title">{service.title}</span></span><span className="studio-plus" aria-hidden="true"><Plus size={16} strokeWidth={1.5} /></span></summary>
    <div className="studio-service-body"><div className="studio-service-content"><p>{service.situation}</p><p>{service.description}</p><ul>{service.outputs.map(output => <li key={output}>{output}</li>)}</ul><div className="studio-service-cta"><button className="arrow-link" onClick={() => onEnquire(service.invitation)}>Talk to us about this</button></div></div><div className="studio-service-proofs">{service.proofs.map(proof => <WorkReference key={proof.slug} project={WORK_PROJECTS.find(project => project.slug === proof.slug)!} navigate={navigate} kicker={proof.label} />)}</div></div>
  </details>)}</div>;
}

export function StartingPoints({ navigate, onEnquire }: Props) {
  return <section id="starting-points" className="studio-section studio-starts studio-band" aria-labelledby="starts-heading"><h2 id="starts-heading" className="studio-starts-title">A useful place to start</h2><div className="studio-start-grid">
    <article><ServiceDrawing kind="prototypes" flush /><h3>An experimental R&amp;D sprint</h3><div><p>Bring us a difficult interaction problem, an emerging technological capability or an unexplored product opportunity.</p><p>Over 3–5 weeks, we investigate new possibilities through research, design and working experiments. Leave with functional prototypes, findings and directions worth pursuing.</p></div><button className="arrow-link" onClick={() => onEnquire('I’d like to scope an experimental R&D sprint around an unresolved interaction problem or product opportunity.')}>Scope an investigation</button></article>
    <article><ServiceDrawing kind="workflow" flush /><h3>Workflow discovery</h3><div><p>Before committing to a pilot, map one process, its information and its friction points. Define a focused pilot, with the discovery fee credited toward a pilot we agree together.</p></div><button className="arrow-link" onClick={() => onEnquire('I’d like to discuss workflow discovery and a possible pilot, including scope and discovery credit.')}>Discuss a workflow</button></article>
    <article><ServiceDrawing kind="workshops" flush /><h3>A team workshop</h3><div><p>Spend a half-day or full-day working through one real question with your team. Leave with a shared map, opportunities to explore and a next experiment.</p></div><button className="arrow-link" onClick={() => onEnquire('I’d like to scope a half-day or full-day workshop around a question my team is exploring.')}>Plan a workshop</button></article>
  </div><div className="studio-review-offer"><div><h3>Already have an AI product?</h3><p>Bring the experience you’re working on. We’ll review it through the Atlas and identify 2–3 specific things to improve.</p></div><div className="studio-links"><a href="https://cal.com/quietloudlab/chat" className="index-button index-button-solid">Book a free review</a><WorkLink href="/tools" navigate={navigate} className="arrow-link">Explore the tools</WorkLink></div></div></section>;
}

const QUESTIONS = RESEARCH_TRACKS;

export function ResearchExplorer({ navigate, compact = false, heading, introduction }: { navigate: Props['navigate']; compact?: boolean; heading?: ReactNode; introduction?: ReactNode }) {
  const [active, setActive] = useState(() => {
    if (compact) return 0;
    const index = QUESTIONS.findIndex(track => `#${track.id}` === routeLocation().hash);
    return index < 0 ? 0 : index;
  });
  const [peek, setPeek] = useState<number | null>(null);
  // One question at a time: hover previews, a click keeps.
  const showing = peek ?? active;
  const label = compact ? 'name' : 'question';
  const controls = <div className={`research-choices is-${label}`} role="group" aria-label="Choose a research question" onPointerLeave={() => setPeek(null)}>{QUESTIONS.map((item, i) => <button key={item.name} type="button" aria-pressed={active === i} data-on={showing === i} aria-controls="research-question" onPointerEnter={event => { if (event.pointerType === 'mouse') setPeek(i); }} onClick={event => { setActive(i); setPeek(null); const button = event.currentTarget, drawing = document.querySelector('.is-full .studio-question-field');
    if (compact) button.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); else if (drawing && drawing.getBoundingClientRect().bottom > window.innerHeight) window.scrollBy({ top: Math.min(drawing.getBoundingClientRect().bottom - window.innerHeight, button.getBoundingClientRect().top - 90), behavior: 'smooth' }); }}>{!compact && <small>{item.name}</small>}<span>{item[label]}</span></button>)}</div>;
  return <div className={`studio-research-explorer${compact ? ' is-compact' : ' studio-band is-full'}`}>
    {!compact && QUESTIONS.map(track => <span key={track.id} id={track.id} className="studio-track-anchor" aria-hidden="true" />)}
    <div className="research-top">
      <div className="research-side">{heading}{controls}</div>
      {compact && <div className="research-answer" aria-live="polite"><div className="studio-question-stack">{QUESTIONS.map((item, i) => <p key={item.name} className="studio-question" aria-hidden={showing !== i}>{item.question}</p>)}</div>{introduction}</div>}
    </div>
    <div id="research-question"><QuestionField focus={showing} />
      {!compact && <div className="studio-question-stack">{QUESTIONS.map((item, i) => <p key={item.name} className="studio-research-detail" aria-hidden={showing !== i}>{item.detail}</p>)}</div>}
      <div className="studio-question-links"><span>Explore through the work</span>{QUESTIONS[showing].projects.map(slug => <WorkReference key={slug} project={WORK_PROJECTS.find(project => project.slug === slug)!} navigate={navigate} compact />)}</div>
    </div>
  </div>;
}

function Hero({ label, title, children, drawing }: { label?: string; title: ReactNode; children?: ReactNode; drawing?: ReactNode }) {
  return <header className="studio-hero studio-interior-hero">{label && <p className="studio-kicker">{label}</p>}<h1 tabIndex={-1}>{title}</h1>{children && <div className="studio-hero-bottom"><p>{children}</p></div>}{drawing}</header>;
}

const MODES = [
  { name: 'Studio', text: 'We help organizations discover and develop new product capabilities through research, experimentation and design.', href: '/practice', link: 'Explore the practice' },
  { name: 'Research', text: 'We independently investigate unresolved questions about humans and technology through research, making and writing.', href: '/research', link: 'Follow the questions' },
  { name: 'Open work', text: 'We share tools, frameworks and methods developed through our investigations so others can build upon them.', href: '/tools', link: 'Use our tools' },
];

export function PracticeHeaderContent() {
  return <>
    <h1 id="approach-heading" tabIndex={-1} className="studio-statement"><Lines text="We make things to understand them, and understand things to make them better." /></h1>
      <PracticeWave />
  </>;
}

export function PracticeMethodNote() {
  return <p className="studio-method-note">Our practice combines independent research, commissioned work and experimentation to investigate how emerging technologies can expand human capabilities. Research helps us recognize possibilities that might otherwise go unnoticed. Making allows us to investigate those possibilities, understand their value and develop them into useful products and experiences. Each informs the other.</p>;
}

const METHODS: WorkGalleryGroup[] = [{ heading: 'Six ways to prototype an AI interaction', figures: [{ src: '/images/practice/prototyping-methods.webp', width: 1867, height: 951, layout: 'full', alt: 'Six ways to prototype an AI interaction: system flow diagrams, dialogue scripts, live simulated AI, storyboarding, Wizard of Oz and low-fidelity screens.', caption: 'Six ways to prototype an AI interaction, from our workshop materials.' }] }];

export function PracticePage({ navigate, onEnquire }: Props) {
  return <>
    <section className="studio-section studio-approach studio-band" aria-labelledby="approach-heading"><PracticeHeaderContent />
      <PracticeMethodNote />
      <div className="studio-evidence">
        <figure><video src="/images/trail/gif2.webm" poster="/images/trail/gif2.webp" aria-label="A robot arm sorting parts on a table, seen from above." autoPlay={!prefersReduced()} controls={prefersReduced()} muted loop playsInline width="720" height="720" /></figure>
        <div className="studio-methods"><WorkGallery editorial groups={METHODS} /><p>Six ways to prototype an AI interaction, from our workshop materials.</p></div>
      </div>
    </section>
    <ServiceList navigate={navigate} onEnquire={onEnquire} />
    <section className="studio-section studio-two-column" id="studio-partners"><h2 className="studio-partners-heading">Good work rarely happens alone.</h2><div className="studio-prose"><p>We collaborate with organizations exploring new technological capabilities, unconventional product directions and difficult interaction problems.</p></div><PartnershipDrawing /><div className="studio-partnership-options">
      <article><h3>Commissioned projects</h3><p>Bring us an unresolved question or product opportunity. We take responsibility for investigating and materializing it within an agreed scope.</p><button className="arrow-link" onClick={() => onEnquire('I’d like to commission a project around an unresolved question or product opportunity.')}>Discuss a project</button></article>
      <article><h3>Studio collaborations</h3><p>We bring specialized human–AI interaction expertise, research and experimental design capabilities into collaborative projects.</p><button className="arrow-link" onClick={() => onEnquire('I’m with a studio or consultancy and would like to bring human–AI interaction, research or experimental design capabilities into a project.')}>Explore a collaboration</button></article>
      <article id="advisory"><h3>Research &amp; innovation partnerships</h3><p>Work with us on an ongoing basis to investigate emerging opportunities, develop experimental prototypes and explore what your products could become.</p><button className="arrow-link" onClick={() => onEnquire('I’d like to discuss an ongoing research and innovation partnership to investigate emerging opportunities and explore what our products could become.')}>Discuss an ongoing partnership</button></article>
    </div></section>

    <StartingPoints navigate={navigate} onEnquire={onEnquire} />
    <section className="studio-section studio-two-column"><div><h2>Bring the question.<br />We’ll shape the work together.</h2></div><div className="studio-prose"><p>You don’t need to arrive with a finished brief. We start with what you’re trying to figure out, the decision ahead of you and the work you’ve already done.</p><p>We agree the outcome, scope, people, fee and timing before starting. For development work, this includes testing, deployment or handoff, and any ongoing support. For an experiment, we define what it needs to teach us.</p><button className="arrow-link" onClick={() => onEnquire('I have an idea to explore, something to build or a project that needs an ongoing partner.')}>Start a conversation</button></div></section>

  </>;
}

export function ResearchPage({ navigate }: Pick<Props, 'navigate'>) {
  return <>
    <Hero drawing={<HorizonLine />} title={<>Technology changes<br />what is possible.</>}>We investigate the relationship between technological capabilities and human capabilities, exploring new ways for people to think, create, learn and work with intelligent systems.</Hero>
    <ResearchExplorer navigate={navigate} />
    <section className="studio-section"><div className="studio-projects studio-projects-even">{['collaboration-canvas', 'designing-with-futures'].map(slug => <ProjectCard key={slug} project={WORK_PROJECTS.find(p => p.slug === slug)!} navigate={navigate} />)}</div></section>
    <section className="studio-section studio-two-column studio-research-resources"><h2>What we learn in one setting shapes what we make in another.</h2><div className="studio-prose"><div className="studio-resource-list"><a href="https://arxiv.org/abs/2305.03852"><span>CHAI-DT</span><small>Workshop paper · 2023 · Prior work at IBM</small></a><WorkLink href="/tools" navigate={navigate} className="studio-resource-reference"><span>AI Interaction Atlas & Studio</span><small>Open framework & working software · quietloudlab</small></WorkLink><WorkLink href="/speaking" navigate={navigate}><span>Talks & workshops</span><small>Shared inquiry and professional learning</small></WorkLink></div></div></section>
  </>;
}

export function ToolsPage({ navigate, onEnquire }: Props) {
  return <>
    <Hero label="Open work" title={<>Tools to think with.<br />Things to build upon.</>}>We develop tools and frameworks from our own investigations. Here are two you can use to make sense of the AI experiences you’re designing.</Hero>
    <section className="studio-tool-feature is-atlas"><div className="studio-software-media"><AtlasMap index /></div><div><p className="studio-kicker">An open framework by quietloudlab</p><h2>AI Interaction Atlas</h2><p>A shared vocabulary for describing how people and AI work together. The Atlas helps you connect human actions, AI capabilities, data and constraints, and make the decisions behind an experience explicit.</p><div className="studio-links"><a href="https://ai-interaction.com">Explore the Atlas</a><a href="https://github.com/quietloudlab/ai-interaction-atlas">View the open source</a></div></div></section>
    <section className="studio-tool-feature studio-band"><div className="studio-software-media"><StudioLoop /></div><div><p className="studio-kicker">Working software by quietloudlab</p><h2>AI Interaction Studio</h2><p>A visual workspace that brings the Atlas into a working canvas. Map an experience with your team, examine the relationships behind it, and explore how the system could work differently.</p><div className="studio-links"><a href="https://studio.ai-interaction.com">Open Studio</a><WorkLink href="/work/ai-interaction-atlas" navigate={navigate}>Read the project story</WorkLink></div></div></section>
    <section className="studio-section studio-two-column"><h2>Bring the tools<br />into your work.</h2><div className="studio-prose"><p>We also use these tools in commissioned research, interaction design and team workshops. If your team needs help mapping a system or working through its decisions, we can do that together.</p><button className="arrow-link" onClick={() => onEnquire('I’d like help using the Atlas and Studio with my team.')}>Discuss your system</button></div></section>
  </>;
}

export function AboutPage({ navigate }: Pick<Props, 'navigate'>) {
  return <>
    <Hero title={<>A studio for curiosity,<br />invention and making.</>}>quietloudlab is an independent design and innovation practice investigating and inventing new ways for technology to expand human capabilities.</Hero>
    <div className="studio-collage"><figure><img width="1200" height="1200" src="/images/about/sketch.webp" alt="A hand sketching a system on a paper-covered table" /></figure><figure><img width="1200" height="1200" src="/images/about/thermal.webp" alt="A thermal camera feed showing a person’s face" /></figure><figure><video src="/images/trail/gif5.webm" poster="/images/trail/gif5.webp" aria-label="A four-legged robot walking across an office" autoPlay={!prefersReduced()} controls={prefersReduced()} muted loop playsInline width="720" height="720" /></figure></div>
    <section className="studio-section studio-two-column studio-founder-section"><div className="studio-founder"><h2>Founder-led.<br />Built around collaboration.</h2><img width="1898" height="1899" src="/images/workshop_photos/brandon.jpg" alt="Brandon Harwood, founder of quietloudlab" loading="lazy" /></div><div className="studio-prose"><p>quietloudlab was founded by Brandon Harwood. Before starting the studio, Brandon spent nine years at IBM, across experience design, emerging technology and innovation strategy. His work included collaboration with IBM Research’s Human-Centered AI team, experimental interaction systems and the CHAI-DT research paper. He also develops and teaches professional workshops internationally.</p><p>You’ll work directly with Brandon, with collaborators brought into the work where their experience is useful. We work from Dallas and collaborate remotely.</p><div className="studio-links"><a href="https://www.bah.design">Brandon’s prior work</a><WorkLink href="/work" navigate={navigate}>The studio’s work</WorkLink></div></div></section>
    <section className="studio-section studio-two-column"><div><h2>Possibility is<br />a starting point.</h2></div><div className="studio-prose"><p>Making machines more capable is not the same as making people more capable. We’re interested in the new forms of understanding, creativity, expertise and agency that technology can make possible.</p><p>Our independent research and commissioned work inform one another. We investigate questions, develop new methods and materialize possibilities through experiments, products and tools.</p></div></section>
    <section className="studio-section studio-band"><div className="studio-modes-heading"><h2>How we work</h2></div><ModesDiagram modes={MODES} navigate={navigate} /></section>
  </>;
}
