import type { ReactNode } from 'react';
import type { WorkFigure, WorkGalleryGroup, WorkProject } from './workData';
import { WorkGallery } from './workGallery';

const REFLECTIONS: Record<string, { learned: string; next: string }> = {
  'ai-interaction-atlas': {
    learned: 'The design centers on relationships between human actions, AI capabilities, data and constraints. Making those relationships visible gives people specific decisions to examine, rather than starting with the choice of a model or tool.',
    next: 'The framework and working canvas are published for people to use in their own projects. Both continue the same investigation: how to make AI interactions visible enough to understand and design.'
  },
  'sugar-creek': {
    learned: 'Production data became useful when it connected to the questions and decisions of the brewing team. Understanding the bottling process on site informed what the dashboard needed to show.',
    next: 'After the project, the brewery reported saving more than $10,000 a month. My research and dashboard design were part of the IBM and Bosch work that found the losses.'
  },
  'lore': {
    learned: 'In a formative walkthrough, one participant read adding someone as tagging them, rather than inviting them into a shared space. The participation model needed to be clear in the interaction itself.',
    next: 'The design handoff gave the founder and team an interactive experience, a product structure and specific questions to carry into further development.'
  },
  'collaboration-canvas': {
    learned: 'Workshop research pointed toward free-form input, building on existing artifacts and identifying AI-generated contributions. People needed room to explore, with enough guidance to understand the available actions.',
    next: 'IBM teams used the collaborative whiteboard in co-creation workshops.'
  },
  'postnl': {
    learned: 'The useful opportunities sat within the team’s workflow: fragmented knowledge, analysis bottlenecks, difficulty demonstrating value and slow learning loops. Mapping the work gave the team a way to discuss where a specific AI capability might help.',
    next: 'The team selected AI opportunities and agreed next steps for further experiments.'
  },
  'pathology': {
    learned: 'Billing problems could originate earlier in the workflow. Bringing pathology, billing and leadership together made the information handoffs visible across their separate perspectives.',
    next: 'The group developed four concrete intervention opportunities: checking missing order data, flagging lab preparation needs, supporting report coding and reviewing submissions.'
  },
  'designing-with-futures': {
    learned: 'Separating observation from interpretation gave participants a way to examine an unfamiliar future together. Working backward then connected their interpretations to decisions and events that could happen in the present.',
    next: 'Six groups each built a timeline from 2026 to 2033, then combined them into one shared record.'
  },
};

function Passage({ children, align = 'center' }: { children: ReactNode; align?: 'center' | 'left' }) {
  return <div className={`case-passage is-${align}`}>{children}</div>;
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} tabIndex={-1}><h2>{title}</h2>{children}</section>;
}

// Sequence existing artifacts around the narrative. Source files, captions and
// attributions stay intact; a single viewer spans the entire case study.
function loreSpreads(groups: WorkGalleryGroup[]): WorkGalleryGroup[] {
  const [research, structure, experience, details] = groups;
  const pair = (figure: WorkFigure): WorkFigure => ({ ...figure, layout: 'half' });
  const full = (figure: WorkFigure): WorkFigure => ({ ...figure, layout: 'full' });
  return [
    { heading: experience.heading, figures: experience.figures.slice(0, 3).map((figure, i) => i ? pair(figure) : figure) },
    { heading: research.heading, figures: [research.figures[2]] },
    { heading: structure.heading, figures: [structure.figures[1], structure.figures[4]].map(full) },
    { heading: details.heading, figures: [details.figures[4], details.figures[5]].map(full) },
  ];
}

const BREWERY_GALLERY: WorkGalleryGroup = {
  heading: 'The cellaring dashboard', figures: [{
    src: '/images/sugar-creek/dashboard.webp', width: 1726, height: 1388, layout: 'inset',
    alt: 'Cellaring dashboard for Sugar Creek showing three fermentation tanks, each with a temperature dial, readings and trend lines.',
    caption: 'The cellaring view of the process dashboard.',
  }],
};
const FUTURES_GALLERY: WorkGalleryGroup[] = [
  { heading: 'Inside the workshop', columns: 3, figures: [
    { src: '/images/futures-workshop/presenting.webp', width: 2400, height: 1807, layout: 'third', alt: 'Brandon presenting the future evidence to IxDF Dallas participants', caption: 'Introducing the fictional evidence.' },
    { src: '/images/futures-workshop/timeline-building.webp', width: 2400, height: 1807, layout: 'third', alt: 'Participants adding evidence-supported developments to the shared 2026 to 2033 timeline', caption: 'Building a timeline from the evidence.' },
    { src: '/images/futures-workshop/room-deliberation.webp', width: 2400, height: 1807, layout: 'third', alt: 'The room listening as a committee shares its reconstructed future', caption: 'Sharing a reconstructed future.' },
  ] },
  { heading: 'From observations to a timeline', figures: [
    { src: '/images/futures-workshop/room-working.webp', width: 2400, height: 1121, layout: 'full', alt: 'Participants examining fictional evidence and recording observations', caption: 'Participants separating observation from interpretation before constructing a timeline.' },
    { src: '/images/futures-workshop/timeline-result.webp', width: 2400, height: 1623, layout: 'inset', alt: 'The shared timeline assembled from participant sticky notes', caption: 'The participant-built timeline: working backward from 2033 to decisions in the present.' },
  ] },
];

const STORY_HEADINGS: Record<string, [string, string]> = {
  'lore': ['Give shared memories a structure.', 'An invitation needs to feel like one.'],
  'collaboration-canvas': ['Let people build on what is already there.', 'Keep authorship visible.'],
  'ai-interaction-atlas': ['Give the team a shared language.', 'Design the relationships.'],
  'sugar-creek': ['Follow the process on the floor.', 'Connect data to a decision.'],
  'postnl': ['Start with the work.', 'Find the friction before choosing a tool.'],
  'pathology': ['Bring the whole workflow into the room.', 'Look upstream of the billing problem.'],
  'designing-with-futures': ['Give the future something people can examine.', 'Work backward from the evidence.'],
};

export function CaseStory({ project }: { project: WorkProject }) {
  const reflection = REFLECTIONS[project.slug];
  const [investigationHeading, learningHeading] = STORY_HEADINGS[project.slug];
  const question = <section id="question" tabIndex={-1}><p className="case-question">{project.question}</p></section>;
  const investigation = <Section id="investigation" title={investigationHeading}><p>{project.intervention}</p></Section>;

  const learning = <Section id="learning" title={learningHeading}><p>{reflection.learned}</p></Section>;
  const next = <Section id="next" title="What came next"><p>{reflection.next}</p></Section>;

  let groups = project.gallery ?? [];
  let passages: ReactNode[] = [<Passage>{question}{investigation}</Passage>];
  let closing: ReactNode = <Passage>{learning}{next}</Passage>;

  if (project.slug === 'lore') {
    groups = loreSpreads(groups);
    passages = [
      <Passage>{question}</Passage>,
      <Passage align="left">{investigation}</Passage>,
      <Passage><Section id="structure" title="Library. Memory. Lore."><p>The product model connects a personal library to shared memories and the context people add around them.</p></Section></Passage>,
      <Passage align="left">{learning}</Passage>,
    ];
    closing = <Passage>{next}</Passage>;
  } else if (project.slug === 'sugar-creek') {
    groups = [BREWERY_GALLERY, ...groups];
    passages = [
      <Passage>{question}{investigation}</Passage>,
      <Passage align="left">{learning}</Passage>,
    ];
    closing = <Passage>{next}</Passage>;
  } else if (project.slug === 'collaboration-canvas') {
    groups = [];
    closing = <Passage align="left"><Section id="contribution" title="Keep authorship visible."><p>AI-labelled notes make the source of a contribution visible. People select and cluster ideas already on the board, and the group decides what to keep.</p></Section>{next}</Passage>;
  } else if (project.slug === 'designing-with-futures') {
    groups = FUTURES_GALLERY;
    passages = [<Passage>{question}{investigation}</Passage>, <Passage align="left">{learning}</Passage>];
    closing = <Passage>{next}</Passage>;
  }

  return <div className="case-story">
    {groups.length ? <WorkGallery groups={groups} editorial beforeGroup={(_, index) => passages[index]} /> : passages[0]}
    {closing}
  </div>;
}

