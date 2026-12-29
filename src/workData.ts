export type WorkNeed = 'all' | 'product' | 'experience' | 'direction' | 'team';

export const WORK_FILTERS: { id: WorkNeed; label: string; prompt: string }[] = [
  { id: 'all', label: 'All work', prompt: 'What are you working through?' },
  { id: 'product', label: 'Invent a product', prompt: 'You have an emerging capability or an early idea, and need to discover what product it could become.' },
  { id: 'experience', label: 'Rethink an interaction', prompt: 'People need to work with your technology in ways that familiar interface conventions don’t support.' },
  { id: 'direction', label: 'Explore a new opportunity', prompt: 'You need to understand a problem or opportunity before deciding what to build.' },
  { id: 'team', label: 'Build team capability', prompt: 'Your team needs shared methods for imagining and designing with unfamiliar technology.' },
];

export type WorkFigure = {
  src: string; alt: string; caption: string;
  width: number; height: number;
  layout?: 'half' | 'full' | 'strip' | 'wide' | 'narrow' | 'third' | 'inset';
  tone?: 'light' | 'dark';
  /** States of one time-based interaction, shown as a sequence. */
  frames?: string[];
  /** Show a legible detail with the whole board inset; value is the object-position of the detail. */
  detail?: string;
  /** Crop for a feature figure. */
  focus?: string;
};
export type WorkGalleryGroup = { heading: string; columns?: 2 | 3; presentation?: 'scroll' | 'sequence' | 'feature'; bleed?: boolean; figures: WorkFigure[] };

export type WorkProject = {
  slug: string;
  name: string;
  title: string;
  summary: string;
  credit: string;
  type: string;
  period: string;
  role: string;
  needs: WorkNeed[];
  visual: 'image' | 'postnl' | 'pathology';
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageFit?: 'contain';
  imageTone?: 'dark';
  cover?: { src: string; alt: string; width: number; height: number; position?: string };
  gallery?: WorkGalleryGroup[];
  alt?: string;
  caption: string;
  question: string;
  intervention: string;
  outcome: string;
  result: string;
  outputs: string[];
  cta: string;
  sources: { label: string; url: string }[];
  related: string[];
  quote?: { text: string; by: string; url: string };
  video?: string;
};

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: 'ai-interaction-atlas', result: 'Developed an open interaction framework and a working canvas for mapping AI experiences.', name: 'AI Interaction Atlas & Studio',
    title: "Inventing a language for designing intelligent systems.",
    summary: "We developed an open interaction framework and working canvas to help teams understand, communicate and explore how people and AI systems work together.",
    credit: 'AI Interaction Atlas & Studio · Open framework and software by quietloudlab', type: 'Framework & working software', period: '2026',
    role: 'Framework creation, interaction design & development', needs: ['product', 'experience', 'team'],
    visual: 'image', image: '/images/atlas/atlas_preview.webp', imageWidth: 5783, imageHeight: 3629, alt: 'A human–AI system mapped in AI Interaction Studio',
    cover: { src: '/images/covers/atlas.webp', width: 1800, height: 1087, alt: 'Connected human, system and data nodes in AI Interaction Studio' },
    caption: 'AI Interaction Studio: a canvas for mapping the people, software, data and constraints behind an experience.',
    gallery: [
      {
        "heading": "Inside the Atlas and Studio",
    "presentation": "scroll",
        "columns": 3,
        "figures": [
          {
            "src": "/images/atlas/ai-patterns.webp",
            "alt": "The AI Patterns page of the AI Interaction Atlas, with layer filters and pattern cards such as Detect and Extract.",
            "caption": "AI patterns in the Atlas, filtered by layer: inbound (sensing), internal (reasoning), outbound (expressing) and interactive (acting).",
            "width": 2200,
            "height": 2200,
            "layout": "half",
            "tone": "dark"
          },
          {
            "src": "/images/studio/node-detail.webp",
            "alt": "A Retrieve Relevant Context node in AI Interaction Studio, linked to List and Document outputs, beside a summary panel with design insights.",
            "caption": "In Studio, a retrieval step connected to the data it produces, with a summary panel for examining the decision.",
            "width": 1000,
            "height": 1000,
            "layout": "half",
            "tone": "dark"
          },
          {
            "src": "/images/studio/dream-journal-map.webp",
            "alt": "A dream-journal experience mapped in AI Interaction Studio, linking a dream entry to voice input, speech-to-text and a journal-writing step.",
            "caption": "An example board: a dream-journal capture flow mapped in Studio, with voice input, speech recognition and a written alternative.",
            "width": 1536,
            "height": 1536,
            "layout": "half",
            "tone": "dark"
          }
        ]
      }
    ],
    question: "How can a team design an AI experience when everyone describes the system differently?",
    intervention: "AI experiences are usually described through a single interface, a model’s capabilities or a familiar pattern such as a chat window. Each view leaves something out. A decision about an AI feature is also a decision about what a person does, what the model is asked to do, what the surrounding system handles, what information moves between them and which constraints apply. Without shared terms for those parts, designers, engineers and stakeholders describe the same system in incompatible ways.",
    outcome: "The framework and working tool are published for people to use in their own projects. You can map the structure of an AI experience, examine it with your team and explore how it could work differently.",
    outputs: ['Open interaction taxonomy', 'System-mapping canvas', 'Example boards & reusable vocabulary'],
    cta: 'Develop a specialized tool',
    sources: [
      { label: 'Try Studio', url: 'https://studio.ai-interaction.com' },
      { label: 'Explore the Atlas', url: 'https://ai-interaction.com' },
      { label: 'Open framework & source', url: 'https://github.com/quietloudlab/ai-interaction-atlas' },
    ],
    related: ['collaboration-canvas', 'postnl'],
  },
  {
    slug: 'sugar-creek', result: 'Research and dashboard design for an IBM and Bosch project that saved the brewery more than $10,000 a month.', name: 'Sugar Creek Brewing',
    title: "Turning machine perception into human understanding.",
    summary: "At IBM, I led on-site research and dashboard design to connect bottling data to decisions the brewing team needed to make.",
    credit: 'Sugar Creek Brewing · With Bosch', type: 'Operational research & interface design', period: '2018',
    role: 'Lead UX/UI design, on-site research & development handoff', needs: ['experience', 'direction'],
    visual: 'image', image: '/images/hwh/validate2.webp', imageWidth: 2048, imageHeight: 1138, alt: 'Sugar Creek’s bottling equipment beside the process dashboard',
    caption: 'The bottling line and process dashboard at Sugar Creek.',
    gallery: [
      {
        "heading": "Interface details",
        "figures": [
          {
            "src": "/images/sugar-creek/ui-elements.webp",
            "alt": "Dashboard screens for Sugar Creek shown in perspective, with bottling-line charts, tank readings and production figures.",
            "caption": "Dashboard screens and components.",
            "width": 1920,
            "height": 1032,
            "layout": "full",
            "tone": "dark"
          }
        ]
      }
    ],
    question: 'Where was beer being lost during bottling, and what information would help the brewery act on it?',
    intervention: "The wider IBM and Bosch project collected data from the bottling line. Recording a process is not the same as helping the people responsible for it understand what is happening. I observed the bottling process and interviewed the brewing team to learn which decisions they made during a run and what they could not yet see. I then worked with the lead developer on dashboard concepts and reviewed them with the brewery before the development handoff.",
    outcome: 'After the project, the brewery reported saving more than $10,000 a month. My research and dashboard design were part of the IBM and Bosch work that found the losses.',
    outputs: ['Bottling workflow research', 'Operational data visualizations', 'Dashboard design & handoff'],
    cta: 'Explore an operational problem',
    sources: [
      { label: 'Read the full design case', url: 'https://www.bah.design/sugar-creek' },
      { label: 'Read the client’s account', url: 'https://www.bosch-softwaretechnologies.com/en/explore-and-experience/ai-and-iot-help-perfect-sugar-creeks-brew/' },
    ],
    quote: { text: 'saved us more than $10,000 per month', by: 'Joe Vogelbacher, Sugar Creek Brewing · On the IBM/Bosch project', url: 'https://www.bosch-softwaretechnologies.com/en/explore-and-experience/ai-and-iot-help-perfect-sugar-creeks-brew/' },
    related: ['pathology', 'ai-interaction-atlas'],
  },
  {
    slug: 'lore', result: 'Delivered a product model, interactive Figma prototype and design handoff.', name: 'Lore', title: "Designing a new way to remember together.",
    summary: "We worked with Lore’s founder to explore how personal photographs could become shared memories, developing a product model, participation rules and an interactive prototype.",
    credit: 'Commissioned product design for Lore', type: 'Product discovery & prototype', period: '2025',
    role: 'Research, product definition, information architecture & experience design', needs: ['product', 'experience'],
    visual: 'image', image: '/images/lore/opening-and-import.webp', imageWidth: 3290, imageHeight: 1802, imageFit: 'contain', imageTone: 'dark',
    cover: { src: '/images/covers/lore.webp', width: 1460, height: 840, position: '50% 88%', alt: 'Lore’s globe, with friends’ memories gathered where they happened' },
    alt: 'Four Lore prototype screens: three onboarding screens reading “Your photos tell a story”, “But not the whole story” and “They capture what the story looks like”, and a screen importing photos onto a globe.',
    caption: 'Onboarding and photo import in the Lore prototype.',
    gallery: [
  {
    "heading": "Research & framing",
    "figures": [
      {
        "src": "/images/lore/problem-frame.webp",
        "alt": "Diagram framing the problem behind Lore: digital overload, flat interfaces, lost stories, social emptiness and search difficulty, leading to “the return of meaningful, shared storytelling”.",
        "caption": "The problem frame that opened the project.",
        "width": 3497,
        "height": 1042,
        "layout": "full",
        "tone": "light"
      },
      {
        "src": "/images/lore/personas.webp",
        "alt": "Three personas: the Memory Keeper, the Experience Collector and the Relationship Anchor, each with a one-paragraph need.",
        "caption": "Three personas from the strategy work.",
        "width": 2880,
        "height": 1620,
        "layout": "wide",
        "tone": "dark"
      },
      {
        "src": "/images/lore/mental-spaces.webp",
            "detail": "146%",
        "alt": "Synthesis board of sticky notes grouped under three mental spaces: in-the-moment capture and collect, meaning-making and storytelling, and long-term memory work.",
        "caption": "Research synthesis: three mental spaces people move through with their memories.",
        "width": 2400,
        "height": 2282,
        "layout": "narrow",
        "tone": "light"
      }
    ]
  },
  {
    "heading": "Product structure",
    "figures": [
      {
        "src": "/images/lore/prototype-anchors.webp",
        "alt": "Prototype anchors: rekindle the feeling of rediscovering a long-forgotten memory, encourage friends to add context to shared photos and memories, and recreate the “sitting around after dinner” moment, with lists of user needs and product requirements.",
        "caption": "Prototype anchors: three experiential goals, each translated into user needs and product requirements.",
        "width": 2880,
        "height": 1620,
        "layout": "wide",
        "tone": "dark"
      },
      {
        "src": "/images/lore/content-hierarchy.webp",
        "alt": "Content hierarchy shown as nested panels: the Global Library contains Memories, and each Memory contains Lore.",
        "caption": "The content hierarchy: a personal Library contains Memories, and each Memory gathers the Lore people add around it.",
        "width": 2880,
        "height": 1620,
        "layout": "narrow",
        "tone": "dark"
      },
      {
        "src": "/images/lore/ia-global-library.webp",
        "alt": "Information architecture of the Global Library: Explore, Memories, Activity and Search, each with its components.",
        "caption": "Information architecture: the Global Library.",
        "width": 2880,
        "height": 1620,
        "layout": "half",
        "tone": "dark"
      },
      {
        "src": "/images/lore/ia-memory.webp",
        "alt": "Information architecture of a Memory: add Lore, memory details and the memory canvas, each with its components.",
        "caption": "Information architecture: a Memory.",
        "width": 2880,
        "height": 1620,
        "layout": "half",
        "tone": "dark"
      },
      {
        "src": "/images/lore/action-mapping.webp",
            "detail": "247%",
        "alt": "Board of sticky notes in five columns: input content, output content, user actions, AI actions and system actions.",
        "caption": "Action mapping: what the product takes in and produces, and which actions belong to people, to AI and to the wider system.",
        "width": 4956,
        "height": 1516,
        "layout": "full",
        "tone": "light"
      }
    ]
  },
  {
    "heading": "The experience",
    "figures": [
      {
        "src": "/images/lore/import-sequence.webp",
        "alt": "Five screens of the import flow: importing photos, finding your adventures, recognizing friendships, understanding your moments, and a summary reading “322 memories across 8 countries”.",
        "caption": "Prototype import sequence: showing how photo organization would be explained.",
        "frames": [1, 2, 3, 4, 5].map(n => `/images/lore/import/${n}.webp`),
            "width": 3712,
        "height": 1647,
        "layout": "full",
        "tone": "dark"
      },
      {
        "src": "/images/lore/screens-explore.webp",
        "alt": "Three phone screens: the Explore globe with a memory card, the Library of core memories, and the Activity feed.",
        "caption": "Explore, Library and Activity.",
        "width": 2880,
        "height": 1620,
        "layout": "wide",
        "tone": "dark"
      },
      {
        "src": "/images/lore/screens-memory.webp",
        "alt": "Three phone screens: a memory canvas for a long weekend in New York, the Lore opening screen, and a photo detail with comments.",
        "caption": "Memory canvas, opening screen and photo detail.",
        "width": 2880,
        "height": 1620,
        "layout": "narrow",
        "tone": "dark"
      }
    ]
  },
  {
    "heading": "Interface & details",
    "presentation": "scroll",
    "figures": [
      {
        "src": "/images/lore/design-system.webp",
        "alt": "Design system board: Caveat Bold and SF Pro type, buttons, icons, memory cards, stickers and the globe.",
        "caption": "Design system: type, components and memory elements.",
        "width": 2880,
        "height": 1620,
        "layout": "full",
        "tone": "dark"
      },
      {
        "src": "/images/lore/globe.webp",
        "alt": "The globe with clusters of memory photos pinned across North America, beside a short description.",
        "caption": "The globe: where memories sit in the world.",
        "width": 2880,
        "height": 1620,
        "layout": "third",
        "tone": "dark"
      },
      {
        "src": "/images/lore/memory-cards.webp",
        "alt": "Three memory cards: New York Trip, Summer BBQs with the Gang, and The Kids First Bikes.",
        "caption": "Memory cards.",
        "width": 2880,
        "height": 1620,
        "layout": "third",
        "tone": "dark"
      },
      {
        "src": "/images/lore/lore-elements.webp",
        "alt": "Elements that make up Lore around a memory: photos, weather, date, location, audio clip, prompt and map.",
        "caption": "Lore: the context collected around a memory.",
        "width": 2880,
        "height": 1620,
        "layout": "third",
        "tone": "dark"
      },
      {
        "src": "/images/lore/light-dark-screens.webp",
        "alt": "The memory canvas on two phones, in light and dark themes.",
        "caption": "Light and dark themes.",
        "width": 2880,
        "height": 1620,
        "layout": "wide",
        "tone": "dark"
      },
      {
        "src": "/images/lore/light-dark-details.webp",
        "alt": "Close-ups of the search sheet in light theme and the contributors list in dark theme.",
        "caption": "Search and contributors, in detail.",
        "width": 2880,
        "height": 1620,
        "layout": "narrow",
        "tone": "dark"
      }
    ]
  }
],
    question: 'How do personal photos become shared memories without losing the context of who is part of each story?',
    intervention: "Photo libraries are good at retrieval: search for a place or a date and the pictures appear. What they lose is the story around a picture: who was there, what happened just before, why it mattered. Working with the founder and a product collaborator, we treated the opportunity as rediscovery rather than retrieval. Three prototype anchors set the experiential goals: rekindle the feeling of finding a long-forgotten memory, encourage friends to add context to shared photos, and recreate the conversation that happens when old pictures come out after dinner. Each anchor became a set of user needs and product requirements.",
    outcome: 'In a formative walkthrough, one participant read adding someone as tagging them, rather than inviting them into a shared space. The handoff gave the team a concrete experience and specific questions to carry into further development.',
    outputs: ['Library–Memory–Lore product model', 'Social participation & onboarding flows', 'Interactive prototype & design handoff'],
    cta: 'Explore a new product possibility', sources: [], related: ['otherside-journal', 'collaboration-canvas'],
  },
  {
    slug: 'collaboration-canvas', result: 'An AI-enabled whiteboard used in IBM co-creation workshops, designed so people can see which ideas came from AI.', name: 'Collaboration Canvas', title: "Designing AI as a participant in collective creativity.",
    summary: "At IBM, I investigated how AI could contribute to collaborative thinking while keeping people in control of the creative process.",
    credit: 'Collaboration Canvas · With IBM Research', type: 'Research-led interaction design', period: '2022',
    role: 'Lead design & iterative workshop research', needs: ['experience', 'product'],
    visual: 'image', image: '/images/work/collaboration-canvas.webp', alt: 'The Collaboration Canvas prototype showing AI-labelled sticky notes selected for clustering',
    caption: 'Clustering ideas in the Collaboration Canvas prototype.',
    question: 'How can AI contribute to group thinking while people stay in charge of the ideas?',
    intervention: "An AI-enabled whiteboard changes more than the supply of ideas. It changes who starts a thought, how people build on one another’s contributions and who is understood to have authored what. Working with IBM Research, I tested successive prototypes in workshops, recording participants’ expectations, misalignments, discoveries and feedback. Rather than prompting the AI from a blank box, people select and cluster notes already on the board, so the AI works with what the group has made.",
    outcome: "The collaborative whiteboard was used in IBM co-creation workshops. Through the research, we learned to give people room to explore while providing guidance and making the source of each contribution visible.",
    outputs: ['Workshop-tested prototypes', 'Human/AI attribution patterns', 'Revised canvas interaction design'],
    cta: 'Explore new human–AI interactions',
    sources: [
      { label: 'Read the full design case', url: 'https://www.bah.design/collab-canvas' },
      { label: 'Read the CHAI-DT paper', url: 'https://arxiv.org/abs/2305.03852' },
    ],
    video: '/images/work/canvas-clustering.mp4', related: ['designing-with-futures', 'ai-interaction-atlas'],
  },
  {
    slug: 'the-bridge', result: 'A live directory connecting certified small businesses with buyers across 16 North Central Texas counties, without ranking anyone.', name: 'The Bridge',
    title: 'Helping businesses get found without deciding who wins.',
    summary: 'The Bridge connects certified small businesses with the buyers looking for them. We designed and built a platform where AI helps people find each other, and people make every decision that follows.',
    credit: 'quietloudlab, with CrossRoads IT Group · For the North Central Texas Regional Certification Agency (NCTRCA)', type: 'Product design & development', period: '2026 · Live',
    role: 'Workshop design & facilitation, product & interaction design, lead development', needs: ['product', 'experience'],
    visual: 'image', image: '/images/bridge/homepage.webp', imageWidth: 2400, imageHeight: 1252, alt: 'The Bridge homepage: “Where opportunity meets enterprise” and a plain-language search field over a lit bridge and the Dallas skyline at dusk',
    cover: { src: '/images/covers/bridge.webp', width: 1800, height: 1251, alt: 'The Bridge homepage: “Where opportunity meets enterprise” above a plain-language search field' },
    caption: 'The homepage as we designed it. The live version has since changed.',
    question: 'How can AI help a buyer find the right business without quietly choosing one for them?',
    intervention: 'NCTRCA certifies small businesses across North Central Texas. Certification establishes that a business qualifies, but it doesn’t help a buyer discover it. I planned and facilitated working sessions with NCTRCA’s staff, prime contractors and business owners to understand how the two sides find each other today. I then mapped a journey for each group, prototyped the whole platform in low fidelity, and led its design and development.',
    outcome: 'The Bridge is live, with profiles, natural-language search, connection requests, a cited question-and-answer assistant and tools for NCTRCA’s staff.',
    outputs: ['Discovery workshops & user journeys', 'Interaction design & design system', 'Production web platform', 'Natural-language search & cited assistant', 'Administration tools for NCTRCA staff'],
    cta: 'Design a product people on every side can trust', sources: [{ label: 'Visit The Bridge', url: 'https://bridge.nctrca.org' }], related: ['ai-interaction-atlas', 'lore'],
  },
  {
    slug: 'postnl', result: 'Mapped workflow friction and selected AI opportunities and next steps with the team.', name: 'PostNL', title: "Exploring what AI could enable a design team to do.",
    summary: "We combined a masterclass and applied workshop to investigate how AI could support the everyday work of PostNL’s service-design team.",
    credit: 'quietloudlab · For PostNL', type: 'Team learning & workflow discovery', period: 'September 2026',
    role: 'Program co-design and masterclass, with Matthijs Zwinderman.', needs: ['direction', 'team'],
    visual: 'postnl', caption: 'The workshop approach: start with the work, locate friction, identify a useful AI role, and choose a next step.',
    gallery: [
      {
        "heading": "Canvases from the workshop",
        "bleed": false,
        "figures": [
          {
            "src": "/images/postnl/contextual-swim-lanes.webp",
            "alt": "Blank Contextual Swim Lanes canvas with six columns: goals, snapshot moments, pains and frustrations, needs, core AI enablements and ideal future state.",
            "caption": "Contextual Swim Lanes: a canvas from the AI as a Design Material workshop.",
            "width": 2000,
            "height": 1125,
            "layout": "half",
            "tone": "light"
          },
          {
            "src": "/images/postnl/action-banks.webp",
            "alt": "Blank Action Banks canvas with three columns: human actions, AI actions and system actions.",
            "caption": "Action Banks: separating what people, AI and the wider system each do.",
            "width": 2000,
            "height": 1125,
            "layout": "half",
            "tone": "light"
          }
        ]
      }
    ],
    question: 'What could AI enable a service-design team to do within the work it already does?',
    intervention: "Rather than beginning with a specific AI feature or tool, the engagement began with the team’s existing practice. With Matthijs Zwinderman, we designed a remote masterclass and an applied workshop, which Matthijs facilitated on site. Participants mapped their tasks and information flows, then used the Atlas as a shared language to connect each human activity to an AI capability, the information it would need and the constraints that would shape it.",
    outcome: "The team identified opportunities around fragmented knowledge, analysis bottlenecks, demonstrating value and slow learning loops. The maps and selected next steps gave them a basis for planning further experiments.",
    outputs: ['Shared language for AI capabilities', 'Workflow & information-flow mapping', 'Opportunity selection & next steps'],
    cta: "Explore opportunities in your team’s work", sources: [], related: ['ai-interaction-atlas', 'pathology'],
  },
  {
    slug: 'pathology', result: 'A shared workflow map and four intervention opportunities, defined with pathology, billing and leadership.', name: 'Pathology workflow', title: "Looking upstream of a pathology workflow problem.",
    summary: "At IBM, I brought pathology, billing and leadership together to investigate the information gaps behind incomplete reports and repeated corrections.",
    credit: 'Pathology workflow · Client confidential', type: 'Workflow discovery & AI opportunity strategy', period: '2024',
    role: 'Designed and led the workshop that identified four interventions.', needs: ['direction', 'team'],
    visual: 'pathology', caption: 'Four opportunities identified across the workflow.',
    question: 'What creates billing problems before a case ever reaches the billing team?',
    intervention: "Billing saw the symptom: incomplete reports and repeated corrections. Its causes could sit anywhere along a case’s path. I designed and facilitated a five-hour workshop with pathology, billing and leadership. Together, we traced information through the workflow across professional boundaries and identified four places where targeted assistance could help the people doing the work.",
    outcome: 'The group developed a shared problem model and concrete opportunities: checking missing order data, flagging lab preparation needs, supporting report coding and reviewing submissions.',
    outputs: ['Cross-functional workflow map', 'Four information breakdowns', 'Targeted intervention opportunities'],
    cta: 'Find the right intervention', sources: [], related: ['sugar-creek', 'postnl'],
  },
  {
    slug: 'designing-with-futures', result: 'Participants built timelines connecting fictional futures to decisions in the present.', name: 'Designing with Futures', title: "Designing tools for collective imagination.",
    summary: "We used fictional evidence from DFW in 2033 to help participants explore unfamiliar futures and the decisions that could bring them about.",
    credit: 'Designing with Futures · A quietloudlab workshop', type: 'Speculative-design workshop', period: '2026',
    role: 'Workshop creation, design fiction & facilitation', needs: ['direction', 'team'],
    visual: 'image', image: '/images/futures-workshop/artifact-sensor-tree.webp', imageWidth: 596, imageHeight: 811, alt: 'Fictional evidence for a workshop: a tree integrated with municipal sensors in DFW, 2033',
    cover: { src: '/images/covers/futures.webp', width: 1840, height: 961, alt: 'Participants working in groups with the fictional evidence' },
    caption: 'A municipal sensor tree: fictional evidence from DFW, 2033, created for the Designing with Futures workshop with IxDF Dallas.',
    question: 'What would have to change for an unfamiliar scene from 2033 to feel ordinary?',
    intervention: "We made fictional photographs, field notes and a public hearing set in DFW in 2033: artifacts participants could investigate rather than a story they were told. A future that arrives as evidence invites the questions people ask of real evidence. What am I looking at? What does it imply? What had to happen for this to exist?",
    outcome: 'Six groups each built a timeline from 2026 to 2033, then combined them into one shared record.',
    outputs: ['Speculative scenes & field notes', 'Observation & interpretation exercises', 'Participant-built timelines'],
    cta: 'Explore possible futures',
    sources: [{ label: 'Explore the workshop', url: '/speaking/designing-with-futures' }],
    related: ['collaboration-canvas', 'postnl'],
  },  {
    slug: 'otherside-journal', result: 'An iOS dream journal designed and built independently, with on-device assistance that leaves interpretation to the dreamer. In development; not yet released.', name: 'Otherside Journal',
    title: "Supporting reflection without delegating interpretation.",
    summary: "Otherside Journal is a private dream journal exploring how intelligent technology can help people notice, organize and reflect on their experiences without deciding what those experiences mean.",
    credit: 'Otherside Journal · Independent research & product development by quietloudlab', type: 'Independent research & product development', period: '2024–present · In development',
    role: 'Research, product & interaction design, iOS development', needs: ['product', 'experience'],
    visual: 'image', image: '/images/otherside/otherside-hero.webp', imageWidth: 3290, imageHeight: 1802, imageFit: 'contain', imageTone: 'dark',
    cover: { src: '/images/covers/otherside.webp', width: 860, height: 870, position: '50% 40%', alt: 'The Reflect sheet asking “What was different about the house this time?”' },
    alt: 'Three Otherside Journal screens: the home screen with recurring symbols and people, the history of the symbol water, and the Reflect sheet with an answered question.',
    caption: 'Home, an element’s history and the Reflect sheet in the current development build. All screens show a synthetic test journal.',
    gallery: [
      { heading: 'Capture at the edge of sleep', columns: 3, figures: [
          { src: '/images/otherside/first-morning.webp', width: 900, height: 1948, layout: 'third', tone: 'dark',
            alt: 'An empty Otherside home screen asking “What stayed with you?” with three actions: Record a dream, Write a fragment and Bring a journal in.',
            caption: 'A first morning: the home screen offers capture directly, before any setup.' },
          { src: '/images/otherside/capture-chooser.webp', width: 900, height: 1948, layout: 'third', tone: 'dark',
            alt: 'The capture chooser with two large buttons, Speak and Write, at the bottom of a dark screen.',
            caption: 'Speak or write. A default in Settings can skip this choice entirely.' },
          { src: '/images/otherside/voice-listening.webp', width: 900, height: 1948, layout: 'third', tone: 'dark',
            alt: 'The voice capture screen: almost entirely dark, with the single word “Listening.”',
            caption: 'Voice capture stays dim. The whole screen is the stop target.' },
      ] },
      { heading: 'Keeping the original words', columns: 3, figures: [
          { src: '/images/otherside/typed-entry.webp', width: 900, height: 1948, layout: 'third', tone: 'dark',
            alt: 'A saved dream titled with its own first sentence, marked December 7, 2026 · typed.',
            caption: 'A saved entry carries its provenance: captured by voice or typing, or imported.' },
          { src: '/images/otherside/original-words.webp', width: 900, height: 1948, layout: 'third', tone: 'dark',
            alt: 'Home screen guidance reading “Your words are here. Otherside keeps your original words.”',
            caption: 'After the first save, a short explanation of what stays original and what the device suggests.' },
          { src: '/images/otherside/import-review.webp', width: 900, height: 1948, layout: 'third', tone: 'dark',
            alt: 'The import review screen, “Bring a journal in”, listing two dated entries with toggles and “Read full entry” links.',
            caption: 'Importing an existing journal: every candidate entry can be read in full and kept or left out before anything is saved.' },
      ] },
      { heading: 'Noticing what recurs', columns: 3, figures: [
          { src: '/images/otherside/home.webp', width: 900, height: 1948, layout: 'third', tone: 'dark',
            alt: 'The Otherside home screen with 29 dream entries and recurring symbols, people and places, each with a count.',
            caption: 'Home: recurring symbols, people and places, each with a statement the record can confirm.' },
          { src: '/images/otherside/archive.webp', width: 900, height: 1948, layout: 'third', tone: 'dark',
            alt: 'The Dream Archive, with dated entries and element chips such as a door, keys and the childhood home.',
            caption: 'The archive: each dream wears its elements as chips.' },
          { src: '/images/otherside/element-history.webp', width: 900, height: 1948, layout: 'third', tone: 'dark',
            alt: 'The history of the symbol water: recorded in 8 dreams, first and most recent dates, a monthly chart and connections.',
            caption: 'An element’s history: counts, dates and connections, with no interpretation of what the element means.' },
      ] },
      { heading: 'A question, not an interpretation', columns: 3, figures: [
          { src: '/images/otherside/question.webp', width: 900, height: 1948, layout: 'third', tone: 'dark',
            alt: 'The Reflect sheet over a dream, showing the question “What was different about the house this time?” and an empty answer field.',
            caption: 'The Reflect sheet: one open question about this dream.' },
          { src: '/images/otherside/answered.webp', width: 900, height: 1948, layout: 'third', tone: 'dark',
            alt: 'The same question with the answer “I remember the shape of the doorway.”',
            caption: 'An answer stays with the dream as the dreamer’s reflection.' },
          { src: '/images/otherside/reflect-elements.webp', width: 900, height: 1948, layout: 'third', tone: 'dark',
            alt: 'The Reflect sheet with Ask me a question and editable sections for symbols, people and places.',
            caption: 'Elements stay editable in place. The dreamer’s corrections are final.' },
      ] },
      { heading: 'Privacy as part of the product', columns: 3, figures: [
          { src: '/images/otherside/privacy.webp', width: 900, height: 1948, layout: 'half', tone: 'dark',
            alt: 'The privacy screen, “How this stays yours”, describing on-device storage, on-device models, no servers, accounts or analytics, and erasure.',
            caption: 'The privacy screen states plainly what happens to the journal in the current build.' },
          { src: '/images/otherside/export.webp', width: 900, height: 1948, layout: 'half', tone: 'dark',
            alt: 'The export screen, “Take everything out”, offering the journal as JSON, Markdown or PDF.',
            caption: 'Export: the whole journal, including original text where a dream was edited.' },
      ] },
    ],
    question: 'How can computational assistance expand our capacity for introspection without performing introspection on our behalf?',
    intervention: "Dream journaling makes a broader problem unusually clear. Recall is fragile, the material is personal, and what a dream means belongs to the person who had it. Otherside is our investigation of when computational assistance is valuable and when it displaces an activity that is itself meaningful. Its working hypothesis is that software can help people capture an experience, recognize what recurs and explore connections, while leaving interpretation to the individual.",
    outcome: 'A working iOS application in active development, verified through automated tests, simulator audits and testing on the developer’s own iPhone. It has not been released or evaluated with people outside the project.',
    outputs: ['Interaction model & product specification', 'Working iOS application (in development)', 'Verification record & prepared usability study'],
    cta: 'Investigate a difficult interaction problem', sources: [], related: ['lore', 'ai-interaction-atlas'],
  },
];

export const WORK_ARCHIVE = [
  { name: 'UXLx', detail: 'AI interaction workshop & “The Wobbly Chair” talk', year: '2026', href: 'https://ux-lx.com/articles/uxlx-2026-wrap-up-talks-day-notes' },
  { name: 'Ambition Empower', detail: 'Designing for AI · Domain leader & learning program', year: '2026', href: 'https://ambitiongrp.com/empower/' },
  { name: 'UX STRAT', detail: 'Professional learning & design workshops', year: '2024', href: 'https://dev.uxstrat.com/usa/program' },
];

export type ResearchTrack = { id: string; name: string; question: string; detail: string; projects: string[] };

// Research tracks connect independent research to commissioned and prior work.
// Each case study links back to the tracks that list it.
export const RESEARCH_TRACKS: ResearchTrack[] = [
  { id: 'legible-systems', name: 'Legible systems', question: 'How can people understand and meaningfully influence the intelligent systems they rely on?', detail: 'We explore ways to make a system’s behavior, assumptions and responsibilities visible to the people working with it.', projects: ['ai-interaction-atlas', 'the-bridge', 'sugar-creek', 'pathology'] },
  { id: 'human-ai-co-creativity', name: 'Human–AI co-creativity', question: 'How can intelligent systems expand creative capabilities while preserving human judgment, authorship and control?', detail: 'We investigate how people explore, contribute and make decisions together when computational systems become part of the process.', projects: ['collaboration-canvas', 'ai-interaction-atlas'] },
  { id: 'collective-intelligence', name: 'Collective intelligence & co-creation', question: 'How can technology expand what groups are capable of understanding and creating together?', detail: 'We explore how groups combine knowledge, negotiate differences and create together, and how technology can support that process without flattening individual perspectives.', projects: ['designing-with-futures', 'collaboration-canvas', 'lore'] },
  { id: 'tools-for-thoughtful-work', name: 'Tools for thoughtful work', question: 'What new ways of thinking, learning and reflecting could technology make possible?', detail: 'We make tools and prototypes to investigate how technology can support attention, interpretation and shared understanding.', projects: ['otherside-journal', 'lore', 'postnl'] },
];
