export type WorkNeed = 'all' | 'product' | 'experience' | 'direction' | 'team';

export const WORK_FILTERS: { id: WorkNeed; label: string; prompt: string }[] = [
  { id: 'all', label: 'All work', prompt: 'What are you working through?' },
  { id: 'product', label: 'Shape a product', prompt: "Explore how research and prototyping can help you develop a product idea." },
  { id: 'experience', label: 'Improve an experience', prompt: "Explore how we design systems around the people who use them." },
  { id: 'direction', label: 'Find a direction', prompt: "Explore how we investigate problems and identify opportunities." },
  { id: 'team', label: 'Build team capability', prompt: "Explore how we help teams learn and work together." },
];

export type WorkFigure = {
  src: string; alt: string; caption: string;
  width: number; height: number;
  layout?: 'half' | 'full' | 'strip' | 'wide' | 'narrow' | 'third' | 'inset';
  tone?: 'light' | 'dark';
};
export type WorkGalleryGroup = { heading: string; columns?: 2 | 3; presentation?: 'scroll'; figures: WorkFigure[] };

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
    title: "Mapping how people and AI work together.",
    summary: "We developed an open design language and a working canvas to help teams understand and design AI experiences.",
    credit: 'AI Interaction Atlas & Studio · Open framework and software by quietloudlab', type: 'Framework & working software', period: '2026',
    role: 'Framework creation, interaction design & development', needs: ['product', 'experience', 'team'],
    visual: 'image', image: '/images/atlas/atlas_preview.webp', imageWidth: 5783, imageHeight: 3629, alt: 'A human–AI system mapped in AI Interaction Studio',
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
            "caption": "AI Patterns in the Atlas: cognitive capabilities and machine-learning tasks, filtered by layer.",
            "width": 2200,
            "height": 2200,
            "layout": "half",
            "tone": "dark"
          },
          {
            "src": "/images/studio/node-detail.webp",
            "alt": "A Retrieve Relevant Context node in AI Interaction Studio, linked to List and Document outputs, beside a summary panel with design insights.",
            "caption": "A node and its summary panel in Studio.",
            "width": 1000,
            "height": 1000,
            "layout": "half",
            "tone": "dark"
          },
          {
            "src": "/images/studio/dream-journal-map.webp",
            "alt": "A dream-journal experience mapped in AI Interaction Studio, linking a dream entry to voice input, speech-to-text and a journal-writing step.",
            "caption": "A dream-journal experience mapped in Studio.",
            "width": 1536,
            "height": 1536,
            "layout": "half",
            "tone": "dark"
          }
        ]
      }
    ],
    question: "How can we help a team understand and design an AI experience when everyone describes the system differently?",
    intervention: "We developed a shared vocabulary for human–AI interaction, published it as an open framework and reusable package, then designed and built Studio around it. The canvas connects human actions, AI capabilities, data and system conditions in a map people can examine together.",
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
    title: "Helping a brewery understand its production losses.",
    summary: "At IBM, I led on-site research and dashboard design to connect bottling data to the decisions the brewing team needed to make.",
    credit: 'Sugar Creek Brewing · With Bosch', type: 'Operational research & interface design', period: '2018',
    role: 'Lead UX/UI design, on-site research & development handoff', needs: ['direction', 'experience'],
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
    question: 'Where was beer being lost during bottling—and what information would help the brewery act?',
    intervention: "I observed the bottling process and interviewed the brewing team, then worked with the lead developer on dashboard concepts. We reviewed the designs with the brewery before the development handoff.",
    outcome: 'After the project, the brewery reported saving more than $10,000 a month. My research and dashboard design were part of the IBM and Bosch work that found the losses.',
    outputs: ['Bottling workflow research', 'Operational data visualizations', 'Dashboard design & handoff'],
    cta: 'Explore an operational problem',
    sources: [
      { label: 'Read the full design case', url: 'https://www.bah.design/sugar-creek' },
      { label: 'Read the client’s account', url: 'https://www.bosch-softwaretechnologies.com/en/explore-and-experience/ai-and-iot-help-perfect-sugar-creeks-brew/' },
    ],
    quote: { text: 'saved us more than $10,000 per month', by: 'Joe Vogelbacher, Sugar Creek Brewing · On the IBM/Bosch project', url: 'https://www.bosch-softwaretechnologies.com/en/explore-and-experience/ai-and-iot-help-perfect-sugar-creeks-brew/' },
    related: ['pathology', 'postnl'],
  },
  {
    slug: 'lore', result: 'Delivered a product model, interactive prototype and design handoff.', name: 'Lore', title: "Turning a shared-memory idea into a testable experience.",
    summary: "A founder needed to make an AI-assisted memory concept tangible before development. We defined its product structure, participation rules and interactive prototype.",
    credit: 'Commissioned product design for Lore', type: 'Product discovery & prototype', period: '2025',
    role: 'Research, product definition, information architecture & experience design', needs: ['product', 'experience'],
    visual: 'image', image: '/images/lore/opening-and-import.webp', imageWidth: 3290, imageHeight: 1802, imageFit: 'contain', imageTone: 'dark',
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
        "caption": "Prototype anchors, user needs and product requirements.",
        "width": 2880,
        "height": 1620,
        "layout": "wide",
        "tone": "dark"
      },
      {
        "src": "/images/lore/content-hierarchy.webp",
        "alt": "Content hierarchy shown as nested panels: the Global Library contains Memories, and each Memory contains Lore.",
        "caption": "Content hierarchy: Library, Memory, Lore.",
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
        "alt": "Board of sticky notes in five columns: input content, output content, user actions, AI actions and system actions.",
        "caption": "Mapping what the product captures and generates, and what people, AI and the system each do.",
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
    intervention: "Working with the founder and a product collaborator, we developed the product’s structure, participation rules, onboarding and core flows. We brought these together in an interactive prototype to explore how the experience would work.",
    outcome: 'In a formative walkthrough, one participant read adding someone as tagging them, rather than inviting them into a shared space. The handoff gave the team a concrete experience and specific questions to carry into further development.',
    outputs: ['Library–Memory–Lore product model', 'Social participation & onboarding flows', 'Interactive prototype & design handoff'],
    cta: 'Explore a product idea', sources: [], related: ['ai-interaction-atlas', 'collaboration-canvas'],
  },
  {
    slug: 'collaboration-canvas', result: 'An AI-enabled whiteboard used in IBM co-creation workshops, designed so people can see which ideas came from AI.', name: 'Collaboration Canvas', title: "Exploring how AI can support creative collaboration.",
    summary: "I led workshop research and interaction design for an AI-enabled whiteboard used in IBM co-creation workshops.",
    credit: 'Collaboration Canvas · With IBM Research', type: 'Research-led interaction design', period: '2022',
    role: 'Lead design & iterative workshop research', needs: ['product', 'experience'],
    visual: 'image', image: '/images/work/collaboration-canvas.webp', alt: 'The Collaboration Canvas prototype showing AI-labelled sticky notes selected for clustering',
    caption: 'Clustering ideas in the Collaboration Canvas prototype.',
    question: 'How can AI contribute to group thinking while people stay in charge of the ideas?',
    intervention: "I tested prototypes in workshops to understand how people wanted to work with AI. We used what we learned to support free-form input, build on existing artifacts and make AI-generated contributions easier to identify.",
    outcome: "The collaborative whiteboard was used in IBM co-creation workshops. Through the research, we learned to give people room to explore while providing guidance and making the source of each contribution visible.",
    outputs: ['Workshop-tested prototypes', 'Human/AI attribution patterns', 'Revised canvas interaction design'],
    cta: 'Improve an AI experience',
    sources: [
      { label: 'Read the full design case', url: 'https://www.bah.design/collab-canvas' },
      { label: 'Read the CHAI-DT paper', url: 'https://arxiv.org/abs/2305.03852' },
    ],
    video: '/images/work/canvas-clustering.mp4', related: ['ai-interaction-atlas', 'lore'],
  },
  {
    slug: 'postnl', result: 'Mapped workflow friction and selected AI opportunities and next steps with the team.', name: 'PostNL', title: "Finding useful AI roles in service-design work.",
    summary: "The service-design team wanted to connect individual experiments with AI to its everyday work. We combined a masterclass and applied workshop to map the work and identify useful opportunities.",
    credit: 'quietloudlab · For PostNL', type: 'Team learning & workflow discovery', period: 'September 2026',
    role: 'Program co-design and masterclass, with Matthijs Zwinderman.', needs: ['direction', 'team'],
    visual: 'postnl', caption: 'The workshop approach: start with the work, locate friction, identify a useful AI role, and choose a next step.',
    gallery: [
      {
        "heading": "Canvases from the workshop",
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
    question: 'How can experiments with AI tools turn into useful opportunities in a service-design team’s everyday work?',
    intervention: "We designed a masterclass and applied workshop around the team’s work. Participants mapped their tasks and information flows, then used the Atlas to explore which AI capabilities could help, what data they would need and what might get in the way.",
    outcome: "The team identified opportunities around fragmented knowledge, analysis bottlenecks, demonstrating value and slow learning loops. The maps and selected next steps gave them a basis for planning further experiments.",
    outputs: ['Shared language for AI capabilities', 'Workflow & information-flow mapping', 'Opportunity selection & next steps'],
    cta: "Explore opportunities in your team’s workflow", sources: [], related: ['ai-interaction-atlas', 'designing-with-futures'],
  },
  {
    slug: 'pathology', result: 'A shared workflow map and four intervention opportunities, defined with pathology, billing and leadership.', name: 'Pathology workflow', title: "Understanding where a pathology workflow breaks down.",
    summary: "At IBM, I brought pathology, billing and leadership together to trace the information gaps behind incomplete reports and repeated corrections.",
    credit: 'Pathology workflow · Client confidential', type: 'Workflow discovery & AI opportunity strategy', period: '2024',
    role: 'Designed and led the workshop that identified four interventions.', needs: ['direction', 'team'],
    visual: 'pathology', caption: 'Four opportunities identified across the workflow.',
    question: 'What creates billing problems before a case ever reaches the billing team?',
    intervention: "I designed and facilitated a five-hour workshop with pathology, billing and leadership. Together, we traced information through the workflow and identified four places where targeted assistance could help the people doing the work.",
    outcome: 'The group developed a shared problem model and concrete opportunities: checking missing order data, flagging lab preparation needs, supporting report coding and reviewing submissions.',
    outputs: ['Cross-functional workflow map', 'Four information breakdowns', 'Targeted intervention opportunities'],
    cta: 'Find the right intervention', sources: [], related: ['sugar-creek', 'postnl'],
  },
  {
    slug: 'designing-with-futures', result: 'Participants built timelines connecting fictional futures to decisions in the present.', name: 'Designing with Futures', title: "Using design fiction to explore future possibilities.",
    summary: "We used fictional evidence from DFW in 2033 to help participants explore possible futures and the decisions that could lead to them.",
    credit: 'Designing with Futures · A quietloudlab workshop', type: 'Speculative-design workshop', period: '2026',
    role: 'Workshop creation, design fiction & facilitation', needs: ['direction', 'team'],
    visual: 'image', image: '/images/futures-workshop/artifact-sensor-tree.webp', imageWidth: 596, imageHeight: 811, alt: 'Fictional evidence for a workshop: a tree integrated with municipal sensors in DFW, 2033',
    caption: 'A municipal sensor tree: fictional evidence from DFW, 2033, created for the Designing with Futures workshop with IxDF Dallas.',
    question: 'What would have to change for an unfamiliar scene from 2033 to feel ordinary?',
    intervention: "We combined future photographs, field notes and a fictional public hearing to give participants a future they could examine together. They separated observation from interpretation, then worked backward to explore how those scenes could come about.",
    outcome: 'Six groups each built a timeline from 2026 to 2033, then combined them into one shared record.',
    outputs: ['Speculative scenes & field notes', 'Observation & interpretation exercises', 'Participant-built timelines'],
    cta: 'Explore possible futures',
    sources: [{ label: 'Explore the workshop', url: '/speaking/designing-with-futures' }],
    related: ['postnl', 'pathology'],
  },
];

export const WORK_ARCHIVE = [
  { name: 'UXLx', detail: 'AI interaction workshop & “The Wobbly Chair” talk', year: '2026', href: 'https://ux-lx.com/articles/uxlx-2026-wrap-up-talks-day-notes' },
  { name: 'Ambition Empower', detail: 'Designing for AI · Domain leader & learning program', year: '2026', href: 'https://ambitiongrp.com/empower/' },
  { name: 'UX STRAT', detail: 'Professional learning & design workshops', year: '2024', href: 'https://dev.uxstrat.com/usa/program' },
];
