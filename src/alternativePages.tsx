import { useState } from 'react';
import { WorkLink, WorkReference } from './work';
import { WORK_PROJECTS } from './workData';
import { PracticeHeaderContent, PracticeMethodNote, SERVICES } from './studioPages';
import { QuestionField } from './questionField';
import './alternativePages.css';

type Props = { navigate: (to: string) => void; onEnquire: (intent: string) => void };

export function AlternativeNavigation({ page, navigate }: { page: 'practice' | 'lore'; navigate: Props['navigate'] }) {
  return <nav className="alt-comparison" aria-label="Compare page designs">
    <span>Design exploration <span className="alt-comparison-name">/ {page === 'practice' ? 'Practice' : 'Lore'}</span></span>
    <div><WorkLink navigate={navigate} href={page === 'practice' ? '/practice' : '/work/lore'}>View current page</WorkLink><WorkLink navigate={navigate} href={page === 'practice' ? '/explorations/lore' : '/explorations/practice'}>{page === 'practice' ? 'Explore Lore design' : 'Explore Practice design'}</WorkLink></div>
  </nav>;
}

const prompts = [
  { label: 'People', question: 'What are people trying to do?', detail: 'Start with the situation, the goal and what is getting in the way. A shared understanding of the work gives us a useful place to begin.' },
  { label: 'Possibilities', question: 'What could become possible?', detail: 'Explore different ways a product or interaction could work. Consider what the technology makes possible and what would actually help someone.' },
  { label: 'Evidence', question: 'What could we actually find out?', detail: 'Make the idea tangible enough to examine. A prototype, a shared map or a small working experiment helps us learn what to take further.' },
];

export function AlternativePractice({ navigate, onEnquire }: Props) {
  const [question, setQuestion] = useState(0);
  const selected = prompts[question];
  return <article className="alt-practice">
    <header className="alt-practice-original-header" aria-labelledby="approach-heading">
      <PracticeHeaderContent />
      <PracticeMethodNote />
      <div className="alt-practice-evidence alt-wrap">
        <figure className="alt-practice-photo"><img src="/images/practice/hands-and-stickies.webp" alt="A hand arranging colored sticky notes on a whiteboard sheet during a workshop." width="1000" height="1000" loading="lazy" decoding="async" /><figcaption>Sorting notes during a workshop.</figcaption></figure>
        <figure className="alt-practice-diagram"><div><WorkLink href="/work/lore" navigate={navigate}><img src="/images/lore/screens-memory.webp" alt="Three phone screens: a memory canvas for a long weekend in New York, the Lore opening screen, and a photo detail with comments." width="2880" height="1620" loading="lazy" decoding="async" /></WorkLink></div><figcaption><span>Lore — a shared-memory prototype.</span><WorkLink href="/work/lore" navigate={navigate}>View project</WorkLink></figcaption></figure>
      </div>
    </header>

    <section className="alt-practice-services alt-wrap" aria-labelledby="alt-services-heading">
      <div className="alt-section-heading"><h2 id="alt-services-heading">The work takes different forms.</h2></div>
      {SERVICES.map(service => <article key={service.id} id={service.id} className="alt-service alt-editorial-grid">
        <div><p className="alt-label">{service.name}</p><WorkReference compact project={WORK_PROJECTS.find(project => project.slug === service.proofs[0].slug)!} navigate={navigate} kicker={service.proofs[0].label} /></div>
        <div><h3>{service.title}</h3><p className="alt-service-description">{service.description}</p><div className="alt-service-foot"><ul aria-label="What the work can produce">{service.outputs.map(output => <li key={output}>{output}</li>)}</ul><button className="alt-link" onClick={() => onEnquire(service.invitation)}>Discuss this work</button></div></div>
      </article>)}
    </section>

    <section className="alt-inquiry-band" aria-labelledby="alt-inquiry-title">
      <div className="alt-wrap alt-editorial-grid"><div><h2 id="alt-inquiry-title">A useful question<br />changes the work.</h2><p>We move between understanding the situation, exploring possibilities and making something we can learn from.</p></div>
        <div className="alt-question-explorer"><div className="alt-question-options" role="group" aria-label="Explore the questions behind the work">{prompts.map((prompt, index) => <button key={prompt.label} type="button" aria-pressed={question === index} aria-controls="alt-practice-question" onClick={() => setQuestion(index)}>{prompt.label}</button>)}</div><div id="alt-practice-question" className="alt-question-panel" aria-live="polite"><h3>{selected.question}</h3><div className="alt-inquiry-graphic"><QuestionField focus={[0, 1, 3][question]} /></div><p>{selected.detail}</p></div><WorkLink href="/tools" navigate={navigate} className="alt-link">Explore our tools for inquiry</WorkLink></div>
      </div>
    </section>

    <section className="alt-starts alt-wrap" aria-labelledby="alt-starts-heading"><div className="alt-section-heading"><h2 id="alt-starts-heading">Ways of working together.</h2></div><div className="alt-start-grid">
      <article><p className="alt-label">Explore an idea</p><h3>A prototype <br />sprint</h3><p>Develop one focused concept into a testable prototype, typically in 2–3 weeks. Leave with a walkthrough and what we learned about taking it further.</p><button className="alt-pill" onClick={() => onEnquire('I’d like to scope a 2–3 week prototype sprint around one concept.')}>Scope a prototype</button></article>
      <article><p className="alt-label">Understand the work</p><h3>Workflow <br />discovery</h3><p>Map one process, its information and its friction points. Define a focused pilot, with the discovery fee credited toward a pilot we agree together.</p><button className="alt-pill" onClick={() => onEnquire('I’d like to discuss workflow discovery and a possible pilot, including scope and discovery credit.')}>Discuss a workflow</button></article>
      <article><p className="alt-label">Learn together</p><h3>A team <br />workshop</h3><p>Spend a half-day or full-day working through one real question with your team. Leave with a shared map, opportunities to explore and a next experiment.</p><button className="alt-pill" onClick={() => onEnquire('I’d like to plan a half-day or full-day workshop around my team’s questions.')}>Plan a workshop</button></article>
    </div><aside className="alt-review"><div><h3>Already have an AI product?</h3><p>Bring the experience you’re working on. We’ll review it through the Atlas and identify 2–3 specific things to improve.</p></div><a href="https://cal.com/quietloudlab/chat" className="alt-pill">Book a free review</a></aside></section>

    <section className="alt-partnerships alt-wrap alt-editorial-grid"><div><h2>Good work rarely<br />happens alone.</h2></div><div className="alt-partnership-list">{[
      ['Commissioned projects', 'We take responsibility for an agreed outcome, from an early experiment to a working product.', 'I’d like to commission a project around a defined opportunity.'],
      ['Studio collaborations', 'We bring complementary capabilities to your project, behind the scenes or alongside you as a named partner.', 'I’m with a studio or consultancy and would like to explore a collaboration.'],
      ['Continuing product partnerships', 'Hands-on research, design and development as your product evolves, with a regular allocation around shared priorities.', 'I’d like to discuss an ongoing product partnership.'],
    ].map(([title, body, intent]) => <article key={title}><h3>{title}</h3><p>{body}</p><button className="alt-link" onClick={() => onEnquire(intent)}>Talk about working together</button></article>)}</div></section>

    <section className="alt-practice-closing alt-wrap"><h2>Let’s build futures together.</h2><div><p>You don’t need a finished brief. We start with what you’re trying to figure out, the decision ahead of you and the work you’ve already done.</p><button className="alt-pill" onClick={() => onEnquire('I have an idea to explore, something to build or a project that needs an ongoing partner.')}>Let’s talk</button></div></section>
  </article>;
}
