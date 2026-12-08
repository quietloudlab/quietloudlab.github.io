import { WorkLink, WorkReference } from './work';
import { WORK_PROJECTS, type WorkFigure, type WorkGalleryGroup } from './workData';
import { WorkGallery } from './workGallery';
import './alternativeLore.css';

type Props = { navigate: (to: string) => void; onEnquire: (intent: string) => void };

const project = WORK_PROJECTS.find(item => item.slug === 'lore')!;
const allFigures = project.gallery!.flatMap(group => group.figures);
const figure = (filename: string): WorkFigure => ({
  ...allFigures.find(item => item.src.endsWith(filename))!, layout: 'full',
});
const chapters: WorkGalleryGroup[] = [
  { heading: 'Giving memories a structure', figures: [figure('content-hierarchy.webp'), figure('action-mapping.webp')] },
  { heading: 'Giving the idea a feeling', figures: [figure('screens-memory.webp'), figure('import-sequence.webp')] },
  { heading: 'Making participation clear', figures: [figure('light-dark-screens.webp'), figure('light-dark-details.webp')] },
];

const passages = [
  {
    label: 'Product structure', title: 'A place for the story around the photograph.',
    paragraphs: [
      'Working with the founder and a product collaborator, we developed the product’s structure, participation rules, onboarding and core flows.',
      'Library, Memory and Lore define the relationship between a personal collection, shared experiences and the contextual material that gives each experience its story. A photograph could belong to several memories, while its conversations remained within their respective contexts.',
    ],
  },
  {
    label: 'Experience design', title: 'Give the idea structure. Give it feeling.',
    paragraphs: [
      'We brought the product model to life in a high-fidelity interactive prototype. Motion, imagery and spatial composition explored the feeling of remembering: the people, places and small details that gather around an experience.',
      'The prototype made the intended experience tangible for exploration and discussion. It represented the interaction design, rather than a functioning AI backend.',
    ],
  },
  {
    label: 'Learning through interaction', title: 'An invitation needs to feel like one.',
    paragraphs: [
      'In a formative walkthrough, one participant read adding someone as tagging them, rather than inviting them into a shared space.',
      'That distinction affected access and participation. It informed revisions to contributor labels, onboarding and interaction language, making the social boundaries clearer within the experience.',
    ],
  },
];

export function AlternativeLore({ navigate, onEnquire }: Props) {
  return <article className="alt-lore">
    <header className="alt-lore-hero alt-lore-width">
      <WorkLink href="/work" navigate={navigate} className="alt-lore-text-link">Browse all work</WorkLink>
      <h1 tabIndex={-1}>{project.title}</h1>
      <div className="alt-lore-hero-bottom"><span>Research, design & prototyping</span><p>{project.summary}</p></div>
    </header>

    <figure className="alt-lore-cover alt-lore-width">
      <img src={project.image} alt={project.alt} width={project.imageWidth} height={project.imageHeight} fetchPriority="high" />
      <figcaption>{project.caption}</figcaption>
    </figure>

    <div className="alt-lore-story">
      <div className="alt-lore-layout alt-lore-width">
        <aside className="alt-lore-details" aria-label="Project details">
          <dl><div><dt>Context</dt><dd>{project.credit}</dd></div><div><dt>Role</dt><dd>{project.role}</dd></div><div><dt>When</dt><dd>{project.period}</dd></div></dl>
          <section aria-label="Project deliverables"><h2>Project deliverables</h2><ul>{project.outputs.map(output => <li key={output}>{output}</li>)}</ul></section>
        </aside>
        <div className="alt-lore-content">
          <p className="alt-lore-question">{project.question}</p>
          <WorkGallery groups={chapters} editorial beforeGroup={(_, index) => {
            const passage = passages[index];
            return <section className="alt-lore-chapter" aria-labelledby={`alt-lore-chapter-${index}`}>
              <p className="alt-lore-label">{passage.label}</p>
              <h2 id={`alt-lore-chapter-${index}`}>{passage.title}</h2>
              <div className="alt-lore-chapter-copy">{passage.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            </section>;
          }} />
          <section className="alt-lore-outcome" aria-labelledby="alt-lore-outcome-heading"><p className="alt-lore-label">What came next</p><h2 id="alt-lore-outcome-heading">An experience to explore.<br />A foundation to build on.</h2><p>The design handoff gave the founder and team an interactive experience, a documented product structure, core flows and specific questions to carry into further development.</p></section>
        </div>
      </div>
    </div>

    <section className="alt-lore-next alt-lore-width" aria-labelledby="alt-lore-next-heading">
      <div><p className="alt-lore-label">Start a conversation</p><h2 id="alt-lore-next-heading">What could your<br />idea become?</h2></div>
      <div><p>Bring an early concept, a product question or an experience you want to explore.</p><button type="button" className="alt-lore-button" onClick={() => onEnquire('I’d like to explore a product idea through a prototype. Inspired by Lore.')}>Discuss your project</button></div>
    </section>

    <section className="alt-lore-related alt-lore-width" aria-labelledby="alt-lore-related-heading"><div className="alt-lore-related-heading"><h2 id="alt-lore-related-heading">Related work</h2><WorkLink href="/work" navigate={navigate} className="alt-lore-text-link">All work</WorkLink></div><div className="alt-lore-related-grid">{project.related.map(slug => <WorkReference key={slug} project={WORK_PROJECTS.find(item => item.slug === slug)!} navigate={navigate} />)}</div></section>
  </article>;
}
