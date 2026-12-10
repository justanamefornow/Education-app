import type {
  AgeGroupId,
  KnowledgePillarId,
  KnowledgePillarInfo,
  LessonModule,
  UniversityProgram,
} from '../types';

export const KNOWLEDGE_PILLARS: KnowledgePillarInfo[] = [
  {
    id: 'philosophy-maths-science',
    roman: 'I',
    name: 'Philosophy, Maths & Science',
    shortName: 'Philosophy, Maths & Science',
    summary:
      'Epistemology, formal reasoning, physics, chemistry, ecology, and quantitative laws governing natural systems.',
    facultyName: 'Faculty of Natural Sciences & Logic',
    accentHex: '#0F766E',
    coverImage: '/src/assets/images/edu_chemistry_lab_1796511842311.jpg',
    coverAlt: 'Chemistry laboratory bench with pH water analysis and chemical balance chalkboard',
  },
  {
    id: 'health-psychology',
    roman: 'II',
    name: 'Health & Psychology',
    shortName: 'Health & Psychology',
    summary:
      'Neuroscience, sleep architecture, cognitive resilience, nutrition science, and human mental flourishing.',
    facultyName: 'Faculty of Mind & Human Biology',
    accentHex: '#B45309',
    coverImage: '/src/assets/images/edu_health_neuroscience_1796513993783.jpg',
    coverAlt: 'Glass anatomical brain model and open illustrated neuroanatomy sketchbook on a wooden studio table',
  },
  {
    id: 'politics-law-economics-society',
    roman: 'III',
    name: 'Politics, Law, Economics & Society',
    shortName: 'Politics, Law & Society',
    summary:
      'Constitutional design, game theory, public finance, collective governance, and civic institutions.',
    facultyName: 'School of Governance & Political Economy',
    accentHex: '#C27803',
    coverImage: '/src/assets/images/edu_fellows_seminar_1796511846559.jpg',
    coverAlt: 'National seminar table with policy blueprints, astrolabe, and chalk diagrams',
  },
  {
    id: 'futurism-technology',
    roman: 'IV',
    name: 'Futurism & Technology',
    shortName: 'Futurism & Technology',
    summary:
      'Artificial intelligence, aerospace engineering, robotics, optical instrumentation, and planetary infrastructure.',
    facultyName: 'Institute of Engineering & Computation',
    accentHex: '#0284C7',
    coverImage: '/src/assets/images/edu_systems_lab_1796511845992.jpg',
    coverAlt: 'Applied systems laboratory with optical rail, flow channel, and oscilloscope',
  },
  {
    id: 'communication-design-arts-literature',
    roman: 'V',
    name: 'Communication, Design, Arts & Literature',
    shortName: 'Arts, Design & Literature',
    summary:
      'Civic architecture, acoustic aesthetics, rhetoric, visual storytelling, and cultural craft.',
    facultyName: 'Conservatory of Design, Rhetoric & Arts',
    accentHex: '#059669',
    coverImage: '/src/assets/images/expedition_systems_observatory_1796508354447.jpg',
    coverAlt: 'Architectural brass pendulum and circular gallery hall',
  },
  {
    id: 'history-anthropology',
    roman: 'VI',
    name: 'History & Anthropology',
    shortName: 'History & Anthropology',
    summary:
      'Maritime trade networks, comparative civilizations, material culture, and the long arc of human institutions.',
    facultyName: 'College of Historical & Cultural Inquiry',
    accentHex: '#B91C1C',
    coverImage: '/src/assets/images/edu_history_anthropology_1796513993454.jpg',
    coverAlt: 'Archival display with ancient pottery fragments, brass astrolabe, and maritime parchment map',
  },
  {
    id: 'gen-realities',
    roman: 'VII',
    name: 'Gen Realities',
    shortName: 'Gen Realities',
    summary:
      'Practical adulthood and everyday agency: personal finance, contracts, housing, media literacy, and kitchen science.',
    facultyName: 'Academy of Practical Agency & Life Craft',
    accentHex: '#0D9488',
    coverImage: '/src/assets/images/edu_business_gen_realities_1796513994435.jpg',
    coverAlt: 'Walnut studio desk with urban planning blocks, brass lamp, and architectural ledger',
  },
  {
    id: 'business-commerce',
    roman: 'VIII',
    name: 'Business & Commerce',
    shortName: 'Business & Commerce',
    summary:
      'Supply chains, unit economics, cooperative enterprise, capital allocation, and ethical market building.',
    facultyName: 'School of Enterprise & Commerce',
    accentHex: '#D97706',
    coverImage: '/src/assets/images/edu_business_gen_realities_1796513994435.jpg',
    coverAlt: 'Executive wooden studio desk with architectural scale blocks and ledger',
  },
];

export const PILLAR_MAP: Record<KnowledgePillarId, KnowledgePillarInfo> =
  KNOWLEDGE_PILLARS.reduce((acc, p) => {
    acc[p.id] = p;
    return acc;
  }, {} as Record<KnowledgePillarId, KnowledgePillarInfo>);

const ALL_AGES: AgeGroupId[] = [
  'ages-5-7',
  'ages-8-10',
  'ages-11-13',
  'ages-14-16',
  'ages-17-19',
];

/**
 * Four additional prestigious university-caliber modules ensuring every single one
 * of the 8 overarching Knowledge Pillars is richly represented with custom photography.
 */
export const PILLAR_EXPANSION_LESSONS: LessonModule[] = [
  {
    id: 'les-neuro-sleep',
    title: 'Sleep Architecture, Stress & Neural Plasticity',
    subtitle: 'How circadian clocks, REM consolidation, and cortisol loops physically reshape memory',
    contentType: 'Video Lesson',
    missionId: 'resilient-cities',
    domains: ['systems', 'philosophy'],
    interestTags: ['human-body', 'food-chem', 'clean-planet'],
    relatedLessonIds: ['les-mandatory-systems', 'les-mandatory-evidence', 'les-kitchen-chem'],
    teacherId: 't-vance',
    durationMinutes: 15,
    xpReward: 170,
    cherryReward: 5,
    gemReward: 42,
    difficulty: 'Builder',
    ageGroups: ALL_AGES,
    moods: ['deep-dive', 'quick-spark'],
    utilityStatement:
      'Equips you to protect focus, accelerate deep learning, and regulate stress by understanding the biological mechanics of your own nervous system.',
    utilityLens: {
      see: 'Recognize how late-night blue light and sleep debt degrade judgment before you even feel tired.',
      think: 'Trace the feedback loop between adenosine buildup, slow-wave sleep, and hippocampal memory transfer.',
      build: 'Design a personal 7-day circadian rhythm and deliberate-practice study schedule.',
    },
    simulationKind: 'pollution',
    artworkVariant: 'health-neuro',
    views: 58900,
    chapters: [
      {
        title: 'Why the Brain Cleans Itself Only in Deep Sleep',
        timestamp: '00:00',
        summary: 'During slow-wave sleep, cerebrospinal fluid pulses through neural channels to clear metabolic waste and replay fragile memories.',
        keyTakeaway: 'Sleep is not paused learning—it is the biological save button for every skill you practice.',
      },
      {
        title: 'Cortisol, Focus & Cognitive Recovery Loops',
        timestamp: '07:40',
        summary: 'Short bursts of challenge sharpen neuroplasticity; chronic unbuffered stress shrinks working memory bandwidth.',
        keyTakeaway: 'Alternating focused effort with genuine rest multiplies retention more than marathon cramming.',
      },
    ],
    activeRecall: [
      {
        id: 'ar-neuro-1',
        prompt: 'What happens to newly learned ideas during deep slow-wave and REM sleep?',
        options: [
          'The hippocampus replays neural firing patterns, consolidating them into durable cortical memory',
          'All short-term memories are permanently erased to free disk space',
          'The brain shuts down electrical activity completely',
          'Sleep only repairs muscles and has no effect on learning',
        ],
        correctIndex: 0,
        explanation: 'Sleep actively stabilizes, integrates, and links new concepts with prior knowledge.',
      },
    ],
    spotTestBank: [
      {
        id: 'st-neuro-1',
        prompt: 'Why does spacing study sessions across three days beat cramming the same hours in one night?',
        options: [
          'Intervening sleep cycles and retrieval intervals strengthen synaptic consolidation',
          'Textbooks change wording overnight',
          'Neurons can only fire once per evening',
          'Cramming erases long-term eyesight',
        ],
        correctIndex: 0,
        explanation: 'Spaced retrieval plus sleep consolidation produces vastly higher retention.',
      },
      {
        id: 'st-neuro-2',
        prompt: 'What signal tells the brain’s master circadian clock (SCN) that morning has arrived?',
        options: [
          'Short-wavelength natural daylight hitting specialized retinal ganglion cells',
          'Checking an alarm clock in total darkness',
          'Eating dinner late at night',
          'Ambient room air pressure',
        ],
        correctIndex: 0,
        explanation: 'Morning daylight anchors the circadian pacemaker and sets evening melatonin timing.',
      },
      {
        id: 'st-neuro-3',
        prompt: 'How does chronic sleep deprivation affect risk assessment and decision making?',
        options: [
          'It weakens prefrontal executive control while amplifying impulsive emotional reactivity',
          'It sharpens quantitative calculation accuracy by 20%',
          'It eliminates cognitive biases entirely',
          'It has zero measurable effect below age 30',
        ],
        correctIndex: 0,
        explanation: 'The prefrontal cortex is uniquely sensitive to cumulative sleep debt.',
      },
    ],
  },
  {
    id: 'les-maritime-trade',
    title: 'Monsoon Winds, Astrolabes & Global Trade Routes',
    subtitle: 'How Indian Ocean navigation fused astronomy, law, spices, and cultural exchange',
    contentType: 'Video Lesson',
    missionId: 'ending-poverty',
    domains: ['philosophy', 'economics', 'arts'],
    interestTags: ['history-myths', 'money-fairness', 'space-mars'],
    relatedLessonIds: ['les-microfinance-history', 'les-childrens-share', 'les-mars-edl'],
    teacherId: 't-mensah',
    durationMinutes: 17,
    xpReward: 175,
    cherryReward: 5,
    gemReward: 44,
    difficulty: 'Builder',
    ageGroups: ALL_AGES,
    moods: ['deep-dive', 'quick-spark'],
    utilityStatement:
      'Reveals how geography, celestial math, and cross-cultural trust built the earliest global networks—illuminating why modern supply chains still follow ancient chokepoints.',
    utilityLens: {
      see: 'Read world maps as networks of prevailing winds, straits, and shared ports rather than isolated borders.',
      think: 'Connect celestial navigation instruments directly to commercial trust, maritime contracts, and cultural synthesis.',
      build: 'Trace an artifact from raw material to port city and map the knowledge exchanges it triggered.',
    },
    simulationKind: 'public-budget',
    artworkVariant: 'history-archive',
    views: 49300,
    chapters: [
      {
        title: 'The Clockwork of the Monsoon Gyre',
        timestamp: '00:00',
        summary: 'Predictable seasonal wind reversals turned the Indian Ocean into history’s most cosmopolitan highway of ideas, textiles, and mathematics.',
        keyTakeaway: 'Long-distance commerce required predictable physics plus trusted intercultural law.',
      },
      {
        title: 'From Brass Astrolabe to Port Guilds',
        timestamp: '08:15',
        summary: 'Celestial altitude measurements lowered shipwreck risk, making credit notes and multi-port voyages viable.',
        keyTakeaway: 'Scientific instrumentation and institutional trust co-evolve across civilizations.',
      },
    ],
    activeRecall: [
      {
        id: 'ar-hist-1',
        prompt: 'Why did seasonal monsoon wind reversals accelerate cultural exchange across the Indian Ocean?',
        options: [
          'Merchants waited months between wind shifts in foreign ports, fostering language, legal, and scientific synthesis',
          'Ships could never return home once they sailed east',
          'Monsoons prevented any maritime travel for five centuries',
          'Only a single empire controlled every port simultaneously',
        ],
        correctIndex: 0,
        explanation: 'Predictable layovers in cosmopolitan port cities created enduring diasporas and shared commercial norms.',
      },
    ],
    spotTestBank: [
      {
        id: 'st-hist-1',
        prompt: 'What fundamental quantity did a mariner’s brass astrolabe or kamal measure at sea?',
        options: [
          'The altitude angle of stars or the noon sun above the horizon to determine latitude',
          'The exact salinity of deep ocean trenches',
          'The weight of silver cargo in the hold',
          'The speed of wind in kilometers per hour',
        ],
        correctIndex: 0,
        explanation: 'Star and solar altitude angles revealed a vessel’s north–south latitude.',
      },
      {
        id: 'st-hist-2',
        prompt: 'Why did historical trade guilds invent bills of exchange across distant cities?',
        options: [
          'To transfer value safely across borders without hauling heavy vulnerable chests of gold coin',
          'Because metal coins dissolved in saltwater',
          'To ban merchants from trading across continents',
          'To replace spoken language with numbers',
        ],
        correctIndex: 0,
        explanation: 'Credit instruments reduced piracy risk and multiplied long-distance trade liquidity.',
      },
      {
        id: 'st-hist-3',
        prompt: 'What does anthropology reveal when comparing ancient port cities like Kilwa, Calicut, and Malacca?',
        options: [
          'Shared maritime law and multilingual brokerage allowed diverse cultures to cooperate without conquering one another',
          'Ports never traded knowledge or food crops',
          'Geography had zero influence on urban prosperity',
          'All trade occurred exclusively over land',
        ],
        correctIndex: 0,
        explanation: 'Neutral emporia thrived on reliable arbitration, hospitality norms, and open navigation.',
      },
    ],
  },
  {
    id: 'les-supply-chains',
    title: 'Unit Economics, Supply Chains & Cooperative Enterprise',
    subtitle: 'How organizations price risk, coordinate logistics, and build durable value without extraction',
    contentType: 'Interactive Simulation',
    missionId: 'ending-poverty',
    domains: ['economics', 'systems'],
    interestTags: ['money-fairness', 'cities-art', 'history-myths'],
    relatedLessonIds: ['les-mandatory-money', 'les-microfinance-history', 'les-maritime-trade'],
    teacherId: 't-mensah',
    durationMinutes: 16,
    xpReward: 180,
    cherryReward: 5,
    gemReward: 46,
    difficulty: 'Pioneer',
    ageGroups: ['ages-11-13', 'ages-14-16', 'ages-17-19'],
    moods: ['deep-dive', 'hands-on-lab'],
    utilityStatement:
      'Gives you the practical blueprint to evaluate any business model—whether launching a neighborhood cooperative, auditing a startup, or managing a project budget.',
    utilityLens: {
      see: 'Decompose any retail price into materials, logistics, fixed overhead, and margin.',
      think: 'Identify inventory bottlenecks and bullwhip oscillations before a supply shock hits.',
      build: 'Stress-test capital allocation and resilience buffers inside the resource simulation.',
    },
    simulationKind: 'public-budget',
    artworkVariant: 'business-desk',
    views: 42600,
    chapters: [
      {
        title: 'Contribution Margin vs. Vanity Revenue',
        timestamp: '00:00',
        summary: 'Why high sales can still bankrupt an enterprise if each unit loses money on fulfillment or working capital.',
        keyTakeaway: 'Healthy unit economics turn scale into strength; broken unit economics turn scale into collapse.',
      },
      {
        title: 'The Bullwhip Effect in Global Logistics',
        timestamp: '08:05',
        summary: 'Tiny retail demand ripples amplify upstream into massive factory overproduction and shortages when information is delayed.',
        keyTakeaway: 'Transparent real-time data sharing stabilizes supply chains better than panic stockpiling.',
      },
    ],
    activeRecall: [
      {
        id: 'ar-bus-1',
        prompt: 'What causes the "bullwhip effect" across a multi-stage supply chain?',
        options: [
          'Delayed feedback and batch ordering amplify small consumer demand shifts into huge upstream inventory swings',
          'Trucks traveling too slowly on highways',
          'Customers paying with digital cards instead of cash',
          'Factories publishing transparent live inventory numbers',
        ],
        correctIndex: 0,
        explanation: 'Information lag plus safety-stock overreactions magnify demand variance upstream.',
      },
    ],
    spotTestBank: [
      {
        id: 'st-bus-1',
        prompt: 'If a product sells for $20 and costs $14 in direct materials and shipping per item, what is its unit contribution margin?',
        options: ['$6 per unit before fixed overhead', '$34 per unit', '$20 per unit', '-$6 per unit'],
        correctIndex: 0,
        explanation: 'Contribution margin equals price minus variable cost per unit ($20 - $14 = $6).',
      },
      {
        id: 'st-bus-2',
        prompt: 'Why can a profitable growing company still run out of cash?',
        options: [
          'Paying suppliers upfront while waiting 90 days for customers to pay creates a working-capital cash gap',
          'Profitable companies are forbidden from holding bank accounts',
          'Revenue automatically shrinks when customers buy more',
          'Fixed costs always drop to zero during growth',
        ],
        correctIndex: 0,
        explanation: 'Cash-flow timing differs from accrual profit.',
      },
      {
        id: 'st-bus-3',
        prompt: 'How does a stakeholder cooperative align long-term incentives differently from a short-term arbitrage firm?',
        options: [
          'Governance and surplus distribution include the workers, producers, or members who depend on its longevity',
          'It refuses to track unit costs or quality',
          'It operates without any accounting records',
          'It eliminates all customer service',
        ],
        correctIndex: 0,
        explanation: 'Shared ownership aligns operational resilience with community value.',
      },
    ],
  },
  {
    id: 'les-gen-contracts',
    title: 'Housing, Contracts & Navigating Real-World Institutions',
    subtitle: 'Decoding leases, insurance deductibles, digital privacy clauses, and negotiation leverage',
    contentType: 'Lab Mission',
    missionId: 'how-democracy-works',
    domains: ['economics', 'philosophy'],
    interestTags: ['money-fairness', 'democracy-games', 'cities-art'],
    relatedLessonIds: ['les-mandatory-money', 'les-mandatory-evidence', 'les-supply-chains'],
    teacherId: 't-lin',
    durationMinutes: 12,
    xpReward: 165,
    cherryReward: 5,
    gemReward: 42,
    difficulty: 'Explorer',
    isMandatory: true,
    mandatoryTrack: 'Core Foundation 05 · Gen Realities & Civic Agency',
    ageGroups: ['ages-11-13', 'ages-14-16', 'ages-17-19'],
    moods: ['quick-spark', 'deep-dive'],
    utilityStatement:
      'Translates opaque legal and housing jargon into clear everyday leverage—saving you thousands of dollars and protecting your rights as a citizen, tenant, or creator.',
    utilityLens: {
      see: 'Spot auto-renewal traps, asymmetric liability clauses, and hidden fee schedules in two minutes.',
      think: 'Compare expected cost vs. catastrophic downside when choosing insurance deductibles or leases.',
      build: 'Draft a clear written agreement for a shared studio, freelance project, or apartment checklist.',
    },
    simulationKind: 'public-budget',
    artworkVariant: 'business-desk',
    views: 61400,
    chapters: [
      {
        title: 'Reading Any Contract in 4 Strategic Passes',
        timestamp: '00:00',
        summary: 'Focus first on obligations, exit clauses, automatic renewals, and dispute jurisdiction—the four levers where 90% of friction hides.',
        keyTakeaway: 'Plain-language questions before signing are far cheaper than disputes after signing.',
      },
    ],
    activeRecall: [
      {
        id: 'ar-gen-1',
        prompt: 'Why is an insurance deductible structured as a trade-off against your monthly premium?',
        options: [
          'Accepting a higher out-of-pocket deductible on small claims lowers your regular premium while preserving catastrophe protection',
          'A higher deductible means the insurer pays more on tiny routine costs',
          'Deductibles eliminate the need for policy limits',
          'Premiums and deductibles always move in the exact same direction',
        ],
        correctIndex: 0,
        explanation: 'Insurance works best to transfer severe financial risks you cannot comfortably absorb yourself.',
      },
    ],
    spotTestBank: [
      {
        id: 'st-gen-1',
        prompt: 'What is the most important habit before signing a lease or service agreement?',
        options: [
          'Verify total all-in monthly cost, notice periods, deposit return conditions, and document everything in writing',
          'Sign immediately without reading fine print to look polite',
          'Rely solely on verbal promises that contradict the written contract',
          'Ignore termination and auto-renewal dates',
        ],
        correctIndex: 0,
        explanation: 'Written terms govern disputes; checking exit and fee clauses prevents costly surprises.',
      },
      {
        id: 'st-gen-2',
        prompt: 'What does "asymmetric information" mean when negotiating a major purchase like housing or a car?',
        options: [
          'One party holds crucial facts about hidden defects or market prices that the other lacks—which independent inspection resolves',
          'Both sides share identical spreadsheets automatically',
          'Prices are fixed by lottery',
          'Written inspections are never useful',
        ],
        correctIndex: 0,
        explanation: 'Independent data and inspections rebalance asymmetric negotiations.',
      },
      {
        id: 'st-gen-3',
        prompt: 'Why should emergency savings sit in a liquid, low-risk account rather than volatile speculative assets?',
        options: [
          'So funds remain immediately accessible at full value precisely when unexpected shocks occur',
          'Because emergency funds are illegal to withdraw',
          'Because volatile assets never drop during recessions',
          'Liquid accounts guarantee 50% monthly returns',
        ],
        correctIndex: 0,
        explanation: 'Liquidity and capital preservation protect you when life events happen on short notice.',
      },
    ],
  },
];

export interface LessonTaxonomyEntry {
  pillarId: KnowledgePillarId;
  courseCode: string;
  credits: number;
  universityLevel: '100 · Foundation' | '200 · Core' | '300 · Seminar' | '400 · Fellowship';
  prerequisiteIds: string[];
  conceptTags: string[];
}

/**
 * Complete acyclic topic dependency DAG & university course numbering across all 20 modules.
 * Every topic sits inside one of the 8 overarching Knowledge Pillars and declares explicit prerequisites.
 */
export const LESSON_TAXONOMY_MAP: Record<string, LessonTaxonomyEntry> = {
  // I. Philosophy, Maths & Science
  'les-mandatory-evidence': {
    pillarId: 'philosophy-maths-science',
    courseCode: 'PHIL 101',
    credits: 3,
    universityLevel: '100 · Foundation',
    prerequisiteIds: [],
    conceptTags: ['epistemology', 'statistics', 'control-groups', 'causal-inference'],
  },
  'les-mandatory-systems': {
    pillarId: 'philosophy-maths-science',
    courseCode: 'SYST 102',
    credits: 3,
    universityLevel: '100 · Foundation',
    prerequisiteIds: [],
    conceptTags: ['feedback-loops', 'nonlinear-dynamics', 'equilibrium', 'modeling'],
  },
  'les-urban-river': {
    pillarId: 'philosophy-maths-science',
    courseCode: 'CHEM 204',
    credits: 4,
    universityLevel: '200 · Core',
    prerequisiteIds: ['les-mandatory-systems'],
    conceptTags: ['watershed-chemistry', 'carbon-pricing', 'eutrophication', 'ecology'],
  },
  'les-ocean-biolum': {
    pillarId: 'philosophy-maths-science',
    courseCode: 'BIOL 210',
    credits: 3,
    universityLevel: '200 · Core',
    prerequisiteIds: ['les-mandatory-systems'],
    conceptTags: ['marine-biology', 'photonics', 'acidification', 'enzymes'],
  },

  // II. Health & Psychology
  'les-neuro-sleep': {
    pillarId: 'health-psychology',
    courseCode: 'NEUR 201',
    credits: 4,
    universityLevel: '200 · Core',
    prerequisiteIds: ['les-mandatory-systems', 'les-mandatory-evidence'],
    conceptTags: ['circadian-rhythm', 'memory-consolidation', 'neuroplasticity', 'stress'],
  },

  // III. Politics, Law, Economics & Society
  'les-childrens-share': {
    pillarId: 'politics-law-economics-society',
    courseCode: 'ECON 215',
    credits: 4,
    universityLevel: '200 · Core',
    prerequisiteIds: ['les-mandatory-money', 'les-mandatory-evidence'],
    conceptTags: ['public-finance', 'fiscal-policy', 'intergenerational-equity', 'budgets'],
  },
  'les-voting-paradox': {
    pillarId: 'politics-law-economics-society',
    courseCode: 'POLI 305',
    credits: 4,
    universityLevel: '300 · Seminar',
    prerequisiteIds: ['les-mandatory-evidence'],
    conceptTags: ['social-choice', 'game-theory', 'voting-systems', 'democracy'],
  },
  'les-information-ecosystems': {
    pillarId: 'politics-law-economics-society',
    courseCode: 'SOCI 310',
    credits: 3,
    universityLevel: '300 · Seminar',
    prerequisiteIds: ['les-mandatory-evidence', 'les-voting-paradox'],
    conceptTags: ['media-dynamics', 'algorithms', 'epistemic-trust', 'civic-networks'],
  },

  // IV. Futurism & Technology
  'les-coding-ai': {
    pillarId: 'futurism-technology',
    courseCode: 'COMP 110',
    credits: 4,
    universityLevel: '100 · Foundation',
    prerequisiteIds: ['les-mandatory-evidence'],
    conceptTags: ['neural-networks', 'gradient-descent', 'ai-safety', 'pattern-recognition'],
  },
  'les-mars-edl': {
    pillarId: 'futurism-technology',
    courseCode: 'AERO 312',
    credits: 4,
    universityLevel: '300 · Seminar',
    prerequisiteIds: ['les-mandatory-systems'],
    conceptTags: ['orbital-mechanics', 'aerodynamics', 'mars-entry', 'telemetry'],
  },
  'les-rover-chassis': {
    pillarId: 'futurism-technology',
    courseCode: 'MECH 245',
    credits: 4,
    universityLevel: '200 · Core',
    prerequisiteIds: ['les-mars-edl'],
    conceptTags: ['kinematics', 'rocker-bogie', 'robotics', 'materials'],
  },
  'les-urban-heat': {
    pillarId: 'futurism-technology',
    courseCode: 'ENGR 260',
    credits: 3,
    universityLevel: '200 · Core',
    prerequisiteIds: ['les-urban-river'],
    conceptTags: ['thermodynamics', 'urban-cooling', 'albedo', 'microclimate'],
  },

  // V. Communication, Design, Arts & Literature
  'les-ambient-cities': {
    pillarId: 'communication-design-arts-literature',
    courseCode: 'ARCH 220',
    credits: 3,
    universityLevel: '200 · Core',
    prerequisiteIds: ['les-urban-heat'],
    conceptTags: ['civic-urbanism', 'public-art', 'spatial-design', 'wayfinding'],
  },
  'les-music-waves': {
    pillarId: 'communication-design-arts-literature',
    courseCode: 'MUSC 140',
    credits: 3,
    universityLevel: '100 · Foundation',
    prerequisiteIds: [],
    conceptTags: ['acoustics', 'harmonics', 'wave-interference', 'sound-design'],
  },

  // VI. History & Anthropology
  'les-microfinance-history': {
    pillarId: 'history-anthropology',
    courseCode: 'HIST 208',
    credits: 3,
    universityLevel: '200 · Core',
    prerequisiteIds: ['les-mandatory-money'],
    conceptTags: ['economic-history', 'credit-cooperatives', 'institutions', 'anthropology'],
  },
  'les-maritime-trade': {
    pillarId: 'history-anthropology',
    courseCode: 'HIST 218',
    credits: 4,
    universityLevel: '200 · Core',
    prerequisiteIds: ['les-microfinance-history'],
    conceptTags: ['indian-ocean', 'navigation', 'maritime-law', 'cultural-synthesis'],
  },

  // VII. Gen Realities
  'les-mandatory-money': {
    pillarId: 'gen-realities',
    courseCode: 'LIFE 101',
    credits: 3,
    universityLevel: '100 · Foundation',
    prerequisiteIds: [],
    conceptTags: ['compounding', 'opportunity-cost', 'personal-finance', 'decision-making'],
  },
  'les-gen-contracts': {
    pillarId: 'gen-realities',
    courseCode: 'LIFE 104',
    credits: 3,
    universityLevel: '100 · Foundation',
    prerequisiteIds: ['les-mandatory-money', 'les-mandatory-evidence'],
    conceptTags: ['contracts', 'housing', 'insurance', 'negotiation'],
  },
  'les-kitchen-chem': {
    pillarId: 'gen-realities',
    courseCode: 'LIFE 115',
    credits: 2,
    universityLevel: '100 · Foundation',
    prerequisiteIds: [],
    conceptTags: ['maillard-reaction', 'fermentation', 'emulsions', 'heat-transfer'],
  },

  // VIII. Business & Commerce
  'les-supply-chains': {
    pillarId: 'business-commerce',
    courseCode: 'BUSN 240',
    credits: 4,
    universityLevel: '300 · Seminar',
    prerequisiteIds: ['les-mandatory-money', 'les-mandatory-systems'],
    conceptTags: ['unit-economics', 'supply-chains', 'cooperatives', 'working-capital'],
  },
};

/**
 * Structured National University Degree & Fellowship Pathways built directly
 * on top of the non-linear topic dependency graph.
 */
export const UNIVERSITY_PROGRAMS: UniversityProgram[] = [
  {
    id: 'prog-bsc-systems',
    degreeCode: 'BSc · Planetary Systems & Engineering',
    title: 'Bachelor of Science in Planetary & Environmental Systems',
    faculty: 'Faculty of Natural Sciences & Institute of Engineering',
    pillarIds: ['philosophy-maths-science', 'futurism-technology'],
    totalCredits: 18,
    summary:
      'Rigorous quantitative sequence linking feedback dynamics, watershed chemistry, orbital mechanics, robotics, and urban thermodynamics.',
    capstoneTitle: 'Autonomous Habitat & Municipal Watershed Balance Thesis',
    courseIds: [
      'les-mandatory-systems',
      'les-urban-river',
      'les-ocean-biolum',
      'les-mars-edl',
      'les-rover-chassis',
      'les-urban-heat',
    ],
  },
  {
    id: 'prog-ba-ppe',
    degreeCode: 'BA · Governance, Law & Political Economy',
    title: 'Bachelor of Arts in Politics, Law, Economics & Historical Institutions',
    faculty: 'School of Governance & College of Historical Inquiry',
    pillarIds: ['politics-law-economics-society', 'history-anthropology'],
    totalCredits: 18,
    summary:
      'Deliberative curriculum spanning evidentiary logic, public finance, social choice theory, information networks, and comparative maritime history.',
    capstoneTitle: 'National Budget Allocation & Electoral Mechanism Design Audit',
    courseIds: [
      'les-mandatory-evidence',
      'les-childrens-share',
      'les-voting-paradox',
      'les-information-ecosystems',
      'les-microfinance-history',
      'les-maritime-trade',
    ],
  },
  {
    id: 'prog-bcom-enterprise',
    degreeCode: 'BCom · Ethical Commerce & Gen Realities',
    title: 'Bachelor of Commerce in Enterprise Architecture & Practical Agency',
    faculty: 'School of Enterprise & Academy of Practical Agency',
    pillarIds: ['business-commerce', 'gen-realities', 'history-anthropology'],
    totalCredits: 13,
    summary:
      'Equips founders and stewards with unit economics, contract literacy, supply-chain dynamics, and the historical evolution of credit institutions.',
    capstoneTitle: 'Resilient Cooperative Venture & Supply-Chain Stress Model',
    courseIds: [
      'les-mandatory-money',
      'les-gen-contracts',
      'les-supply-chains',
      'les-microfinance-history',
    ],
  },
  {
    id: 'prog-ba-mind-design',
    degreeCode: 'BASc · Human Mind, Computation & Civic Design',
    title: 'Interdisciplinary Fellowship in Neuroscience, AI & Living Cities',
    faculty: 'Faculty of Mind & Conservatory of Design, Rhetoric & Arts',
    pillarIds: [
      'health-psychology',
      'communication-design-arts-literature',
      'futurism-technology',
    ],
    totalCredits: 14,
    summary:
      'Bridges biological cognition, artificial intelligence, acoustic wave physics, and architectural design for thriving human environments.',
    capstoneTitle: 'Neuro-Ergonomic Acoustic Commons & Human-Centered AI Prototype',
    courseIds: [
      'les-neuro-sleep',
      'les-coding-ai',
      'les-music-waves',
      'les-ambient-cities',
    ],
  },
];
