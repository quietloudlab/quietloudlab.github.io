import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { ConnectionDiagram, FrictionDiagram } from './glyphs';
import { TemplateDrawing } from './drawings';
import type { WorkFigure, WorkGalleryGroup, WorkProject } from './workData';
import { WorkGallery } from './workGallery';

// A case study is a sequence of chapters. Each chapter is a narrative passage,
// optionally followed by a gallery group. Figures are referenced by source so
// regrouping the project data cannot silently shift or drop an artifact, and
// every passage renders even when a chapter has no figures.

type StorySection = { id: string; title: string; text: ReactNode | ReactNode[] };
type FigureRef = string | WorkFigure | { src: string; layout: NonNullable<WorkFigure['layout']> };
type StoryChapter = {
  sections: (StorySection | 'question' | 'investigation')[];
  align?: 'center' | 'left';
  // 'project' places the project's own gallery groups at this point.
  gallery?: 'project' | { heading: string; columns?: 2 | 3; presentation?: WorkGalleryGroup['presentation']; bleed?: boolean; figures: FigureRef[] };
};
type Story = { investigation: string; chapters: StoryChapter[]; closing: StorySection[] };

const BREWERY_GALLERY: WorkGalleryGroup = {
  heading: 'The cellaring dashboard', figures: [{
    src: '/images/sugar-creek/dashboard.webp', width: 1726, height: 1388, layout: 'inset',
    alt: 'Cellaring dashboard for Sugar Creek showing three fermentation tanks, each with a temperature dial, readings and trend lines.',
    caption: 'The cellaring view: each fermentation tank’s temperature, readings and trend side by side.',
  }],
};
const FUTURES_PEOPLE: WorkGalleryGroup = { heading: 'Inside the workshop', columns: 3, figures: [
  { src: '/images/futures-workshop/presenting.webp', width: 2400, height: 1807, layout: 'third', alt: 'Brandon presenting the future evidence to IxDF Dallas participants', caption: 'Introducing the fictional evidence.' },
  { src: '/images/futures-workshop/timeline-building.webp', width: 2400, height: 1807, layout: 'third', alt: 'Participants adding evidence-supported developments to the shared 2026 to 2033 timeline', caption: 'Building a timeline from the evidence.' },
  { src: '/images/futures-workshop/room-deliberation.webp', width: 2400, height: 1807, layout: 'third', alt: 'The room listening as a committee shares its reconstructed future', caption: 'Sharing a reconstructed future.' },
] };
const FUTURES_TIMELINE: WorkGalleryGroup = { heading: 'From observations to a timeline', figures: [
  { src: '/images/futures-workshop/room-working.webp', width: 2400, height: 1121, layout: 'full', alt: 'Participants examining fictional evidence and recording observations', caption: 'Participants separating observation from interpretation before constructing a timeline.' },
  { src: '/images/futures-workshop/timeline-result.webp', width: 2400, height: 1623, layout: 'inset', alt: 'The shared timeline assembled from participant sticky notes', caption: 'The participant-built timeline: working backward from 2033 to decisions in the present.' },
] };

function RolesTable({ caption, person, system, rows }: { caption: string; person: string; system: string; rows: [string, string, string][] }) {
  return <table className="case-roles">
    <caption>{caption}</caption>
    <thead><tr><th scope="col">Activity</th><th scope="col">{person}</th><th scope="col">{system}</th></tr></thead>
    <tbody>{rows.map(([activity, people, software]) => <tr key={activity}><th scope="row">{activity}</th><td data-label={`${person}: `}>{people}</td><td data-label={`${system}: `}>{software}</td></tr>)}</tbody>
  </table>;
}

const OTHERSIDE_ROLES = <RolesTable caption="Who does what in Otherside" person="The dreamer" system="The app" rows={[
  ['Capture', 'Recounts the dream, by voice or in writing', 'Transcribes on the device and keeps the original words'],
  ['Recognition', 'Decides what matters and corrects any element', 'Suggests symbols, people, places and emotions drawn from the dreamer’s words'],
  ['Exploration', 'Examines how dreams relate', 'Counts recurrences and shows which elements appear together'],
  ['Reflection', 'Answers, if they choose, and makes the meaning', 'Asks one open question about a passage from the dream'],
]} />;
const BRIDGE_ROLES = <RolesTable caption="Who does what in The Bridge" person="People" system="The platform" rows={[
  ['Joining', 'NCTRCA’s staff review and approve every account', 'Holds a profile back until it is approved'],
  ['Searching', 'A buyer describes what they need', 'Finds businesses that fit and shows them in random order'],
  ['Evaluating', 'The buyer reads profiles and decides who to approach', 'Presents each business’s own account of its work, without a score'],
  ['Connecting', 'The business accepts or declines', 'Carries the request and shares contact details only on acceptance'],
]} />;

const bridgeFigure = (name: string, width: number, height: number, layout: WorkFigure['layout'], alt: string, caption: string): WorkFigure => ({ src: `/images/bridge/${name}.webp`, width, height, layout, alt, caption });

const STORIES: Record<string, Story> = {
  'lore': {
    investigation: 'Rediscover, rather than retrieve.',
    chapters: [
      { sections: ['question'], gallery: { heading: 'The experience', bleed: true, figures: ['/images/lore/import-sequence.webp', { src: '/images/lore/screens-explore.webp', layout: 'half' }, { src: '/images/lore/screens-memory.webp', layout: 'half' }] } },
      { sections: ['investigation'], align: 'left', gallery: { heading: 'Research & framing', figures: [{ src: '/images/lore/prototype-anchors.webp', layout: 'wide' }, '/images/lore/mental-spaces.webp'] } },
      { sections: [{ id: 'structure', title: 'Library. Memory. Lore.', text: [
        'The product model gives personal and shared material different places. The Library is a person’s own collection. A Memory gathers the photos from one experience and the people who were part of it. Lore is the context those people add around it: stories, comments, audio, places and prompts. Personal collections stay personal, while everyone who was there can help reconstruct what an experience meant.',
        'Participation in a Memory is not tagging. A tag labels who appears in a picture; an invitation asks someone to contribute what they remember. The participation rules define how people are invited into a Memory and what they can add once they are there.',
        'Mapping inputs, outputs and actions made the division of work explicit. People decide what a memory means and who belongs in it. In the prototype, AI was proposed to group a library into experiences and recognize who appears together, and the software holds the structure and permissions. The prototype represented this intended experience rather than a working AI backend.',
      ] }], gallery: { heading: 'Product structure', figures: [{ src: '/images/lore/content-hierarchy.webp', layout: 'full' }, { src: '/images/lore/action-mapping.webp', layout: 'full' }] } },
      { sections: [{ id: 'learning', title: 'An invitation needs to feel like one.', text: [
        'In a formative walkthrough, one participant read adding someone as tagging them, rather than inviting them into a shared space.',
        'It was a single observation, but it exposed a general problem. An unfamiliar participation model presented through a familiar control inherits that control’s meaning: adding a person looks like tagging, so people expect tagging. The model had to be legible in the interaction itself, through its language and sequence, rather than explained afterward.',
      ] }], align: 'left', gallery: { heading: 'Interface & details', bleed: true, figures: [{ src: '/images/lore/globe.webp', layout: 'full' }, { src: '/images/lore/light-dark-screens.webp', layout: 'half' }, { src: '/images/lore/light-dark-details.webp', layout: 'half' }] } },
    ],
    closing: [
      { id: 'next', title: 'What came next', text: 'The handoff gave the founder a product model, participation rules, an interactive Figma prototype and specific questions to carry into further development.' },
      { id: 'implication', title: 'Make the social contract visible.', text: 'Products that create shared ownership of an experience depend on participation models people can recognize without being taught. The difficult part is often not the feature, but the social agreement it implies.' },
    ],
  },
  'otherside-journal': {
    investigation: 'Assist without interpreting.',
    chapters: [
      { sections: ['question', 'investigation'], align: 'left' },
      { sections: [{ id: 'recall', title: '01 · Designing for the conditions of recall', text: [
        'Dreams fade within minutes of waking, which is also when software is hardest to operate. Capture asks for no decisions: speak or type, save, go back to sleep. Titles, elements and questions arrive later, if at all.',
        'The voice screen is deliberately dim, and the whole screen stops a recording. An interruption keeps the words already recognized, and an unfinished dream can be resumed. If the microphone is declined or speech recognition is unavailable, writing is a complete path rather than a fallback.',
      ] }], align: 'left', gallery: { heading: 'Capture at the edge of sleep', columns: 3, presentation: 'sequence', bleed: true, figures: ['/images/otherside/first-morning.webp', '/images/otherside/capture-chooser.webp', '/images/otherside/voice-listening.webp'] } },
      { sections: [{ id: 'original', title: '02 · Preserving the original experience', text: [
        'A dream exists only in the dreamer’s account of it, so the record has to survive every later transformation. The voice transcript is kept verbatim beside the entry. Automatic cleanup is limited to capitalization and spacing; titles and elements must come from the dreamer’s own words, and any edit the dreamer makes stays exactly as they left it.',
        'Imports follow the same rule. Entries from another journal are committed only from text that can be verified against the source, and exports carry the original wording wherever an entry was edited. The design deliberately gives up fluent rewriting in exchange for fidelity.',
      ] }], align: 'left', gallery: { heading: 'Keeping the original words', columns: 3, figures: ['/images/otherside/typed-entry.webp', '/images/otherside/original-words.webp', '/images/otherside/import-review.webp'] } },
      { sections: [{ id: 'connections', title: '03 · Helping people notice connections', text: [
        'A journal becomes valuable over time: a detail becomes interesting when it returns. On-device models suggest symbols, people, places and emotions as editable chips. An element recorded in three distinct dreams becomes recurring, and two elements recorded together in at least two dreams form a connection.',
        'Everything the app says about the record is an observation that can be checked: a count, a date or a passage in the dreamer’s words. It can say that an element has appeared in eight dreams since September. Computing a pattern is not the same as knowing what it means, so the app never says what that element signifies.',
      ] }], align: 'left', gallery: { heading: 'Noticing what recurs', columns: 3, figures: ['/images/otherside/home.webp', '/images/otherside/archive.webp', '/images/otherside/element-history.webp'] } },
      { sections: [{ id: 'agency', title: '04 · Preserving interpretive agency', text: [
        'Instead of interpreting a dream, Otherside asks one open question about a passage the app selects from the dreamer’s own words. The model writes the question but never supplies the quotation. Questions are checked against the current text and withheld when they can’t be grounded, including when a detail is uncertain or explicitly denied.',
        'The dreamer can answer, ask for another question or let one go. An answer stays with the dream as their reflection, and an optional evening notification can invite it. That a grounded question supports reflection better than an interpretation is the project’s design hypothesis; it has not yet been tested with people outside the project.',
      ] }, { id: 'roles', title: 'Who does what', text: OTHERSIDE_ROLES }], align: 'left', gallery: { heading: 'A question, not an interpretation', columns: 3, presentation: 'sequence', bleed: true, figures: ['/images/otherside/question.webp', '/images/otherside/answered.webp', '/images/otherside/reflect-elements.webp'] } },
      { sections: [{ id: 'privacy', title: '05 · Designing for privacy and ownership', text: [
        'People write their most honest material only into a container they trust, so privacy is treated as part of the dreamer’s agency rather than a settings screen. In the current build, transcription, titles, elements and questions are produced by Apple’s on-device speech and language models. The journal is stored on the device with complete file protection, and the app has no servers, accounts or analytics.',
        'Ownership is something the dreamer can exercise: a passcode or Face ID lock, full export as JSON, Markdown or PDF, and a single erase action. Interrupted recordings, failed saves and erasure were each treated as design problems, so that no path silently loses a dream or brings an erased one back.',
      ] }], align: 'left', gallery: { heading: 'Privacy as part of the product', columns: 3, figures: ['/images/otherside/privacy.webp', '/images/otherside/export.webp'] } },
    ],
    closing: [
      { id: 'status', title: 'Where it stands', text: [
        'Otherside is in active development and has not been released. As of December 8, 2026, its development branch passes more than 600 automated package tests and a UI test suite, alongside simulator accessibility and performance audits. Testing on the developer’s iPhone has covered file protection, notification delivery and recovery. Distribution testing and a moderated study with five to eight journalers have been prepared but not run.',
        'Until that study happens, any benefit to recall or reflection remains a hypothesis. The next step is to learn whether people outside the project can record a dream half-asleep and find value in returning to it.',
      ] },
      { id: 'implication', title: 'Decide what the system should not do.', text: 'When the subject is personal, the most useful work for a model may be organizing and asking rather than concluding. Assigning each responsibility explicitly, and letting the system abstain when it cannot ground what it says, turned a principle about agency into specific interaction and architecture decisions.' },
    ],
  },
  'ai-interaction-atlas': {
    investigation: 'Give the team a shared language.',
    chapters: [
      { sections: ['question', 'investigation'], align: 'left' },
      { sections: [{ id: 'framework', title: 'Design the relationships.', text: [
        'The Atlas is an open framework that names six dimensions of an AI interaction: AI tasks, human tasks, system tasks, data artifacts, constraints and touchpoints. It also organizes AI capabilities into layers, describing how a system senses, reasons, expresses and acts over time.',
        'The vocabulary is published as an open-source repository and npm package, so others can use and extend it.',
      ] }], align: 'left', gallery: { heading: 'The Atlas', figures: [{ src: '/images/atlas/ai-patterns.webp', layout: 'inset' }] } },
      { sections: [{ id: 'studio', title: 'Make the framework something to work in.', text: [
        'A vocabulary helps people describe a system; it doesn’t yet help them reason about one. We designed and built Studio as a working canvas for applying the Atlas. Teams place human actions, AI capabilities, system operations, data and constraints on a map and connect them, so the structure of an experience becomes something they can inspect together.',
        'The Atlas is the knowledge; Studio is the instrument for using it. Building the framework as software required the vocabulary to hold together in complete maps, not only as a list of terms.',
      ] }], align: 'left', gallery: { heading: 'Inside Studio', figures: [{ src: '/images/studio/node-detail.webp', layout: 'half' }, { src: '/images/studio/dream-journal-map.webp', layout: 'half' }] } },
      { sections: [{ id: 'learning', title: 'Explore how it could work differently.', text: 'Once an interaction is represented, its alternatives become discussable. A team can ask what changes if a person reviews an output before it is used, if a different data source is available or if a constraint tightens, and see which parts of the system that decision touches. The map gives people specific decisions to examine, rather than starting with the choice of a model or tool.' }], align: 'left' },
    ],
    closing: [
      { id: 'next', title: 'What came next', text: 'The framework and Studio are published for people to use in their own projects. The Atlas is open source, and we use both in commissioned work and workshops, including the PostNL engagement.' },
      { id: 'implication', title: 'New interactions need new representations.', text: 'New ways of interacting with technology benefit from new ways of representing and reasoning about interaction.' },
    ],
  },
  'collaboration-canvas': {
    investigation: 'Start with what the group has made.',
    chapters: [
      { sections: ['question', 'investigation'], align: 'left' },
      { sections: [{ id: 'learning', title: 'Guidance without a script.', text: 'The workshops pointed toward three changes: support free-form input rather than structured prompts, build on artifacts already in the environment, and make AI-generated contributions identifiable. People wanted room to explore, with enough guidance to understand which actions were available, without the tool dictating how a group should think.' },
        { id: 'contribution', title: 'Keep authorship visible.', text: 'AI-labelled notes show where each contribution came from. The group selects, clusters and develops ideas, and decides what to keep. The AI contributes material; responsibility for the direction of the work stays with the people in the room.' }], align: 'left' },
    ],
    closing: [
      { id: 'next', title: 'What came next', text: 'IBM teams used the collaborative whiteboard in co-creation workshops. The prototypes shown here are research prototypes from that process, not a record of deployed features.' },
      { id: 'implication', title: 'A participant, not the center.', text: 'AI can contribute to collective thinking without becoming the central actor in the creative process.' },
    ],
  },
  'the-bridge': {
    investigation: 'Understand both sides of the introduction.',
    chapters: [
      { sections: ['question', 'investigation'], align: 'left', gallery: { heading: 'Two sides of one introduction', figures: [bridgeFigure('audiences', 2400, 1526, 'full', 'Homepage section with two cards: “Certified business? Everything you need to win work” and “Looking to hire? Everything you need to find the right firm”.', 'The homepage speaks to each side of the introduction in turn.')] } },
      { sections: [{ id: 'neutrality', title: 'Find a match without ranking it.', text: [
        'A buyer can describe a need in their own words, such as paving contractors in Fort Worth, and the search interprets it. Most search products then sort the results, and the order becomes a recommendation. For a certifying agency, whose credibility depends on treating every business fairly, that would be the wrong thing for software to decide.',
        'So relevance determines which businesses appear, and never which appears first. Results come back in random order, with no scores, badges for best match or paid placement. The buyer has to read and compare, so we designed the results and profiles to make that comparison easier.',
      ] }], align: 'left', gallery: { heading: 'Search and directory', figures: [bridgeFigure('describe', 2400, 1090, 'full', 'Homepage section reading “Describe what you need. No codes to memorize, no spreadsheets to dig through”, with a sample search and three matching businesses.', 'The homepage shows what a plain-language search does before anyone registers.'), bridgeFigure('search', 2400, 393, 'full', 'A search for “SBE certified paving contractor in Dallas County”, with Dallas and SBE applied as removable filters.', 'The search shows how it read a request. Buyers can remove a filter or see every business that matches.'), bridgeFigure('directory', 2400, 1318, 'full', 'The Bridge directory: a plain-language search field above county filters and a list of certified businesses, each with its certifications, location and experience.', 'The directory. The page tells buyers that results are randomized, never ranked.')] } },
      { sections: [{ id: 'roles', title: 'Who decides what', text: BRIDGE_ROLES }], align: 'left', gallery: { heading: 'Approvals', figures: [bridgeFigure('approvals', 2231, 544, 'full', 'The administrator’s “Needs your attention” list, with three prime contractors waiting for review.', 'NCTRCA’s staff see who is waiting for a decision.')] } },
      { sections: [{ id: 'consent', title: 'Let the business open the door.', text: [
        'Being easy to find can also mean being easy to bother. Contact details are hidden by default. A buyer sends a request, the business accepts or declines, and only an accepted request shares contact details.',
        'A request doesn’t name the buyer until it is accepted, so businesses don’t filter requests by who sent them. We left out open messaging on purpose: The Bridge makes the introduction, and the working relationship happens elsewhere.',
      ] }], align: 'left', gallery: { heading: 'Connection requests', figures: [bridgeFigure('connections', 2320, 826, 'full', 'A buyer’s Connections page with two pending requests, each showing a short message, a proposed way to meet and a date.', 'A buyer’s requests stay pending until the business replies.')] } },
      { sections: [{ id: 'time', title: 'Ask for a little at a time.', text: 'The two sides want different things from a profile. Buyers want detail they can trust, while owners are busy running a business and have little time to write about it. A profile can start with the essentials and grow, and a business can preview what a buyer will see before publishing it.' }], align: 'left', gallery: { heading: 'Building a profile', figures: [bridgeFigure('profile', 1253, 358, 'inset', 'A business owner’s next step, “Start your profile so buyers can find you”, with buttons to edit the profile or preview it as a prime sees it.', 'One next step at a time, with a preview of what a prime contractor will see.')] } },
      { sections: [{ id: 'assistant', title: 'Answer from the source.', text: 'Businesses also need help with what comes after certification. Ask the Bridge answers questions using NCTRCA’s published website, cites the pages it used and says when it doesn’t have an answer. It points people to NCTRCA’s staff rather than speaking for them.' }], align: 'left', gallery: { heading: 'Ask the Bridge', figures: [bridgeFigure('assistant', 2400, 1524, 'inset', 'Ask the Bridge answering a question about SBE certification, with a “Verify with NCTRCA staff” label, three linked sources and suggested follow-up questions.', 'An answer with its sources and a reminder to verify it with NCTRCA’s staff.')] } },
    ],
    closing: [
      { id: 'status', title: 'Where it stands', text: 'The Bridge is live and serves 16 North Central Texas counties. It is still new, so we make no claim yet about the contracts or relationships it leads to. What we would look for next is whether buyers find businesses they didn’t already know.' },
      { id: 'implication', title: 'An order is an opinion.', text: 'When AI helps people find each other, small interface decisions carry judgments: what comes first, who can see whom and who has to say yes. Deciding which of those judgments belong to people, before choosing a model, was the central design work of this project.' },
    ],
  },
  'postnl': {
    investigation: 'Start with the work.',
    chapters: [
      { sections: ['question', 'investigation'], align: 'left' },
      { sections: [{ id: 'learning', title: 'Find the friction before choosing a tool.', text: [
        'The opportunities clustered around four problems in the team’s work: knowledge fragmented across people and documents, analysis that became a bottleneck, difficulty demonstrating the value of the team’s work, and organizational learning loops that were slow to close.',
        'None of these is solved by a feature on its own. Each describes something the team could not yet do easily, which a capability might support. Workflow mapping and the Atlas let participants connect a human activity to a possible AI capability, the information it would require and the constraints on implementing it.',
      ] }], align: 'left' },
    ],
    closing: [
      { id: 'next', title: 'What came next', text: 'The team selected AI opportunities and agreed next steps for further experiments. These were identified opportunities and selected next steps, not implemented improvements.' },
      { id: 'implication', title: 'Understanding a capability can change the question.', text: 'Starting from a team’s practice rather than a predetermined tool changes what counts as an opportunity. The useful question was not which AI product to adopt, but which capabilities the team’s work was missing.' },
    ],
  },
  'sugar-creek': {
    investigation: 'Follow the process on the floor.',
    chapters: [
      { sections: ['question', 'investigation'], align: 'left', gallery: BREWERY_GALLERY },
      { sections: [{ id: 'learning', title: 'Connect data to a decision.', text: 'Observing the line informed what the dashboard needed to show first. Sensing produced readings; the design work was deciding which of them helped the team understand a run and act on it, and arranging them in that order.' }], align: 'left', gallery: 'project' },
    ],
    closing: [
      { id: 'next', title: 'What came next', text: 'After the project, the brewery reported saving more than $10,000 a month. My research and dashboard design were part of the IBM and Bosch work that found the losses.' },
      { id: 'implication', title: 'Perception is not understanding.', text: 'Collecting information about a process is different from making that information useful to the people responsible for it. The interface is where machine perception becomes human understanding.' },
    ],
  },
  'pathology': {
    investigation: 'Bring the whole workflow into the room.',
    chapters: [
      { sections: ['question', 'investigation'], align: 'left' },
      { sections: [{ id: 'learning', title: 'Look upstream of the billing problem.', text: 'Seeing the workflow from each group’s position made the information handoffs visible. The most useful interventions belonged upstream of billing: checking for missing order information, flagging laboratory preparation needs, supporting report coding and reviewing submissions before they leave.' }], align: 'left' },
    ],
    closing: [
      { id: 'next', title: 'What came next', text: 'The engagement produced a shared problem model and four intervention opportunities. It did not include implementation, and we make no claim about later clinical or financial outcomes.' },
      { id: 'implication', title: 'Intervene where the problem starts.', text: 'Where a problem becomes visible is often not where it can best be addressed. Looking across professional boundaries can move an intervention to the point where it prevents a problem rather than corrects it.' },
    ],
  },
  'designing-with-futures': {
    investigation: 'Give the future something people can examine.',
    chapters: [
      { sections: ['question', 'investigation'], align: 'left', gallery: FUTURES_PEOPLE },
      { sections: [
        { id: 'observation', title: 'Separate seeing from interpreting.', text: 'Participants first recorded only what they could see, then recorded what their observations implied. Keeping those steps apart was meant to slow the jump from an image to a conclusion, and it gave each group different interpretations to compare.' },
        { id: 'learning', title: 'Work backward from the evidence.', text: 'Groups then reconstructed the conditions that could make each scene ordinary, working backward from 2033 to decisions and events that could happen in the present. Brainstorming starts from ideas and speculative storytelling ends with a story; this exercise asked participants to explain a future that already appeared real, and connect it to choices available now.' },
      ], align: 'left', gallery: FUTURES_TIMELINE },
    ],
    closing: [
      { id: 'next', title: 'What came next', text: 'Six groups each built a timeline from 2026 to 2033, then combined them into one shared record.' },
      { id: 'implication', title: 'Design as an instrument of inquiry.', text: 'Design can work as an instrument of inquiry and imagination, not only as a means of producing solutions. Carefully made fictional artifacts give a group something concrete to examine and disagree about.' },
    ],
  },
};

export const STORY_SLUGS = Object.keys(STORIES);

function Section({ section }: { section: StorySection }) {
  const paragraphs = Array.isArray(section.text) ? section.text : [section.text];
  // One body element keeps the heading/body grid intact for any number of paragraphs.
  return <section id={section.id} tabIndex={-1}><h2>{section.title}</h2><div className="case-section-body">{paragraphs.map((text, i) => typeof text === 'string' ? <p key={i}>{text}</p> : <div key={i}>{text}</div>)}</div></section>;
}

function resolveGroup(project: WorkProject, gallery: StoryChapter['gallery']): WorkGalleryGroup[] {
  if (!gallery) return [];
  if (gallery === 'project') return project.gallery ?? [];
  const figures = gallery.figures.flatMap(ref => {
    if (typeof ref !== 'string' && 'alt' in ref) return [ref];
    const src = typeof ref === 'string' ? ref : ref.src;
    const found = project.gallery?.flatMap(group => group.figures).find(figure => figure.src === src);
    if (!found) { console.warn(`Case study figure not found: ${src}`); return []; }
    return [typeof ref === 'string' ? found : { ...found, layout: ref.layout }];
  });
  return figures.length ? [{ heading: gallery.heading, columns: gallery.columns, presentation: gallery.presentation, bleed: gallery.bleed, figures }] : [];
}

const CONNECTION_STEPS = ['Describe a need', 'See who fits, unranked', 'Ask to connect', 'Meet when they accept'];
function ConnectionFigure() {
  return <figure className="connection-figure">
    <div className="work-visual work-visual-diagram is-bridge" role="img" aria-label="How a connection forms: describe a need, see who fits in no particular order, ask to connect, and meet when the business accepts."><ConnectionDiagram /><div className="work-diagram-steps" aria-hidden="true">{CONNECTION_STEPS.map(step => <span key={step}>{step}</span>)}</div></div>
    <figcaption>How a connection forms: matching businesses appear in no particular order, and contact details are shared only when one accepts.</figcaption>
  </figure>;
}

export function CaseStory({ project }: { project: WorkProject }) {
  const story = STORIES[project.slug];
  if (!story) return null;
  const renderSection = (section: StoryChapter['sections'][number]) => {
    if (section === 'question') return <section key="question" id="question" tabIndex={-1}><p className="case-question">{project.question}</p></section>;
    if (section === 'investigation') return <Section key="investigation" section={{ id: 'investigation', title: story.investigation, text: project.intervention }} />;
    if (project.slug === 'postnl' && section.id === 'learning') return <Fragment key={section.id}><Section section={section} /><FrictionDiagram /></Fragment>;
    if (project.slug === 'the-bridge' && section.id === 'consent') return <Fragment key={section.id}><Section section={section} /><ConnectionFigure /></Fragment>;
    return <Section key={section.id} section={section} />;
  };

  // Pair each passage with the first gallery group that follows it. Passages
  // without a following group render after the gallery, so none can vanish.
  const groups: WorkGalleryGroup[] = [];
  const before: ReactNode[][] = [];
  let pending: ReactNode[] = [];
  story.chapters.forEach((chapter, i) => {
    pending.push(<div key={`passage-${i}`} className={`case-passage is-${chapter.align ?? 'center'}`}>{chapter.sections.map(renderSection)}</div>);
    if (project.slug === 'postnl' && i === 0) pending.push(<TemplateDrawing key="templates" />);
    const resolved = resolveGroup(project, chapter.gallery);
    resolved.forEach((group, j) => { groups.push(group); before.push(j === 0 ? pending : []); });
    if (resolved.length) pending = [];
  });

  return <div className="case-story">
    {groups.length > 0 && <WorkGallery groups={groups} editorial beforeGroup={(_, index) => before[index]} />}
    {pending}
    <div className="case-passage is-left">{story.closing.map(section => <Section key={section.id} section={section} />)}</div>
  </div>;
}

/* Where you are in the story. It lives in the empty margin and steps aside for anything full width. */
export function CaseIndex() {
  const nav = useRef<HTMLElement>(null);
  const [entries, setEntries] = useState<{ id: string; title: string }[]>([]);
  const [current, setCurrent] = useState(-1);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const page = nav.current!.closest('.work-detail')!;
    const sections = [...page.querySelectorAll<HTMLElement>('.case-passage section[id]')].filter(section => section.querySelector('h2'));
    setEntries(sections.map(section => ({ id: section.id, title: section.querySelector('h2')!.textContent! })));
    let frame = 0;
    const read = () => {
      frame = 0;
      const box = nav.current!.getBoundingClientRect();
      const facts = page.querySelector('.case-project-details')!.lastElementChild!.getBoundingClientRect(), end = page.querySelector('.work-inquiry')!.getBoundingClientRect();
      const wide = [...page.querySelectorAll('.work-gallery, .template-drawing, #roles')].some(node => { const rect = node.getBoundingClientRect(); return rect.top < box.bottom + 24 && rect.bottom > box.top - 24; });
      setShown(facts.bottom < box.top - 24 && end.top > box.bottom + 24 && !wide);
      setCurrent(sections.reduce((last, section, i) => section.getBoundingClientRect().top < window.innerHeight * .45 ? i : last, -1));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(read); };
    queue(); window.addEventListener('scroll', queue, { passive: true }); window.addEventListener('resize', queue);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); };
  }, []);
  return <nav ref={nav} className="case-index" data-on={shown} inert={!shown} aria-label="In this project">{entries.map((entry, i) => <button key={entry.id} type="button" aria-current={i === current ? 'location' : undefined} onClick={() => { const section = document.getElementById(entry.id)!; window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - 110, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); section.focus({ preventScroll: true }); }}>{entry.title}</button>)}</nav>;
}
