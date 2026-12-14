import { useState, type ReactNode } from 'react';
import { Plus } from 'lucide-react';
import { WorkLink, ProjectCard, WorkReference } from './work';
import { WORK_PROJECTS } from './workData';
import { QuestionField } from './questionField';

type Props = { navigate: (to: string) => void; onEnquire: (intent: string) => void };

export const SERVICES = [
  { id: 'prototypes', name: 'Experimental product R&D', title: 'Discover new product possibilities through experimentation.', situation: 'You have an emerging technological capability, an unresolved interaction problem or an opportunity that existing products don’t adequately address.', description: 'We combine research, design and development to invent and investigate new product possibilities. Through working experiments, we explore alternative interactions, discover what they enable people to do and identify directions worth developing further. If you already have a focused concept, a shorter 2–3 week prototype sprint can test it.', outputs: ['Functional experiments and interaction prototypes', 'Findings about human capabilities and product opportunities', 'Evidence-backed directions for further development'], proof: 'lore', proofName: 'Lore', proofLabel: 'Related work', invitation: 'I’d like to explore an emerging capability, interaction problem or product opportunity through experimental R&D.' },
  { id: 'product-interaction', name: 'Product design & development', title: 'Turn emerging capabilities into distinctive products.', situation: 'You’re developing a new product or introducing a capability that requires people to interact with technology differently.', description: 'We bring product strategy, interaction design and implementation together to develop differentiated products, tools and experiences. We specialize in situations where established design conventions fall short.', outputs: ['Product and interaction concepts', 'Working products, pilots or tools within an agreed scope', 'Evaluation, documentation and deployment or handoff'], proof: 'ai-interaction-atlas', proofName: 'AI Interaction Atlas & Studio', proofLabel: 'Independent work', invitation: 'I’d like to design and develop a product or capability that asks people to interact with technology differently.' },
  { id: 'workshops', name: 'Workshops & team learning', title: 'Expand what your team can imagine and create.', situation: 'Your team is working with unfamiliar technology and needs new ways of identifying opportunities, exploring possibilities or designing interactions.', description: 'We bring our research and design methods into practical learning experiences. Together, we investigate real questions, explore alternative futures and develop concepts your team can take forward.', outputs: ['Shared methods and understanding', 'New concepts, scenarios and opportunity areas', 'Specific directions for further experimentation'], proof: 'postnl', proofName: 'PostNL', proofLabel: 'Related work', invitation: 'I’d like to plan a workshop to help my team identify opportunities and explore what we could create with unfamiliar technology.' },
];

function ServiceDrawing({ kind }: { kind: string }) {
  return <svg className="studio-service-drawing" viewBox="0 0 160 68" aria-hidden="true">
    {kind === 'prototypes' ? <>
      <path d="M8 34 C42 34 48 10 78 10 S118 34 152 34" className="drawing-alternative" />
      <path d="M8 34 C42 34 48 58 78 58 S118 34 152 34" className="drawing-alternative" />
      <path d="M8 34 C48 34 54 22 80 22 S118 34 152 34" />
      <circle className="drawing-node" cx="8" cy="34" r="2" /><circle className="drawing-node" cx="80" cy="22" r="2" /><circle className="drawing-node" cx="152" cy="34" r="2" />
    </> : kind === 'product-interaction' ? <>
      <rect x="8" y="20" width="28" height="28" rx="4" className="drawing-alternative" />
      <path d="M36 34 H62 M98 34 H120" />
      <rect x="62" y="16" width="36" height="36" rx="6" />
      <rect x="120" y="10" width="32" height="48" rx="7" />
      <path d="M128 22 H144 M128 29 H140 M128 46 H144" className="drawing-alternative" />
      <circle className="drawing-node" cx="80" cy="34" r="2" />
    </> : <>
      <circle cx="54" cy="34" r="24" /><circle cx="80" cy="34" r="24" className="drawing-alternative" /><circle cx="106" cy="34" r="24" />
      <path d="M30 34 H130" className="drawing-alternative" />
      <circle className="drawing-node" cx="54" cy="34" r="2" /><circle className="drawing-node" cx="80" cy="34" r="2" /><circle className="drawing-node" cx="106" cy="34" r="2" />
    </>}
  </svg>;
}

export function ServiceList({ navigate, onEnquire }: Props) {
  return <div className="studio-services">{SERVICES.map(service => <details id={service.id} key={service.id} name="studio-services">
    <summary><span className="studio-service-name">{service.name}<ServiceDrawing kind={service.id} /></span><span className="studio-service-heading"><span className="studio-service-title">{service.title}</span></span><span className="studio-plus" aria-hidden="true"><Plus size={16} strokeWidth={1.5} /></span></summary>
    <div className="studio-service-body"><div className="studio-service-content"><p>{service.situation}</p><p>{service.description}</p><ul>{service.outputs.map(output => <li key={output}>{output}</li>)}</ul>{service.proof && <WorkReference project={WORK_PROJECTS.find(project => project.slug === service.proof)!} navigate={navigate} compact kicker={service.proofLabel} />}<div className="studio-service-cta"><button className="studio-service-pill" onClick={() => onEnquire(service.invitation)}>Talk to us about this</button></div></div></div>
  </details>)}</div>;
}

export function StartingPoints({ navigate, onEnquire }: Props) {
  return <section id="starting-points" className="studio-section studio-starts studio-band" aria-labelledby="starts-heading"><h2 id="starts-heading" className="studio-starts-title">A useful place to start</h2><div className="studio-start-grid">
    <article className="studio-start-featured"><ServiceDrawing kind="prototypes" /><h3>An experimental R&amp;D sprint</h3><p>Bring us a difficult interaction problem, an emerging technological capability or an unexplored product opportunity.</p><p>Over 3–5 weeks, we investigate new possibilities through research, design and working experiments. Leave with functional prototypes, findings and directions worth pursuing.</p><button className="studio-action" onClick={() => onEnquire('I’d like to scope an experimental R&D sprint around an unresolved interaction problem or product opportunity.')}>Scope an investigation</button></article>
    <article><ServiceDrawing kind="product-interaction" /><h3>Workflow discovery</h3><p>Before committing to a pilot, map one process, its information and its friction points. Define a focused pilot, with the discovery fee credited toward a pilot we agree together.</p><button className="studio-text-link" onClick={() => onEnquire('I’d like to discuss workflow discovery and a possible pilot, including scope and discovery credit.')}>Discuss a workflow</button></article>
    <article><ServiceDrawing kind="workshops" /><h3>A team workshop</h3><p>Spend a half-day or full-day working through one real question with your team. Leave with a shared map, opportunities to explore and a next experiment.</p><button className="studio-text-link" onClick={() => onEnquire('I’d like to scope a half-day or full-day workshop around a question my team is exploring.')}>Plan a workshop</button></article>
  </div><div className="studio-review-offer"><div><h3>Already have an AI product?</h3><p>Bring the experience you’re working on. We’ll review it through the Atlas and identify 2–3 specific things to improve.</p></div><div className="studio-links"><a href="https://cal.com/quietloudlab/chat" className="index-button index-button-solid">Book a free review</a><WorkLink href="/tools" navigate={navigate} className="index-button">Explore the tools</WorkLink></div></div></section>;
}

const QUESTIONS = [
  { name: 'Legible systems', question: 'How can people understand and meaningfully influence the intelligent systems they rely on?', detail: 'We explore ways to make a system’s behavior, assumptions and responsibilities visible to the people working with it.', projects: ['ai-interaction-atlas', 'sugar-creek'] },
  { name: 'Human–AI co-creativity', question: 'How can intelligent systems expand creative capabilities while preserving human judgment, authorship and control?', detail: 'We investigate how people explore, contribute and make decisions together when computational systems become part of the process.', projects: ['collaboration-canvas', 'ai-interaction-atlas'] },
  { name: 'Collective intelligence & co-creation', question: 'How can technology expand what groups are capable of understanding and creating together?', detail: 'We explore how groups combine knowledge, negotiate differences and create together, and how technology can support that process without flattening individual perspectives.', projects: ['collaboration-canvas', 'designing-with-futures'] },
  { name: 'Tools for thoughtful work', question: 'What new ways of thinking, learning and reflecting could technology make possible?', detail: 'We make tools and prototypes to investigate how technology can support attention, interpretation and shared understanding.', projects: ['lore', 'postnl'] },
];

export function ResearchExplorer({ navigate, compact = false, heading, introduction }: { navigate: Props['navigate']; compact?: boolean; heading?: ReactNode; introduction?: ReactNode }) {
  const [active, setActive] = useState(0);
  const selected = QUESTIONS[active];
  const controls = <div className="studio-question-controls" role="group" aria-label="Choose a research question">{QUESTIONS.map((item, i) => <button key={item.name} aria-pressed={active === i} aria-controls="research-question" onClick={() => setActive(i)}>{item.name}</button>)}</div>;
  return <div className={`studio-research-explorer${compact ? '' : ' studio-band'}`}>
    {heading ? <div className="studio-research-heading">{heading}{controls}</div> : controls}
    <div id="research-question" aria-live="polite"><div className="studio-question-stack">{QUESTIONS.map((item, i) => <p key={item.name} className="studio-question" aria-hidden={active !== i}>{item.question}</p>)}</div><QuestionField focus={active} />
      {introduction}
      {!compact && <div className="studio-question-stack">{QUESTIONS.map((item, i) => <p key={item.name} className="studio-research-detail" aria-hidden={active !== i}>{item.detail}</p>)}</div>}
      <div className="studio-question-links"><span>Explore through the work</span>{selected.projects.map(slug => <WorkReference key={slug} project={WORK_PROJECTS.find(project => project.slug === slug)!} navigate={navigate} compact />)}</div>
    </div>
  </div>;
}

function Hero({ label, title, children }: { label?: string; title: ReactNode; children?: ReactNode }) {
  return <header className="studio-hero studio-interior-hero">{label && <p className="studio-kicker">{label}</p>}<h1 tabIndex={-1}>{title}</h1>{children && <div className="studio-hero-bottom"><p>{children}</p></div>}</header>;
}

const MODES = [
  { name: 'Studio', text: 'We help organizations discover and develop new product capabilities through research, experimentation and design.', href: '/practice', link: 'Explore the practice' },
  { name: 'Research', text: 'We independently investigate unresolved questions about humans and technology through research, making and writing.', href: '/research', link: 'Follow the questions' },
  { name: 'Open work', text: 'We share tools, frameworks and methods developed through our investigations so others can build upon them.', href: '/tools', link: 'Use our tools' },
];

export function PracticeHeaderContent() {
  return <>
    <h1 id="approach-heading" tabIndex={-1} className="studio-statement">We make things to understand them, and understand things to make them better.</h1>
      <svg className="studio-process-drawing" viewBox="-68.75 0 1237.5 150" preserveAspectRatio="none" role="img" aria-label="Two interwoven lines represent the continuing exchange between understanding and making"><path d="M-68.75 126 C-46 115 -23 98 0 75 C90 -15 185 -15 275 75 S460 165 550 75 S735 -15 825 75 S1010 165 1100 75 C1123 52 1146 35 1168.75 24" /><path d="M-68.75 24 C-46 35 -23 52 0 75 C90 165 185 165 275 75 S460 -15 550 75 S735 165 825 75 S1010 -15 1100 75 C1123 98 1146 115 1168.75 126" /></svg>
  </>;
}

export function PracticeMethodNote() {
  return <p className="studio-method-note">Our practice combines independent research, commissioned work and experimentation to investigate how emerging technologies can expand human capabilities. Research helps us recognize possibilities that might otherwise go unnoticed. Making allows us to investigate those possibilities, understand their value and develop them into useful products and experiences. Each informs the other.</p>;
}

export function PracticePage({ navigate, onEnquire }: Props) {
  return <>
    <section className="studio-section studio-approach studio-band" aria-labelledby="approach-heading"><PracticeHeaderContent />
      <PracticeMethodNote />
      <div className="studio-evidence">
        <figure><img src="/images/practice/hands-and-stickies.webp" alt="A hand arranging colored sticky notes on a whiteboard sheet during a workshop." loading="lazy" decoding="async" width="1000" height="1000" /><figcaption>Sorting notes during a workshop.</figcaption></figure>
        <figure><img src="/images/practice/prototyping-methods.webp" alt="Six ways to prototype an AI interaction: system flow diagrams, dialogue scripts, live simulated AI, storyboarding, Wizard of Oz and low-fidelity screens." loading="lazy" decoding="async" width="1867" height="951" /><figcaption>Six ways to prototype an AI interaction, from our workshop materials.</figcaption></figure>
      </div>
    </section>
    <ServiceList navigate={navigate} onEnquire={onEnquire} />
    <section className="studio-section studio-two-column" id="studio-partners"><h2 className="studio-partners-heading">Good work rarely happens alone.</h2><div className="studio-prose"><p>We collaborate with organizations exploring new technological capabilities, unconventional product directions and difficult interaction problems.</p></div><div className="studio-partnership-options">
      <article><h3>Commissioned projects</h3><p>Bring us an unresolved question or product opportunity. We take responsibility for investigating and materializing it within an agreed scope.</p><button className="studio-text-link" onClick={() => onEnquire('I’d like to commission a project around an unresolved question or product opportunity.')}>Discuss a project</button></article>
      <article><h3>Studio collaborations</h3><p>We bring specialized human–AI interaction expertise, research and experimental design capabilities into collaborative projects.</p><button className="studio-text-link" onClick={() => onEnquire('I’m with a studio or consultancy and would like to bring human–AI interaction, research or experimental design capabilities into a project.')}>Explore a collaboration</button></article>
      <article id="advisory"><h3>Research &amp; innovation partnerships</h3><p>Work with us on an ongoing basis to investigate emerging opportunities, develop experimental prototypes and explore what your products could become.</p><button className="studio-text-link" onClick={() => onEnquire('I’d like to discuss an ongoing research and innovation partnership to investigate emerging opportunities and explore what our products could become.')}>Discuss an ongoing partnership</button></article>
    </div></section>

    <StartingPoints navigate={navigate} onEnquire={onEnquire} />
    <section className="studio-section studio-two-column"><div><h2>Bring the question.<br />We’ll shape the work together.</h2></div><div className="studio-prose"><p>You don’t need to arrive with a finished brief. We start with what you’re trying to figure out, the decision ahead of you and the work you’ve already done.</p><p>We agree the outcome, scope, people, fee and timing before starting. For development work, this includes testing, deployment or handoff, and any ongoing support. For an experiment, we define what it needs to teach us.</p><button className="studio-text-link" onClick={() => onEnquire('I have an idea to explore, something to build or a project that needs an ongoing partner.')}>Start a conversation</button></div></section>

  </>;
}

export function ResearchPage({ navigate }: Pick<Props, 'navigate'>) {
  return <>
    <ResearchExplorer navigate={navigate} />
    <Hero title={<>Technology changes<br />what is possible.</>}>We investigate the relationship between technological capabilities and human capabilities, exploring new ways for people to think, create, learn and work with intelligent systems.</Hero>
    <section className="studio-section"><div className="studio-projects studio-projects-even">{['collaboration-canvas', 'designing-with-futures'].map(slug => <ProjectCard key={slug} project={WORK_PROJECTS.find(p => p.slug === slug)!} navigate={navigate} />)}</div></section>
    <section className="studio-section studio-two-column studio-research-resources"><h2>What we learn in one setting shapes what we make in another.</h2><div className="studio-prose"><div className="studio-resource-list"><a href="https://arxiv.org/abs/2305.03852"><span>CHAI-DT</span><small>Workshop paper · 2023 · Prior work at IBM</small></a><WorkLink href="/tools" navigate={navigate} className="studio-resource-reference"><img src="/images/atlas/atlas_preview.webp" alt="A system map in AI Interaction Studio" width="5783" height="3629" loading="lazy" decoding="async" /><span>AI Interaction Atlas & Studio</span><small>Open framework & working software · quietloudlab</small></WorkLink><WorkLink href="/speaking" navigate={navigate}><span>Talks & workshops</span><small>Shared inquiry and professional learning</small></WorkLink></div></div></section>
  </>;
}

export function ToolsPage({ navigate, onEnquire }: Props) {
  return <>
    <Hero label="Open work" title={<>Tools to think with.<br />Things to build upon.</>}>We develop tools and frameworks from our own investigations. Here are two you can use to make sense of the AI experiences you’re designing.</Hero>
    <section className="studio-tool-feature"><div className="studio-software-media"><img src="/images/atlas/ai-patterns.webp" alt="The AI Patterns page of the AI Interaction Atlas" loading="lazy" decoding="async" width="2200" height="2200" /></div><div><p className="studio-kicker">An open framework by quietloudlab</p><h2>AI Interaction Atlas</h2><p>A shared vocabulary for describing how people and AI work together. The Atlas helps you connect human actions, AI capabilities, data and constraints, and make the decisions behind an experience explicit.</p><div className="studio-links"><a href="https://ai-interaction.com">Explore the Atlas</a><a href="https://github.com/quietloudlab/ai-interaction-atlas">View the open source</a></div></div></section>
    <section className="studio-tool-feature studio-band"><div className="studio-software-media"><img width="5783" height="3629" src="/images/atlas/atlas_preview.webp" alt="An example system map in AI Interaction Studio" loading="lazy" /></div><div><p className="studio-kicker">Working software by quietloudlab</p><h2>AI Interaction Studio</h2><p>A visual workspace that brings the Atlas into a working canvas. Map an experience with your team, examine the relationships behind it, and explore how the system could work differently.</p><div className="studio-links"><a href="https://studio.ai-interaction.com">Open Studio</a><WorkLink href="/work/ai-interaction-atlas" navigate={navigate}>Read the project story</WorkLink></div></div></section>
    <section className="studio-section studio-two-column"><h2>Bring the tools<br />into your work.</h2><div className="studio-prose"><p>We also use these tools in commissioned research, interaction design and team workshops. If your team needs help mapping a system or working through its decisions, we can do that together.</p><button className="studio-text-link" onClick={() => onEnquire('I’d like help using the Atlas and Studio with my team.')}>Discuss your system</button></div></section>
  </>;
}

export function AboutPage({ navigate }: Pick<Props, 'navigate'>) {
  return <>
    <Hero title={<>A studio for curiosity,<br />invention and making.</>}>quietloudlab is an independent design and innovation practice investigating and inventing new ways for technology to expand human capabilities.</Hero>
    <div className="studio-collage"><figure><img width="1000" height="1000" src="/images/practice/hands-and-stickies.webp" alt="A hand arranging colored sticky notes on a whiteboard sheet during a workshop" /></figure><figure><img width="2048" height="1152" src="/images/futures-workshop/materials-table.webp" alt="Design-fiction materials prepared for a workshop" loading="lazy" /></figure><figure><img width="2400" height="1121" src="/images/futures-workshop/room-working.webp" alt="Participants working together at Designing with Futures" loading="lazy" /></figure></div>
    <section className="studio-section studio-two-column"><div><h2>Possibility is<br />a starting point.</h2></div><div className="studio-prose"><p>Making machines more capable is not the same as making people more capable. We’re interested in the new forms of understanding, creativity, expertise and agency that technology can make possible.</p><p>Our independent research and commissioned work inform one another. We investigate questions, develop new methods and materialize possibilities through experiments, products and tools.</p></div></section>
    <section className="studio-section studio-band"><div className="studio-modes-heading"><h2>How we work</h2></div><div className="studio-modes">{MODES.map((mode, i) => <article key={mode.name}><svg viewBox="0 0 100 80" aria-hidden="true"><circle cx={32 + i * 10} cy="36" r="25" /><circle cx={60 - i * 5} cy="43" r="25" /></svg><h3>{mode.name}</h3><p>{mode.text}</p><WorkLink href={mode.href} navigate={navigate} className="studio-text-link">{mode.link}</WorkLink></article>)}</div></section>
    <section className="studio-section studio-two-column"><div className="studio-founder"><h2>Founder-led.<br />Built around collaboration.</h2><img width="1898" height="1899" src="/images/workshop_photos/brandon.jpg" alt="Brandon Harwood, founder of quietloudlab" loading="lazy" /></div><div className="studio-prose"><p>quietloudlab was founded by Brandon Harwood. Before starting the studio, Brandon spent nine years at IBM, across experience design, emerging technology and innovation strategy. His work included collaboration with IBM Research’s Human-Centered AI team, experimental interaction systems and the CHAI-DT research paper. He also develops and teaches professional workshops internationally.</p><p>You’ll work directly with Brandon, with collaborators brought into the work where their experience is useful. We work from Dallas and collaborate remotely.</p><div className="studio-links"><a href="https://www.bah.design">Brandon’s prior work</a><WorkLink href="/work" navigate={navigate}>The studio’s work</WorkLink></div></div></section>
  </>;
}
