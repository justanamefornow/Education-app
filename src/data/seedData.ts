import type {
  CouncilProposal,
  DiagnosticCase,
  DomainId,
  DomainInfo,
  InterestTagInfo,
  LabChallenge,
  LessonModule,
  MissionId,
  MissionInfo,
  PeerSubmission,
  PortfolioItem,
  QuizQuestion,
  StudentProfile,
  TeacherProfile,
} from '../types';

import { ALL_INTEREST_TAGS } from './catalogExtensions';

export const DOMAINS: Record<DomainId, DomainInfo> = {
  systems: {
    id: 'systems',
    name: 'Systems Thinking',
    shortName: 'Systems',
    accentHex: '#0D9488',
    barClass: 'bg-teal-500',
    textClass: 'text-teal-700 dark:text-teal-400',
  },
  physics: {
    id: 'physics',
    name: 'Physics & Engineering',
    shortName: 'Physics',
    accentHex: '#0284C7',
    barClass: 'bg-sky-500',
    textClass: 'text-sky-700 dark:text-sky-400',
  },
  economics: {
    id: 'economics',
    name: 'Economics & Policy',
    shortName: 'Economics',
    accentHex: '#CA8A04',
    barClass: 'bg-amber-500',
    textClass: 'text-amber-700 dark:text-amber-400',
  },
  philosophy: {
    id: 'philosophy',
    name: 'Philosophy & Ethics',
    shortName: 'Philosophy',
    accentHex: '#C2410C',
    barClass: 'bg-orange-500',
    textClass: 'text-orange-700 dark:text-orange-400',
  },
  arts: {
    id: 'arts',
    name: 'Creative Arts & Design',
    shortName: 'Arts',
    accentHex: '#059669',
    barClass: 'bg-emerald-500',
    textClass: 'text-emerald-700 dark:text-emerald-400',
  },
};

export const DOMAIN_LIST: DomainInfo[] = Object.values(DOMAINS);

export const INTEREST_TAGS: InterestTagInfo[] = ALL_INTEREST_TAGS;

export const MISSIONS: MissionInfo[] = [
  {
    id: 'urban-pollution',
    title: 'Solving Urban Pollution',
    tagline: 'Chemistry · Economics · Policy · Ecology',
    domains: ['systems', 'economics', 'physics'],
    realWorldQuestion:
      'How do you clean a city’s air and rivers without crashing its local economy?',
  },
  {
    id: 'colonising-mars',
    title: 'Colonising Mars',
    tagline: 'Orbital Mechanics · Materials · Ethics · Systems',
    domains: ['physics', 'systems', 'philosophy'],
    realWorldQuestion:
      'How do we land fragile machinery through a razor-thin atmosphere and build a self-sustaining habitat?',
  },
  {
    id: 'ending-poverty',
    title: 'Ending Poverty',
    tagline: 'Public Finance · Economic History · Ethics',
    domains: ['economics', 'philosophy', 'systems'],
    realWorldQuestion:
      'Why do children disappear in national budgets—and how does early investment compound over generations?',
  },
  {
    id: 'how-democracy-works',
    title: 'How Democracy Works',
    tagline: 'Philosophy · Game Theory · Civic Design',
    domains: ['philosophy', 'economics', 'arts'],
    realWorldQuestion:
      'How can diverse citizens make fair collective decisions without falling prey to misinformation or gridlock?',
  },
  {
    id: 'resilient-cities',
    title: 'Designing Resilient Cities',
    tagline: 'Architecture · Fluid Dynamics · Public Art',
    domains: ['arts', 'physics', 'systems'],
    realWorldQuestion:
      'What happens when public spaces replace billboards with ambient learning and living infrastructure?',
  },
];

export const INITIAL_TEACHERS: TeacherProfile[] = [
  {
    id: 't-thorne',
    name: 'Dr. Aris Thorne',
    credentials: 'PhD Aerospace Physics · Former Exploratorium Fellow',
    city: 'Cape Town',
    style: 'Hands-on Hardware & Live Simulation Breakdowns',
    primaryDomain: 'physics',
    domains: ['physics', 'systems'],
    masteryRate: 94.2,
    spotTestSamples: 412,
    studentViews: 84200,
    completionRate: 91,
    guardianHelpfulness: 4.9,
    guardianSessions: 148,
    avatarInitials: 'AT',
    accentTone: 'cyan',
    bio: 'Builds tabletop wind tunnels, Mars suspension rigs, and orbital simulators so students feel Newtonian mechanics before touching equations.',
  },
  {
    id: 't-vance',
    name: 'Dr. Elena Vance',
    credentials: 'PhD Environmental Chemistry',
    city: 'Helsinki',
    style: 'Field Lab Investigations & Policy Trade-Offs',
    primaryDomain: 'systems',
    domains: ['systems', 'economics', 'physics'],
    masteryRate: 95.6,
    spotTestSamples: 528,
    studentViews: 96400,
    completionRate: 93,
    guardianHelpfulness: 4.9,
    guardianSessions: 192,
    avatarInitials: 'EV',
    accentTone: 'emerald',
    bio: 'Connects river water chemistry directly to municipal carbon pricing, showing how molecules and market incentives collide.',
  },
  {
    id: 't-mensah',
    name: 'Prof. Kwame Mensah',
    credentials: 'PhD Economic History & Public Finance',
    city: 'Accra / London',
    style: 'Historical Case Studies & Budget Simulations',
    primaryDomain: 'economics',
    domains: ['economics', 'philosophy', 'systems'],
    masteryRate: 92.8,
    spotTestSamples: 389,
    studentViews: 78500,
    completionRate: 88,
    guardianHelpfulness: 4.8,
    guardianSessions: 134,
    avatarInitials: 'KM',
    accentTone: 'gold',
    bio: 'Unpacks how societies allocate organized power—comparing education, infrastructure, and generational spending across 40 countries.',
  },
  {
    id: 't-lin',
    name: 'Dr. Maya Lin',
    credentials: 'PhD Applied Mathematics & Game Theory',
    city: 'Singapore',
    style: 'Visual Proofs & Interactive Strategy Puzzles',
    primaryDomain: 'philosophy',
    domains: ['philosophy', 'economics', 'systems'],
    masteryRate: 96.1,
    spotTestSamples: 615,
    studentViews: 112900,
    completionRate: 94,
    guardianHelpfulness: 5.0,
    guardianSessions: 215,
    avatarInitials: 'ML',
    accentTone: 'magenta',
    bio: 'Turns voting paradoxes, probability trees, and mechanism design into playable visual puzzles that sharpen civic reasoning.',
  },
  {
    id: 't-almansoor',
    name: 'Nadia Al-Mansoor',
    credentials: 'MArch Civic Urbanism & Visual Storytelling',
    city: 'Amman',
    style: 'Studio Critiques & Ambient Public Art Labs',
    primaryDomain: 'arts',
    domains: ['arts', 'systems', 'philosophy'],
    masteryRate: 91.4,
    spotTestSamples: 294,
    studentViews: 61800,
    completionRate: 89,
    guardianHelpfulness: 4.9,
    guardianSessions: 116,
    avatarInitials: 'NA',
    accentTone: 'emerald',
    bio: 'Guides students to redesign billboards, transit corridors, and school courtyards into living public classrooms.',
  },
  {
    id: 't-takahashi',
    name: 'Kenji Takahashi',
    credentials: 'MEng Robotics & Mechanical Systems',
    city: 'Osaka',
    style: 'Rapid Prototyping & Failure-Analysis Workshops',
    primaryDomain: 'physics',
    domains: ['physics', 'arts'],
    masteryRate: 89.7,
    spotTestSamples: 340,
    studentViews: 91300,
    completionRate: 85,
    guardianHelpfulness: 4.7,
    guardianSessions: 109,
    avatarInitials: 'KT',
    accentTone: 'cyan',
    bio: 'Teaches engineering through dramatic physical stress-tests—breaking bridges and rover wheels in slow motion to expose hidden forces.',
  },
];

export const INITIAL_LESSONS: LessonModule[] = [
  {
    id: 'les-urban-river',
    title: 'River Chemistry Meets Carbon Pricing',
    subtitle: 'How industrial scrubbers, wetlands, and tax incentives restore a city watershed together',
    contentType: 'Interactive Simulation',
    missionId: 'urban-pollution',
    domains: ['systems', 'economics', 'physics'],
    interestTags: ['clean-planet', 'cities-art'],
    relatedLessonIds: ['les-urban-heat', 'les-childrens-share', 'les-ambient-cities'],
    teacherId: 't-vance',
    durationMinutes: 16,
    xpReward: 160,
    cherryReward: 4,
    gemReward: 35,
    difficulty: 'Builder',
    utilityStatement:
      'Lets you read air-quality data, decode municipal environmental policies, and distinguish genuine pollution reduction from corporate greenwashing.',
    utilityLens: {
      see: 'Recognize how unseen sulfur runoff and particulate plumes link directly to local asthma rates and fish die-offs.',
      think: 'Model feedback loops between Pigouvian taxes, industrial compliance, and public transit adoption.',
      build: 'Calibrate a balanced city-wide remediation plan in the live basin simulator before designing a physical water filter.',
    },
    simulationKind: 'pollution',
    artworkVariant: 'pollution-basin',
    views: 34200,
    chapters: [
      {
        title: 'Why Rivers Suffocate: Dissolved Oxygen & Eutrophication',
        timestamp: '00:00',
        summary:
          'Industrial thermal discharge and nutrient runoff accelerate algae blooms, stripping oxygen faster than surface turbulence can replenish it.',
        keyTakeaway: 'Healthy fish ecosystems require sustained dissolved oxygen above 7.5 mg/L.',
      },
      {
        title: 'The Economics of Externalities',
        timestamp: '05:40',
        summary:
          'When dumping emissions into shared air is free, firms under-invest in scrubbers. Pricing carbon internalizes that hidden social cost.',
        keyTakeaway: 'Policy works best when pricing emissions is paired with affordable clean transit alternatives.',
      },
      {
        title: 'Living Infrastructure: Wetlands as Bio-Reactors',
        timestamp: '11:15',
        summary:
          'Restored marshlands slow storm surges and host microbial communities that neutralize heavy metals at a fraction of concrete plant costs.',
        keyTakeaway: 'Combining natural wetlands with industrial scrubbers achieves clean water with higher economic vitality.',
      },
    ],
    activeRecall: [
      {
        id: 'ar-urb-1',
        prompt: 'Why does pricing carbon alone sometimes trigger public backlash without transit investment?',
        options: [
          'It raises commuting costs before residents have viable low-carbon alternatives',
          'Carbon pricing physically removes oxygen from rivers',
          'Industrial scrubbers stop working when carbon is priced',
          'Wetlands require carbon emissions to filter heavy metals',
        ],
        correctIndex: 0,
        explanation:
          'Pairing carbon pricing with transit subsidies ensures families can switch rather than simply paying higher bills.',
      },
      {
        id: 'ar-urb-2',
        prompt: 'Which combination most reliably restores river dissolved oxygen above 7.5 mg/L?',
        options: [
          'High wetland bio-filtration combined with industrial scrubber runoff capture',
          'Removing all transit subsidies and increasing factory output',
          'Relying exclusively on air scrubbers while paving riverbanks',
          'Banning water testing near industrial zones',
        ],
        correctIndex: 0,
        explanation:
          'Wetland restoration and industrial scrubbers attack both point-source discharge and runoff filtration simultaneously.',
      },
    ],
    spotTestBank: [
      {
        id: 'st-urb-1',
        prompt: 'In an urban watershed, what is a "negative externality"?',
        options: [
          'A cost imposed on third parties (like polluted air or river damage) not reflected in a product’s price',
          'A factory’s internal electricity bill during peak summer load',
          'The profit a transit authority earns from ticket sales',
          'Natural rainfall replenishing an upstream reservoir',
        ],
        correctIndex: 0,
        explanation:
          'Externalities happen when market prices ignore spillover harm to public health or ecosystems.',
      },
      {
        id: 'st-urb-2',
        prompt: 'Why do restored urban wetlands boost economic vitality alongside water quality?',
        options: [
          'They reduce flood damage and filtration costs while improving public health',
          'They eliminate the need for any municipal electricity grid',
          'They raise industrial taxes to 100% automatically',
          'They replace public buses with river ferries',
        ],
        correctIndex: 0,
        explanation:
          'Bio-filtration and storm-surge buffering prevent expensive infrastructure repairs and healthcare drag.',
      },
      {
        id: 'st-urb-3',
        prompt: 'If a city’s AQI drops from 120 to 28, which compounding effect appears in the broader economy?',
        options: [
          'Lower preventable respiratory healthcare costs and fewer lost work/school days',
          'Immediate collapse of renewable transit ridership',
          'Decreased dissolved oxygen in adjacent rivers',
          'Higher thermal stress on atmospheric particulates',
        ],
        correctIndex: 0,
        explanation:
          'Cleaner air acts as an economic dividend by cutting chronic health drag and boosting daily productivity.',
      },
    ],
  },
  {
    id: 'les-mars-edl',
    title: 'Seven Minutes of Terror: Mars Entry Physics',
    subtitle: 'Thread the narrow atmospheric corridor between burning up and skipping back into space',
    contentType: 'Interactive Simulation',
    missionId: 'colonising-mars',
    domains: ['physics', 'systems'],
    interestTags: ['space-mars', 'robots-motion'],
    relatedLessonIds: ['les-rover-chassis', 'les-urban-heat'],
    teacherId: 't-thorne',
    durationMinutes: 19,
    xpReward: 180,
    cherryReward: 5,
    gemReward: 45,
    difficulty: 'Pioneer',
    utilityStatement:
      'Builds deep intuition for energy dissipation, atmospheric drag, and engineering safety margins—the exact trade-offs behind aircraft, spacecraft, and braking systems.',
    utilityLens: {
      see: 'Visualize why Mars has enough air to melt steel at Mach 20, yet too little air for a parachute alone to land safely.',
      think: 'Balance competing physical constraints: steeper entry raises heating, shallower entry risks skipping off the atmosphere.',
      build: 'Pilot a real atmospheric descent simulator to hit a safe Jezero Crater touchdown under 18 m/s.',
    },
    simulationKind: 'mars-rover',
    artworkVariant: 'mars-trajectory',
    views: 42800,
    chapters: [
      {
        title: 'The Thin-Atmosphere Paradox',
        timestamp: '00:00',
        summary:
          'Mars’s surface air density is roughly 1% of Earth’s—thin enough to defeat conventional parachutes, thick enough to turn hypersonic kinetic energy into 1,600°C plasma.',
        keyTakeaway: 'Kinetic energy scales with velocity squared, so shedding speed early is critical.',
      },
      {
        title: 'Entry Corridor Geometry',
        timestamp: '06:30',
        summary:
          'Below ~9.5°, lift bounces the capsule back into heliocentric orbit. Above ~18°, rapid density compression overwhelms thermal shielding.',
        keyTakeaway: 'Every aerospace mission operates inside a narrow corridor of survivable parameters.',
      },
      {
        title: 'Supersonic Chutes & Powered Sky-Crane',
        timestamp: '13:10',
        summary:
          'Because parachutes top out around 60–90 m/s in Martian air, retro-thrusters must fire in the final kilometers to kiss the surface gently.',
        keyTakeaway: 'Staged energy shedding—heat shield, chute, retro-rockets—solves what no single mechanism can.',
      },
    ],
    activeRecall: [
      {
        id: 'ar-mars-1',
        prompt: 'What happens if a Mars lander enters the upper atmosphere at too shallow an angle (e.g., 8°)?',
        options: [
          'It skips off the atmosphere back into space instead of decelerating to the surface',
          'It lands gently with zero fuel needed',
          'Its parachute deploys prematurely in deep space',
          'Martian gravity doubles unexpectedly',
        ],
        correctIndex: 0,
        explanation:
          'Too shallow an entry fails to generate sufficient atmospheric drag to capture the spacecraft.',
      },
      {
        id: 'ar-mars-2',
        prompt: 'Why can’t a heavy Mars rover rely solely on a parachute all the way to touchdown?',
        options: [
          'Mars’s thin atmosphere cannot slow a heavy payload below safe impact speeds by chute alone',
          'Mars has no gravity to pull the parachute open',
          'Parachutes melt at altitudes below 2 km',
          'Solar wind blows parachutes sideways into orbit',
        ],
        correctIndex: 0,
        explanation:
          'At ~1% Earth density, terminal velocity under a chute remains far too fast for delicate hardware.',
      },
    ],
    spotTestBank: [
      {
        id: 'st-mars-1',
        prompt: 'Why does doubling atmospheric entry speed more than double heat-shield stress?',
        options: [
          'Kinetic energy and aerodynamic heat flux scale exponentially (roughly with velocity squared or higher)',
          'Air density automatically triples when speed doubles',
          'Gravity becomes repulsive above Mach 10',
          'Heat shields lose mass before entering the atmosphere',
        ],
        correctIndex: 0,
        explanation:
          'Because kinetic energy is proportional to v², higher entry velocities produce dramatically higher thermal loads.',
      },
      {
        id: 'st-mars-2',
        prompt: 'Increasing heat-shield mass protects against extreme temperatures, but introduces what trade-off?',
        options: [
          'Higher total mass reduces aerodynamic deceleration efficiency and demands stronger terminal braking',
          'It causes the spacecraft to skip out of orbit automatically',
          'It lowers Martian surface gravity near the crater',
          'It eliminates the need for retro-thrusters',
        ],
        correctIndex: 0,
        explanation:
          'Engineering is always a systems trade-off: thermal margin competes directly with mass and braking budget.',
      },
      {
        id: 'st-mars-3',
        prompt: 'What is the core systems lesson of staged Entry, Descent, and Landing (EDL)?',
        options: [
          'Complex real-world problems often require sequential mechanisms optimized for different speed regimes',
          'A single oversized component always outperforms multi-stage engineering',
          'Random guessing finds better entry corridors than modeling physics',
          'Thin atmospheres produce zero aerodynamic heating',
        ],
        correctIndex: 0,
        explanation:
          'Heat shields handle hypersonic energy, chutes handle supersonic-to-subsonic transition, and rockets handle final touchdown.',
      },
    ],
  },
  {
    id: 'les-childrens-share',
    title: 'Where Children Disappear in the Budget',
    subtitle: 'Mapping organized political power, generational spending, and compounding human capital',
    contentType: 'Interactive Simulation',
    missionId: 'ending-poverty',
    domains: ['economics', 'philosophy', 'systems'],
    interestTags: ['money-fairness', 'democracy-games'],
    relatedLessonIds: ['les-microfinance-history', 'les-voting-paradox', 'les-urban-river'],
    teacherId: 't-mensah',
    durationMinutes: 15,
    xpReward: 170,
    cherryReward: 4,
    gemReward: 40,
    difficulty: 'Builder',
    utilityStatement:
      'Teaches you how to read a national budget as a map of political defenders—so you can evaluate public policy claims beyond superficial GDP percentages.',
    utilityLens: {
      see: 'Spot why raw GDP percentages hide who has political defenders and who gets squeezed when budgets tighten.',
      think: 'Compare short-term fiscal costs against 20-year compounding reductions in preventable disease, crime, and welfare dependency.',
      build: 'Test national allocation strategies over a 20-year horizon to see how the "children’s share" reshapes mobility and civic trust.',
    },
    simulationKind: 'public-budget',
    artworkVariant: 'budget-scales',
    views: 29700,
    chapters: [
      {
        title: 'Why GDP Ratios Hide the Real Story',
        timestamp: '00:00',
        summary:
          'Comparing "4% education vs. 2.5% defense" obscures who holds lobbying power, voting power, and institutional protection when budgets tighten.',
        keyTakeaway: 'Children are the only major demographic that cannot vote, lobby, strike, or fund campaigns.',
      },
      {
        title: 'The Generational Imbalance',
        timestamp: '05:10',
        summary:
          'Across wealthy democracies, total public outlays on older adults are roughly double those on children—even as aging populations rely on those children to carry tomorrow’s economy.',
        keyTakeaway: 'Underinvesting in formative childhood experiences cannot simply be postponed to age thirty.',
      },
      {
        title: 'Education as the Cost-Reducing Multiplier',
        timestamp: '10:35',
        summary:
          'Unlike isolated expenses, extraordinary schools and early health reduce downstream healthcare emergencies, unemployment, misinformation, and social instability.',
        keyTakeaway: 'Investing in children’s wonder and capability lightens every other long-term fiscal burden.',
      },
    ],
    activeRecall: [
      {
        id: 'ar-pov-1',
        prompt: 'Why do researchers use the "children’s share" framework rather than just comparing education % of GDP?',
        options: [
          'It reveals how much organized societal power and protected spending reaches a group that cannot vote or lobby',
          'Because GDP does not include government salaries',
          'It proves defense spending is always zero',
          'It removes healthcare from national accounting',
        ],
        correctIndex: 0,
        explanation:
          'Budget shares expose political representation: groups with organized constituencies stay protected while children depend on adult conscience.',
      },
      {
        id: 'ar-pov-2',
        prompt: 'What makes education uniquely different from most competing budget line items over a 20-year span?',
        options: [
          'It actively reduces future downstream burdens across healthcare, welfare, and civic instability',
          'It pays for itself within 24 hours of a single lecture',
          'It eliminates the need for pension systems entirely',
          'It requires zero teacher training investment',
        ],
        correctIndex: 0,
        explanation:
          'Better-educated populations make healthier choices, earn higher stable incomes, and strengthen democratic resilience.',
      },
    ],
    spotTestBank: [
      {
        id: 'st-pov-1',
        prompt: 'Why are children structurally vulnerable during national budget negotiations?',
        options: [
          'They cannot vote, donate, lobby, or strike to defend their share of public investment',
          'They are legally barred from attending public science centres',
          'Educational spending never produces measurable economic returns',
          'Democracies prohibit funding youth programs',
        ],
        correctIndex: 0,
        explanation:
          'Without direct political leverage, youth funding relies on adult foresight and deliberate institutional safeguards.',
      },
      {
        id: 'st-pov-2',
        prompt: 'In the 20-year public investment model, how does raising the children’s share affect preventable healthcare and social costs?',
        options: [
          'It compounds over time to reduce preventable emergencies and raise economic mobility',
          'It causes preventable healthcare costs to spike immediately',
          'It has zero measurable effect after 5 years',
          'It reduces civic trust across all age brackets',
        ],
        correctIndex: 0,
        explanation:
          'Formative investments yield compounding dividends in health literacy, earning power, and social cohesion.',
      },
      {
        id: 'st-pov-3',
        prompt: 'Why can’t formative childhood learning experiences simply be postponed until adulthood?',
        options: [
          'Childhood is the developmental window when curiosity, identity, and foundational habits take root',
          'Adults are legally unable to visit museums or read science books',
          'Physics laws change after age eighteen',
          'Universities forbid interdisciplinary study',
        ],
        correctIndex: 0,
        explanation:
          'Early wonder shapes identity and lifetime trajectory in ways late remedial programs struggle to replicate.',
      },
    ],
  },
  {
    id: 'les-voting-paradox',
    title: 'Voting Paradoxes & Deliberative Democracy',
    subtitle: 'Why simple majority polls break down—and how structured deliberation surfaces better truth',
    contentType: 'Video Lesson',
    missionId: 'how-democracy-works',
    domains: ['philosophy', 'economics'],
    interestTags: ['democracy-games', 'money-fairness'],
    relatedLessonIds: ['les-information-ecosystems', 'les-childrens-share', 'les-ambient-cities'],
    teacherId: 't-lin',
    durationMinutes: 14,
    xpReward: 150,
    cherryReward: 3,
    gemReward: 30,
    difficulty: 'Explorer',
    utilityStatement:
      'Protects you from manipulative polls and polarized deadlocks by revealing how voting rules themselves shape collective choices.',
    utilityLens: {
      see: 'Spot Condorcet cycles and spoiler effects hiding inside everyday elections and group polls.',
      think: 'Distinguish between raw opinion aggregation and evidence-driven deliberative consensus.',
      build: 'Design a fair ranked-choice or deliberative rubric for your own school studio or student council.',
    },
    simulationKind: 'public-budget',
    artworkVariant: 'civic-agora',
    views: 51900,
    chapters: [
      {
        title: 'Condorcet’s Paradox in 4 Minutes',
        timestamp: '00:00',
        summary:
          'Even when every individual voter has perfectly consistent preferences, a group majority can cycle endlessly between options A > B > C > A.',
        keyTakeaway: 'The voting mechanism you choose can change the winner without a single voter changing their mind.',
      },
      {
        title: 'Deliberation Before Voting',
        timestamp: '06:20',
        summary:
          'When citizens or domain experts must publicly justify utility and address critiques before voting, extreme noise collapses toward shared truth.',
        keyTakeaway: 'Healthy democracy depends as much on the quality of deliberation as on counting ballots.',
      },
      {
        title: 'Designing Anti-Polarizing Institutions',
        timestamp: '10:45',
        summary:
          'Ranked-choice ballots, citizens’ assemblies, and credentialed expert councils align incentives toward broad consensus.',
        keyTakeaway: 'Institutional design is an engineering discipline for human fairness.',
      },
    ],
    activeRecall: [
      {
        id: 'ar-dem-1',
        prompt: 'What does Condorcet’s Paradox prove about collective voting?',
        options: [
          'Rational individual preferences can still produce cyclic majority outcomes depending on the voting rule',
          'Voters never know what they prefer',
          'Majority votes always select the most mathematically optimal outcome',
          'Deliberation makes voting unnecessary',
        ],
        correctIndex: 0,
        explanation:
          'How preferences are aggregated matters enormously—institutional design shapes democratic outcomes.',
      },
    ],
    spotTestBank: [
      {
        id: 'st-dem-1',
        prompt: 'How can two different voting systems produce different winners from the exact same set of voter preferences?',
        options: [
          'Different rules weigh second-choice consensus and spoiler candidates differently',
          'One system counts each ballot twice randomly',
          'Voters forget their preferences between rounds',
          'Ranked ballots remove all minority viewpoints',
        ],
        correctIndex: 0,
        explanation:
          'Plurality voting rewards narrow factions, whereas ranked or consensus methods reward broadly acceptable choices.',
      },
      {
        id: 'st-dem-2',
        prompt: 'Why does deliberative democracy require public arguments before final voting?',
        options: [
          'Surfacing evidence and trade-offs lets participants refine proposals and expose weak assumptions',
          'It slows decisions down so nobody ever votes',
          'It replaces expertise with popularity contests',
          'It hides disagreements from the public record',
        ],
        correctIndex: 0,
        explanation:
          'Structured debate turns raw preferences into informed, refined collective judgment.',
      },
      {
        id: 'st-dem-3',
        prompt: 'In an Expert Council model for curriculum design, what acts as the core guardrail against academic ivory-tower trivia?',
        options: [
          'The Mandate of Utility: every proposed concept must prove how it helps students see, think, choose, build, or live',
          'Banning interdisciplinary links between subjects',
          'Allowing only multiple-choice drills',
          'Removing peer review from proposals',
        ],
        correctIndex: 0,
        explanation:
          'Utility gatekeeping ensures deep domain expertise remains anchored to human meaning and real-world capability.',
      },
    ],
  },
  {
    id: 'les-ambient-cities',
    title: 'Public Spaces as Ambient Classrooms',
    subtitle: 'Replacing commercial billboards with visual philosophy, physics murals, and living city exhibits',
    contentType: 'Lab Mission',
    missionId: 'resilient-cities',
    domains: ['arts', 'philosophy', 'systems'],
    interestTags: ['cities-art', 'clean-planet'],
    relatedLessonIds: ['les-urban-heat', 'les-voting-paradox', 'les-urban-river'],
    teacherId: 't-almansoor',
    durationMinutes: 13,
    xpReward: 145,
    cherryReward: 3,
    gemReward: 30,
    difficulty: 'Explorer',
    utilityStatement:
      'Trains your eye to read how urban visual design shapes public attention—and equips you to create art that plants unforgettable ideas.',
    utilityLens: {
      see: 'Notice how commercial surfaces compete for attention and how civic illustration can turn transit waits into moments of wonder.',
      think: 'Distill a complex scientific or ethical insight into a single high-craft still frame that lands emotionally.',
      build: 'Prototype a neighborhood bus-stop poster exhibit that teaches one real concept without a wall of text.',
    },
    simulationKind: 'pollution',
    artworkVariant: 'city-commons',
    views: 24600,
    chapters: [
      {
        title: 'Attention Architecture in Everyday Streets',
        timestamp: '00:00',
        summary:
          'Most city walls sell anxiety or consumption. Imagine reallocating those exact sightlines to luminous diagrams of stars, ecosystems, and civic history.',
        keyTakeaway: 'Every public surface already teaches something—the only choice is what.',
      },
      {
        title: 'Visual Compression: One Frame, One Question',
        timestamp: '05:30',
        summary:
          'Great museum graphics do not cram a textbook onto a wall; they frame a single visual tension that sparks curiosity long after you walk away.',
        keyTakeaway: 'Clarity and beauty together turn passive passersby into active thinkers.',
      },
    ],
    activeRecall: [
      {
        id: 'ar-art-1',
        prompt: 'Why can a single well-crafted still illustration in a transit station outperform a dense text lecture wall?',
        options: [
          'It plants a memorable visual question and emotional hook within seconds of daily exposure',
          'People cannot read while waiting for transit',
          'Still art requires zero conceptual accuracy',
          'Text is banned in science museums',
        ],
        correctIndex: 0,
        explanation:
          'Ambient visual craft meets people in motion and invites deeper curiosity organically.',
      },
    ],
    spotTestBank: [
      {
        id: 'st-art-1',
        prompt: 'What is the defining goal of an "ambient curriculum" in public spaces?',
        options: [
          'Keeping collective curiosity and understanding alive seamlessly across daily civic life',
          'Turning bus stops into mandatory exam rooms',
          'Replacing hands-on school labs with billboards',
          'Removing all aesthetic expression from cities',
        ],
        correctIndex: 0,
        explanation:
          'Ambient civic art turns everyday public spaces into gentle invitations to think, notice, and wonder.',
      },
      {
        id: 'st-art-2',
        prompt: 'When designing a Science Centre-style street exhibit, which principle matters most?',
        options: [
          'Framing one resonant question clearly with high visual craft and immediate human relevance',
          'Cramming 2,000 words of small print onto one panel',
          'Hiding the core concept behind technical jargon',
          'Using flashing animations without conceptual meaning',
        ],
        correctIndex: 0,
        explanation:
          'Great visual pedagogy respects viewer attention and prioritizes emotional and intellectual clarity.',
      },
      {
        id: 'st-art-3',
        prompt: 'How do arts and sciences reinforce each other in resilient city design?',
        options: [
          'Engineering makes infrastructure work while visual art makes its systems visible, legible, and loved by citizens',
          'Art replaces structural physics calculations',
          'Science eliminates the need for cultural spaces',
          'They should always be taught in separate buildings',
        ],
        correctIndex: 0,
        explanation:
          'Integrating design and engineering turns functional infrastructure into inspiring civic commons.',
      },
    ],
  },
  {
    id: 'les-rover-chassis',
    title: 'Rocker-Bogie Mechanics: Climbing Martian Boulders',
    subtitle: 'Why six passive linked wheels outperform motorized springs on alien terrain',
    contentType: 'Lab Mission',
    missionId: 'colonising-mars',
    domains: ['physics', 'arts'],
    interestTags: ['space-mars', 'robots-motion'],
    relatedLessonIds: ['les-mars-edl', 'les-ambient-cities'],
    teacherId: 't-takahashi',
    durationMinutes: 17,
    xpReward: 165,
    cherryReward: 4,
    gemReward: 38,
    difficulty: 'Builder',
    utilityStatement:
      'Reveals how clever geometric linkages eliminate fragile motors—a principle used in wheelchairs, prosthetics, and off-road rescue bots.',
    utilityLens: {
      see: 'Observe how differential bars average pitch angles so a rover body tilts only half as much as the obstacle beneath it.',
      think: 'Trade active electronic complexity for passive mechanical reliability in harsh environments.',
      build: 'Assemble a tabletop cardboard-and-dowel rocker-bogie rig in your school Science Centre workshop.',
    },
    simulationKind: 'mars-rover',
    artworkVariant: 'rover-chassis',
    views: 38900,
    chapters: [
      {
        title: 'Why Springs Fail in Freezing Dust',
        timestamp: '00:00',
        summary:
          'Traditional car springs bounce violently in low Martian gravity and jam in fine iron-oxide dust. Passive kinematic linkages stay planted.',
        keyTakeaway: 'Eliminating springs lets all six wheels maintain continuous ground contact over obstacles twice their diameter.',
      },
      {
        title: 'The Differential Pivot Secret',
        timestamp: '08:15',
        summary:
          'A central pivot connects left and right rockers so when the right side climbs a rock, the chassis splits the tilt angle in half—protecting cameras and solar decks.',
        keyTakeaway: 'Geometry can solve stability problems more reliably than software alone.',
      },
    ],
    activeRecall: [
      {
        id: 'ar-rov-1',
        prompt: 'What key function does the differential bar perform on a Mars rover’s rocker-bogie suspension?',
        options: [
          'It averages left and right wheel elevation so the rover body stays level and stable',
          'It inflates the parachute during landing',
          'It heats the Martian soil for water extraction',
          'It spins the wheels at supersonic speeds',
        ],
        correctIndex: 0,
        explanation:
          'Averaging the two sides prevents the rover chassis from tipping dangerously on uneven boulders.',
      },
    ],
    spotTestBank: [
      {
        id: 'st-rov-1',
        prompt: 'Why do NASA Mars rovers avoid conventional coil springs in their wheel suspensions?',
        options: [
          'Springs cause unstable bouncing in low gravity and add failure points, whereas passive linkages keep all six wheels grounded',
          'Metal springs cannot bend outside Earth’s magnetic field',
          'Mars has no rocks larger than pebbles',
          'Springs block radio signals to Earth',
        ],
        correctIndex: 0,
        explanation:
          'Passive rocker-bogie geometry maximizes traction and minimizes mechanical bounce in 0.38g gravity.',
      },
      {
        id: 'st-rov-2',
        prompt: 'How tall an obstacle can a well-proportioned rocker-bogie rover climb relative to its wheel diameter?',
        options: [
          'Roughly up to twice its wheel diameter without losing traction',
          'No taller than 5% of its wheel diameter',
          'Only perfectly flat paved roads',
          'Vertical cliffs 50 times its height',
        ],
        correctIndex: 0,
        explanation:
          'Independent wheel drive plus passive weight redistribution allows remarkable obstacle climbing.',
      },
      {
        id: 'st-rov-3',
        prompt: 'Where on Earth does passive linkage engineering directly help everyday human lives?',
        options: [
          'Stair-climbing wheelchairs, all-terrain search-and-rescue robots, and durable agricultural equipment',
          'Only inside deep-sea oil pipelines',
          'Exclusively in digital spreadsheets',
          'Nowhere—space mechanisms have zero terrestrial utility',
        ],
        correctIndex: 0,
        explanation:
          'Mechanical simplicity and stability transfer directly to mobility aids and rugged terrestrial robotics.',
      },
    ],
  },
  {
    id: 'les-urban-heat',
    title: 'Urban Heat Islands & Micro-Grid Fluid Flow',
    subtitle: 'How tree canopies, reflective roofs, and distributed batteries cool a city block by 6°C',
    contentType: 'Video Lesson',
    missionId: 'resilient-cities',
    domains: ['physics', 'systems', 'arts'],
    interestTags: ['clean-planet', 'cities-art'],
    relatedLessonIds: ['les-urban-river', 'les-ambient-cities', 'les-mars-edl'],
    teacherId: 't-thorne',
    durationMinutes: 14,
    xpReward: 155,
    cherryReward: 4,
    gemReward: 32,
    difficulty: 'Explorer',
    utilityStatement:
      'Empowers you to measure heat traps in your own neighborhood and advocate for shading, materials, and micro-grids that save lives during heatwaves.',
    utilityLens: {
      see: 'Read thermal albedo differences between dark asphalt streets and shaded living corridors.',
      think: 'Connect radiative heat transfer directly to peak afternoon grid failures.',
      build: 'Map surface temperatures around your school campus using a handheld IR thermometer.',
    },
    simulationKind: 'pollution',
    artworkVariant: 'grid-network',
    views: 31100,
    chapters: [
      {
        title: 'Albedo & Thermal Mass After Sunset',
        timestamp: '00:00',
        summary:
          'Dark concrete absorbs solar radiation all afternoon and radiates it back at night, preventing cities from cooling down.',
        keyTakeaway: 'Changing surface reflectivity and adding evapotranspiration cuts local heat extremes dramatically.',
      },
      {
        title: 'Air Conditioning Feedback Loops',
        timestamp: '07:05',
        summary:
          'AC units cool rooms by pumping waste heat into streets, raising outdoor temperatures further unless paired with green shade and efficient micro-grids.',
        keyTakeaway: 'City cooling is a collective systems problem, not just an individual appliance choice.',
      },
    ],
    activeRecall: [
      {
        id: 'ar-heat-1',
        prompt: 'Why do dense asphalt neighborhoods stay hot long after sunset?',
        options: [
          'Dark low-albedo surfaces store solar energy as thermal mass and radiate it slowly overnight',
          'Trees release trapped heat only at midnight',
          'Streetlights generate more heat than the sun',
          'Wind disappears permanently in cities',
        ],
        correctIndex: 0,
        explanation:
          'High thermal mass combined with low reflectivity creates persistent nocturnal urban heat islands.',
      },
    ],
    spotTestBank: [
      {
        id: 'st-heat-1',
        prompt: 'What does "high albedo" mean for a roof or street surface?',
        options: [
          'It reflects a high fraction of incoming sunlight rather than absorbing it as heat',
          'It absorbs 100% of solar heat for winter storage',
          'It conducts rainwater faster into storm drains',
          'It blocks wireless internet reception',
        ],
        correctIndex: 0,
        explanation:
          'Light, reflective materials bounce solar energy back before it warms the urban canopy.',
      },
      {
        id: 'st-heat-2',
        prompt: 'How do urban trees cool streets beyond simply casting shade?',
        options: [
          'Through evapotranspiration—releasing water vapor that absorbs latent heat from surrounding air',
          'By converting nitrogen directly into ice crystals',
          'By blocking all airflow permanently',
          'By increasing asphalt thermal mass',
        ],
        correctIndex: 0,
        explanation:
          'Phase-change evaporation from leaves acts as silent, solar-powered neighborhood air conditioning.',
      },
      {
        id: 'st-heat-3',
        prompt: 'Why can heavy air-conditioning use worsen outdoor heatwaves?',
        options: [
          'Compressors expel waste heat directly into streets and strain central power grids',
          'AC units pull cold air down from the stratosphere',
          'Indoor cooling reduces tree canopy density',
          'Air conditioners decrease surface albedo',
        ],
        correctIndex: 0,
        explanation:
          'Thermodynamics guarantees waste heat must go somewhere—meaning passive shade and urban design come first.',
      },
    ],
  },
  {
    id: 'les-microfinance-history',
    title: 'Credit, Trust & Economic Mobility Across History',
    subtitle: 'Why access to fair capital and legal identity unlocks entire communities',
    contentType: 'Video Lesson',
    missionId: 'ending-poverty',
    domains: ['economics', 'philosophy'],
    interestTags: ['money-fairness'],
    relatedLessonIds: ['les-childrens-share', 'les-information-ecosystems'],
    teacherId: 't-mensah',
    durationMinutes: 18,
    xpReward: 165,
    cherryReward: 4,
    gemReward: 36,
    difficulty: 'Builder',
    utilityStatement:
      'Gives you real financial literacy—helping you spot predatory lending traps, understand compound interest, and analyze why institutional trust builds wealth.',
    utilityLens: {
      see: 'Recognize how informal borrowing rates trap families even when their small businesses are fundamentally profitable.',
      think: 'Compare credit cooperatives, land-title reforms, and public infrastructure as engines of economic agency.',
      build: 'Model a transparent community microloan ledger with fair interest ceilings.',
    },
    simulationKind: 'public-budget',
    artworkVariant: 'energy-lens',
    views: 26400,
    chapters: [
      {
        title: 'The High Cost of Being Poor',
        timestamp: '00:00',
        summary:
          'Without formal savings or fair credit, low-income families pay dramatically higher effective interest rates for everyday tools and emergencies.',
        keyTakeaway: 'Poverty is frequently a capital-access bottleneck, not a lack of talent or work ethic.',
      },
      {
        title: 'Institutions of Trust',
        timestamp: '09:10',
        summary:
          'From medieval guild credit unions to modern mobile cooperative banking, transparent shared ledgers lower risk and unlock entrepreneurship.',
        keyTakeaway: 'Fair institutions turn individual hustle into compounding generational stability.',
      },
    ],
    activeRecall: [
      {
        id: 'ar-fin-1',
        prompt: 'Why can a profitable street vendor still stay trapped in poverty under predatory informal loans?',
        options: [
          'Extreme interest payments siphon off daily earnings before savings or inventory can compound',
          'Small businesses are mathematically unable to earn revenue',
          'Compound interest only applies to large corporations',
          'Savings accounts prevent people from working',
        ],
        correctIndex: 0,
        explanation:
          'High debt-service costs absorb surplus cash flow that would otherwise build assets and resilience.',
      },
    ],
    spotTestBank: [
      {
        id: 'st-fin-1',
        prompt: 'Why do cooperative credit unions often lend at lower rates than informal moneylenders?',
        options: [
          'Shared community trust and transparent member governance reduce default risk and predatory markups',
          'They print their own national currency',
          'They never track repayment schedules',
          'They forbid members from saving money',
        ],
        correctIndex: 0,
        explanation:
          'Lowering information asymmetry and aligning incentives with borrowers cuts financing costs substantially.',
      },
      {
        id: 'st-fin-2',
        prompt: 'How does public education amplify the benefits of fair small-business credit?',
        options: [
          'Numeracy, contract literacy, and systems thinking help entrepreneurs evaluate risk and scale sustainably',
          'It eliminates the need for accounting',
          'It raises interest rates automatically',
          'It replaces local markets with monopolies',
        ],
        correctIndex: 0,
        explanation:
          'Capital and capability reinforce each other—neither reaches full potential in isolation.',
      },
      {
        id: 'st-fin-3',
        prompt: 'What is the practical utility of understanding compound interest early in life?',
        options: [
          'It helps you harness compounding for long-term savings while spotting debt structures that snowball against you',
          'It guarantees instant lottery wins',
          'It only matters to central bank governors',
          'It removes all risk from starting a company',
        ],
        correctIndex: 0,
        explanation:
          'Compound growth works powerfully either for your freedom or against it depending on debt vs. asset structure.',
      },
    ],
  },
  {
    id: 'les-information-ecosystems',
    title: 'Signal vs. Noise: Designing Healthy Civic Feeds',
    subtitle: 'Information theory, incentive loops, and how recommendation algorithms shape democracy',
    contentType: 'Interactive Simulation',
    missionId: 'how-democracy-works',
    domains: ['systems', 'philosophy', 'arts'],
    interestTags: ['democracy-games', 'cities-art'],
    relatedLessonIds: ['les-voting-paradox', 'les-microfinance-history'],
    teacherId: 't-lin',
    durationMinutes: 15,
    xpReward: 175,
    cherryReward: 5,
    gemReward: 42,
    difficulty: 'Pioneer',
    utilityStatement:
      'Inoculates your mind against outrage algorithms by showing how engagement metrics differ from genuine understanding—just like Spot Tests vs. raw clicks.',
    utilityLens: {
      see: 'Notice when a feed optimizes for impulsive anger instead of lasting comprehension.',
      think: 'Trace how ranking functions (clicks vs. verified understanding) reshape what creators produce.',
      build: 'Design a transparent ranking formula that rewards depth and factual accuracy.',
    },
    simulationKind: 'public-budget',
    artworkVariant: 'ocean-currents',
    views: 47200,
    chapters: [
      {
        title: 'Clickbait Gravity vs. Mastery Gravity',
        timestamp: '00:00',
        summary:
          'Whatever metric a platform optimizes becomes the law of gravity for its creators. Optimizing raw watch-time rewards sensationalism; optimizing verified retention rewards true clarity.',
        keyTakeaway: 'Goodhart’s Law: when a shallow proxy becomes the target, quality erodes unless verified independently.',
      },
      {
        title: 'Randomised Audits as Truth Anchors',
        timestamp: '07:50',
        summary:
          'Just as scientific clinical trials use random sampling, randomised mastery spot-tests keep educational rankings honest and immune to gaming.',
        keyTakeaway: 'Random sampling separates real comprehension from charismatic performance.',
      },
    ],
    activeRecall: [
      {
        id: 'ar-inf-1',
        prompt: 'Why does a randomised Spot-Test mastery score prevent educational feeds from turning into clickbait?',
        options: [
          'Because creators only rise in rank when randomly sampled learners genuinely retain and apply the concept',
          'Because it hides view counts from all students',
          'Because it bans visual animations from lessons',
          'Because every teacher receives the exact same score',
        ],
        correctIndex: 0,
        explanation:
          'Tying visibility to verified understanding aligns creator incentives with real human learning.',
      },
    ],
    spotTestBank: [
      {
        id: 'st-inf-1',
        prompt: 'What is Goodhart’s Law in platform and policy design?',
        options: [
          'When a measure becomes a target, it ceases to be a good measure—unless anchored to real outcomes',
          'More clicks always equal deeper human wisdom',
          'Algorithms have zero influence on what creators make',
          'Random sampling always introduces extreme bias',
        ],
        correctIndex: 0,
        explanation:
          'Optimizing shallow proxies like clicks or memorized test prep distorts behavior away from real mastery.',
      },
      {
        id: 'st-inf-2',
        prompt: 'Why is random sampling superior to purely voluntary star ratings for measuring teaching effectiveness?',
        options: [
          'It avoids self-selection bias and tests actual conceptual retention rather than entertainment appeal',
          'It takes longer to compute on a computer',
          'It only surveys the top 1% of students',
          'It eliminates student choice of teachers',
        ],
        correctIndex: 0,
        explanation:
          'Randomised verification captures genuine comprehension across all learners, not just enthusiastic fans.',
      },
      {
        id: 'st-inf-3',
        prompt: 'How can understanding feed-ranking incentives help you in daily civic life?',
        options: [
          'You pause before sharing outrage bait and seek primary evidence instead of algorithmic amplification',
          'You stop reading any news permanently',
          'You assume the highest-view post is always scientifically true',
          'You rely solely on anonymous comments for decisions',
        ],
        correctIndex: 0,
        explanation:
          'Recognizing engagement incentives gives you cognitive autonomy in a noisy digital world.',
      },
    ],
  },
];

export const INITIAL_STUDENT: StudentProfile = {
  name: 'Maya Chen',
  callsign: 'Explorer #0482',
  schoolHub: 'Bayview Science Commons',
  headline: 'Planetary Systems & Civic Engineering Fellow',
  biography:
    'Investigating how watershed chemistry, distributed micro-grids, and transparent civic institutions reinforce resilient coastal cities. Building physical bio-filtration rigs and orbital mechanics models at Bayview Science Commons.',
  cherries: 24,
  gems: 310,
  streakDays: 7,
  selectedInterests: ['space-mars', 'clean-planet', 'cities-art'],
  domainXp: {
    systems: 640,
    physics: 520,
    economics: 410,
    philosophy: 380,
    arts: 340,
  },
  completedLessonIds: ['les-urban-river', 'les-voting-paradox'],
  passedExamIds: ['exam-systems-1'],
  spotTestsCompleted: 6,
  spotTestAverage: 91,
  badges: [
    {
      id: 'b-watershed',
      title: 'Watershed Systems Analyst',
      description: 'Balanced urban air quality, dissolved oxygen, and economic vitality in live simulation.',
      earnedAt: 'Nov 2026',
      domain: 'systems',
    },
    {
      id: 'b-civic',
      title: 'Deliberative Thinker',
      description: 'Completed 3 peer reviews with high Utility Clarity scores.',
      earnedAt: 'Nov 2026',
      domain: 'philosophy',
    },
    {
      id: 'b-maker',
      title: 'Science Centre Builder',
      description: 'Logged a verified physical prototype in the school fabrication workshop.',
      earnedAt: 'Oct 2026',
      domain: 'physics',
    },
  ],
};

export interface FoundationalExam {
  id: string;
  title: string;
  domain: DomainId;
  missionId: MissionId;
  xpReward: number;
  passingPercent: number;
  description: string;
  questions: QuizQuestion[];
}

export const FOUNDATIONAL_EXAMS: FoundationalExam[] = [
  {
    id: 'exam-systems-1',
    title: 'Environmental Systems & Policy Equilibrium',
    domain: 'systems',
    missionId: 'urban-pollution',
    xpReward: 220,
    passingPercent: 67,
    description:
      'Demonstrate mastery of watershed chemistry, negative externalities, and green infrastructure trade-offs whenever you feel ready.',
    questions: [
      {
        id: 'ex-s1',
        prompt: 'Which metric directly signals whether an urban river can sustain diverse aquatic life?',
        options: [
          'Dissolved oxygen concentration (mg/L)',
          'Height of nearby concrete floodwalls',
          'Number of billboards along the riverbank',
          'Average speed of highway commuters',
        ],
        correctIndex: 0,
        explanation: 'Aquatic ecosystems depend on sufficient dissolved oxygen (>7.5 mg/L for thriving habitats).',
      },
      {
        id: 'ex-s2',
        prompt: 'Why does combining carbon pricing with transit subsidies outperform carbon pricing alone?',
        options: [
          'It provides an immediate low-carbon alternative while shifting economic incentives away from emissions',
          'It doubles the amount of particulates in the air',
          'It eliminates the need for industrial scrubbers',
          'It freezes public transit speeds',
        ],
        correctIndex: 0,
        explanation: 'Effective systems policy pairs disincentives for harm with accessible pathways for clean transition.',
      },
      {
        id: 'ex-s3',
        prompt: 'What makes urban wetlands an example of "multi-benefit infrastructure"?',
        options: [
          'They filter runoff, buffer storm flooding, cool microclimates, and restore biodiversity simultaneously',
          'They operate only during dry heatwaves',
          'They require burning fossil fuel to filter water',
          'They prevent citizens from accessing parks',
        ],
        correctIndex: 0,
        explanation: 'Ecological engineering delivers compounding environmental, health, and economic benefits.',
      },
    ],
  },
  {
    id: 'exam-physics-1',
    title: 'Aerospace Entry & Mechanical Linkages',
    domain: 'physics',
    missionId: 'colonising-mars',
    xpReward: 250,
    passingPercent: 67,
    description:
      'Prove your intuition for hypersonic energy dissipation, atmospheric drag corridors, and passive rover kinematics.',
    questions: [
      {
        id: 'ex-p1',
        prompt: 'During Martian atmospheric entry, why is there both a minimum and maximum safe entry angle?',
        options: [
          'Too shallow skips back into space; too steep generates lethal thermal and g-force loads',
          'Mars changes mass every 30 seconds',
          'Parachutes only work at 90-degree vertical drops',
          'Rockets cannot fire below 100 km altitude',
        ],
        correctIndex: 0,
        explanation: 'The entry corridor balances capture drag against structural and thermal survival limits.',
      },
      {
        id: 'ex-p2',
        prompt: 'Why does kinetic energy dissipation become dramatically harder at orbital velocities?',
        options: [
          'Kinetic energy scales with the square of velocity (½mv²)',
          'Mass disappears in vacuum',
          'Drag force decreases when air density rises',
          'Heat shields generate extra forward thrust',
        ],
        correctIndex: 0,
        explanation: 'Velocity squared means modest increases in speed produce massive thermal loads.',
      },
      {
        id: 'ex-p3',
        prompt: 'How does a rocker-bogie differential pivot protect sensitive rover cameras on rough terrain?',
        options: [
          'It averages the elevation of both wheel sides so chassis tilt is halved',
          'It retracts all six wheels into the chassis',
          'It uses explosive bolts over every boulder',
          'It lowers the center of mass below ground level',
        ],
        correctIndex: 0,
        explanation: 'Passive mechanical averaging keeps the instrument deck stable without fragile active actuators.',
      },
    ],
  },
  {
    id: 'exam-economics-1',
    title: 'Public Finance & Generational Equity',
    domain: 'economics',
    missionId: 'ending-poverty',
    xpReward: 230,
    passingPercent: 67,
    description:
      'Evaluate national spending priorities, the children’s share framework, and long-horizon human capital compounding.',
    questions: [
      {
        id: 'ex-e1',
        prompt: 'Why is the "children’s share" of public spending a sharper lens than raw education % of GDP?',
        options: [
          'It exposes how budgets track organized adult constituencies versus children who cannot vote or lobby',
          'It ignores healthcare and infrastructure completely',
          'It proves all public budgets should be abolished',
          'It counts only private tutoring fees',
        ],
        correctIndex: 0,
        explanation: 'Comparing protected constituencies reveals structural political vulnerability in budget design.',
      },
      {
        id: 'ex-e2',
        prompt: 'How does strong early educational investment affect an aging society decades later?',
        options: [
          'It produces healthier, higher-earning adults better able to fund and care for an older population',
          'It shrinks future tax bases permanently',
          'It raises preventable chronic disease rates',
          'It lowers civic participation in elections',
        ],
        correctIndex: 0,
        explanation: 'Investing in youth is one of the few policies that reduces future fiscal strain across other categories.',
      },
      {
        id: 'ex-e3',
        prompt: 'What is the core cause of credit traps in low-income communities?',
        options: [
          'High informal interest rates drain earnings before productive assets or savings can accumulate',
          'Lack of customer demand for food or housing',
          'Cooperative credit unions charging 0% fees',
          'Excessive public investment in transit',
        ],
        correctIndex: 0,
        explanation: 'Predatory borrowing costs turn viable micro-enterprises into perpetual debt cycles.',
      },
    ],
  },
];

export const INITIAL_LAB_CHALLENGES: LabChallenge[] = [
  {
    id: 'lab-water-filter',
    title: 'Gravity-Fed Multi-Stage Watershed Filter',
    missionId: 'urban-pollution',
    domains: ['systems', 'physics'],
    duration: '2 Studio Sessions · Team of 3',
    materials: ['Clear acrylic column', 'Activated biochar', 'Graded sand & gravel', 'Turbidity & DO sensor kit'],
    brief:
      'Construct a physical layered bio-filter in the school Science Centre wet lab, test simulated urban storm runoff before and after filtration, and chart flow rate versus turbidity reduction.',
    milestones: [
      { id: 'm1', label: 'Measure baseline turbidity & pH of runoff sample', done: true },
      { id: 'm2', label: 'Assemble gravel, sand, and biochar strata', done: true },
      { id: 'm3', label: 'Record 3 timed filtration trials and plot efficiency curve', done: false },
    ],
    peerTeamCount: 4,
    joined: true,
  },
  {
    id: 'lab-rover-rig',
    title: 'Cardboard & Dowel Rocker-Bogie Rover Build',
    missionId: 'colonising-mars',
    domains: ['physics', 'arts'],
    duration: '3 Studio Sessions · Team of 4',
    materials: ['Laser-cut birch links', '6 high-torque DC geared wheels', 'Central differential pivot', 'Obstacle ramp (15 cm boulders)'],
    brief:
      'Build a working scale rocker-bogie rover chassis inspired by Space Center Houston’s NASA exhibits and climb an obstacle twice its wheel diameter without spilling a cup of water mounted on the deck.',
    milestones: [
      { id: 'r1', label: 'Cut and pin left/right rocker-bogie geometry', done: false },
      { id: 'r2', label: 'Mount central differential bar and check tilt averaging', done: false },
      { id: 'r3', label: 'Pass the 15 cm boulder crawl stability challenge', done: false },
    ],
    peerTeamCount: 6,
    joined: false,
  },
  {
    id: 'lab-ambient-poster',
    title: 'Transit-Stop Ambient Learning Exhibit',
    missionId: 'resilient-cities',
    domains: ['arts', 'philosophy'],
    duration: '2 Studio Sessions · Solo or Pair',
    materials: ['A1 poster board', 'Visual data kit', 'Neighborhood field interviews'],
    brief:
      'Redesign one commercial billboard near your school into a luminous still illustration that teaches a scientific or civic idea in under 8 seconds of viewing.',
    milestones: [
      { id: 'a1', label: 'Interview 5 neighbors on a question they wonder about daily', done: false },
      { id: 'a2', label: 'Sketch 3 visual metaphors with zero wall-of-text clutter', done: false },
      { id: 'a3', label: 'Exhibit final piece in the school gallery for peer critique', done: false },
    ],
    peerTeamCount: 5,
    joined: false,
  },
];

export const INITIAL_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'port-1',
    title: 'Bayview Creek Biochar Filter Test Report',
    kind: 'Field Experiment',
    missionId: 'urban-pollution',
    summary:
      'Tested three biochar grain sizes against local stormwater runoff; reduced turbidity by 84% while keeping flow rate above 120 mL/min.',
    utilityReflection:
      'Showed our neighborhood council a low-cost bioswale design that could filter parking-lot runoff before it reaches the creek.',
    createdAt: 'Nov 2026',
    peerEndorsements: 9,
  },
  {
    id: 'port-2',
    title: 'Why Our City Spends 9x More on Road Widening Than Youth Labs',
    kind: 'Essay',
    missionId: 'ending-poverty',
    summary:
      'Audited our municipal 2026 capital budget using the Children’s Share lens and built an interactive breakdown for student assembly.',
    utilityReflection:
      'Helped 40 classmates read a real city budget PDF for the first time and draft three questions for our local councillor.',
    createdAt: 'Oct 2026',
    peerEndorsements: 14,
  },
  {
    id: 'port-3',
    title: 'Ranked-Choice Cafeteria & Studio Equipment Vote',
    kind: 'Simulation Report',
    missionId: 'how-democracy-works',
    summary:
      'Replaced a polarized winner-take-all poll with a Condorcet-checked ranked ballot for our Science Commons tool budget.',
    utilityReflection:
      'Demonstrated how changing the voting rule doubled student satisfaction with the final equipment order.',
    createdAt: 'Sep 2026',
    peerEndorsements: 11,
  },
];

export const INITIAL_PEER_SUBMISSIONS: PeerSubmission[] = [
  {
    id: 'peer-1',
    studentName: 'Liam Okafor',
    projectTitle: 'Low-Cost Albedo Roof Tiles for Summer Classrooms',
    missionId: 'resilient-cities',
    summary:
      'Compared lime-washed recycled clay tiles against standard bitumen shingles under 3 hours of midday sun; recorded an 8.4°C interior drop.',
    evidenceNote: 'Includes IR thermometer time-series CSV and cost-per-square-meter breakdown.',
    reviewed: false,
  },
  {
    id: 'peer-2',
    studentName: 'Sofia Morales',
    projectTitle: 'Mars Greenhouse Closed-Loop Water Recycling Model',
    missionId: 'colonising-mars',
    summary:
      'Built a sealed terrarium condenser showing how plant transpiration can be recaptured with passive cold-plate geometry.',
    evidenceNote: 'Captured 91% of evaporated water over 7 days with zero electric pumps.',
    reviewed: false,
  },
  {
    id: 'peer-3',
    studentName: 'Devon Patel',
    projectTitle: 'Community Micro-Transit Fare Elasticity Study',
    missionId: 'urban-pollution',
    summary:
      'Surveyed 120 commuters and modeled how a 40% youth transit pass cut peak school-drop-off car congestion by 29%.',
    evidenceNote: 'Combines survey data with an interactive fuel-emissions spreadsheet.',
    reviewed: true,
    myFeedback:
      'Strong link between household budgets and local air quality—try adding a wetland buffer comparison for the bus depot lot.',
    myScores: { utility: 5, synthesis: 4, craft: 5 },
  },
];

export const INITIAL_DIAGNOSTIC_CASES: DiagnosticCase[] = [
  {
    id: 'diag-1',
    studentName: 'Jordan Reyes',
    lessonTitle: 'Seven Minutes of Terror: Mars Entry Physics',
    domain: 'physics',
    conceptGap: 'Confuses aerodynamic drag scaling with constant friction; assumes heavier heat shields always slow down faster.',
    source: 'Spot Test',
    scorePercent: 33,
    flaggedAt: '2 hours ago',
    status: 'Needs Guidance',
  },
  {
    id: 'diag-2',
    studentName: 'Amara Diallo',
    lessonTitle: 'Urban Heat Islands & Micro-Grid Fluid Flow',
    domain: 'systems',
    conceptGap: 'Understands surface albedo well, but misses how AC exhaust creates an outdoor waste-heat feedback loop.',
    source: 'Mock Exam',
    scorePercent: 60,
    flaggedAt: '5 hours ago',
    status: 'Needs Guidance',
  },
  {
    id: 'diag-3',
    studentName: 'Noah Lindholm',
    lessonTitle: 'Seven Minutes of Terror: Mars Entry Physics',
    domain: 'physics',
    conceptGap: 'Struggling to connect velocity-squared kinetic energy to shallow vs. steep atmospheric entry corridors.',
    source: 'Spot Test',
    scorePercent: 33,
    flaggedAt: 'Yesterday',
    status: 'Lab Scheduled',
    teacherNote: 'Scheduled tabletop wind-tunnel drag demo in Studio B at 14:30.',
  },
  {
    id: 'diag-4',
    studentName: 'Priya Nair',
    lessonTitle: 'Rocker-Bogie Mechanics: Climbing Martian Boulders',
    domain: 'physics',
    conceptGap: 'Pin placement on the central differential bar reversed pitch averaging during physical build.',
    source: 'Lab Check-in',
    scorePercent: 55,
    flaggedAt: 'Yesterday',
    status: 'Resolved',
    teacherNote: 'Walked through 3-bar linkage geometry together; prototype cleared the 15 cm ramp.',
  },
];

export const INITIAL_COUNCIL_PROPOSALS: CouncilProposal[] = [
  {
    id: 'prop-1',
    title: 'Replace Isolated Trigonometry Drills with Orbital & Architectural Geometry Studio',
    authorName: 'Dr. Maya Lin',
    authorCredential: 'PhD Applied Mathematics · National Mathematical Society',
    domains: ['physics', 'systems', 'arts'],
    missionIds: ['colonising-mars', 'resilient-cities'],
    stage: 'Consensus Bottleneck',
    summary:
      'Restructure secondary trigonometry around three concrete spatial problems: Mars entry corridor vectors, bridge truss tension, and acoustic dome design—keeping full mathematical rigor while eliminating disconnected worksheet repetition.',
    utilityJustification:
      'Helps students see angles and wave functions as tools to build stable structures, navigate space, and design sound/light—rather than abstract symbols memorized for Friday quizzes.',
    approvals: 38,
    revisions: 7,
    oppositions: 4,
    arguments: [
      {
        id: 'arg-1',
        authorName: 'Dr. Aris Thorne',
        credential: 'PhD Aerospace Physics',
        stance: 'Support',
        body: 'Students retain sine/cosine decomposition 2.4x longer in spot tests when tied to entry-angle force vectors and physical trusses.',
        timestamp: '2 days ago',
      },
      {
        id: 'arg-2',
        authorName: 'Prof. Henrik Solberg',
        credential: 'PhD Pure Mathematics',
        stance: 'Refinement',
        body: 'Strongly support the mission framing, provided we keep one dedicated proof studio so students also appreciate why trigonometric identities hold universally.',
        timestamp: '1 day ago',
      },
    ],
  },
  {
    id: 'prop-2',
    title: 'Add "Children’s Share & Public Budget Literacy" as a Core Civic Economics Module',
    authorName: 'Prof. Kwame Mensah',
    authorCredential: 'PhD Economic History · Public Finance Fellow',
    domains: ['economics', 'philosophy'],
    missionIds: ['ending-poverty', 'how-democracy-works'],
    stage: 'Open Deliberation',
    summary:
      'Equip 14–18 year olds to read real municipal and national budgets, distinguish nominal GDP percentages from constituency-protected spending, and evaluate compounding social investments.',
    utilityJustification:
      'Every future voter and taxpayer confronts budget claims every election cycle. Teaching budget literacy equips young citizens to choose wisely, question shallow headlines, and advocate for long-term public goods.',
    approvals: 24,
    revisions: 8,
    oppositions: 5,
    arguments: [
      {
        id: 'arg-3',
        authorName: 'Dr. Soren Lindqvist',
        credential: 'PhD Political Philosophy',
        stance: 'Support',
        body: 'Vital bridge between ethics and quantitative civics—children learn directly how institutions distribute power across generations.',
        timestamp: '3 days ago',
      },
      {
        id: 'arg-4',
        authorName: 'Dr. Clara Rossi',
        credential: 'PhD Macroeconomics',
        stance: 'Refinement',
        body: 'Recommend pairing national federal budgets with local city council spreadsheets so students can audit infrastructure right outside their school gate.',
        timestamp: '16 hours ago',
      },
    ],
  },
  {
    id: 'prop-3',
    title: 'Mandatory Wet-Lab Watershed Chemistry Inside Every Urban Sustainability Mission',
    authorName: 'Dr. Elena Vance',
    authorCredential: 'PhD Environmental Chemistry',
    domains: ['systems', 'physics', 'economics'],
    missionIds: ['urban-pollution'],
    stage: 'Adopted',
    summary:
      'Require that digital pollution simulations always pair with a hands-on Science Centre water-sampling and bio-filtration build using local municipal water data.',
    utilityJustification:
      'Knowledge without physical contact stays theoretical. Testing real water samples teaches students experimental rigor, environmental stewardship, and how to verify public safety data themselves.',
    approvals: 49,
    revisions: 6,
    oppositions: 3,
    arguments: [
      {
        id: 'arg-5',
        authorName: 'Nadia Al-Mansoor',
        credential: 'MArch Civic Urbanism',
        stance: 'Support',
        body: 'Students who physically measure turbidity in a local creek immediately become our sharpest voices in city resilience workshops.',
        timestamp: '5 days ago',
      },
    ],
  },
  {
    id: 'prop-4',
    title: 'Integrate Civic Visual Design & Anti-Propaganda Art into Media Literacy',
    authorName: 'Dr. Soren Lindqvist',
    authorCredential: 'PhD Political Philosophy & Media Ethics',
    domains: ['arts', 'philosophy', 'systems'],
    missionIds: ['how-democracy-works', 'resilient-cities'],
    stage: 'Open Deliberation',
    summary:
      'Pair algorithmic information-theory lessons with hands-on visual design studios where students analyze persuasive advertising and build high-craft public educational posters.',
    utilityJustification:
      'Helps students see how commercial and political imagery shapes desire, enabling clearer personal choices and more thoughtful public discourse.',
    approvals: 21,
    revisions: 5,
    oppositions: 4,
    arguments: [
      {
        id: 'arg-6',
        authorName: 'Dr. Maya Lin',
        credential: 'PhD Applied Mathematics',
        stance: 'Support',
        body: 'Combining statistical literacy with visual design makes misleading charts and clickbait incentives unmistakable.',
        timestamp: '1 day ago',
      },
    ],
  },
];
