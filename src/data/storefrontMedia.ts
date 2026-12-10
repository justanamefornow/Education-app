import type { DomainId, MediaFormat, PodcastEpisode, SparkItem } from '../types';

export interface MineralPigment {
  id: DomainId;
  mineralName: string;
  domainLabel: string;
  hex: string;
  rgb: string;
  softBorder: string;
}

/**
 * Refined mineral pigments used for Adaptive Ambient Lighting across
 * the Dark Ceramic obsidian canvas.
 */
export const DOMAIN_MINERALS: Record<DomainId, MineralPigment> = {
  systems: {
    id: 'systems',
    mineralName: 'Verdigris',
    domainLabel: 'Ecology & Systems',
    hex: '#2E8B7A',
    rgb: '46, 139, 122',
    softBorder: 'rgba(46, 139, 122, 0.34)',
  },
  physics: {
    id: 'physics',
    mineralName: 'Cobalt',
    domainLabel: 'Physics & Engineering',
    hex: '#3B6FD8',
    rgb: '59, 111, 216',
    softBorder: 'rgba(59, 111, 216, 0.34)',
  },
  economics: {
    id: 'economics',
    mineralName: 'Terracotta',
    domainLabel: 'History & Economics',
    hex: '#C4633E',
    rgb: '196, 99, 62',
    softBorder: 'rgba(196, 99, 62, 0.34)',
  },
  philosophy: {
    id: 'philosophy',
    mineralName: 'Deep Cyan',
    domainLabel: 'Philosophy & Systems',
    hex: '#248EA6',
    rgb: '36, 142, 166',
    softBorder: 'rgba(36, 142, 166, 0.34)',
  },
  arts: {
    id: 'arts',
    mineralName: 'Ochre',
    domainLabel: 'Design & Civic Arts',
    hex: '#B8894A',
    rgb: '184, 137, 74',
    softBorder: 'rgba(184, 137, 74, 0.34)',
  },
};

export interface ExhibitGateSpec {
  requiredXp?: number;
  gatedByPrerequisites: boolean;
  mediaFormat: MediaFormat;
}

/**
 * Explicit game-like unlock gates & storefront format assignments.
 * Starting student has 2,290 XP and completed ['les-urban-river', 'les-voting-paradox'].
 * These rules keep foundational labs immediately open while gating 5 flagship advanced
 * exhibits behind genuine prerequisites & XP thresholds.
 */
export const EXHIBIT_GATE_MAP: Record<string, ExhibitGateSpec> = {
  'les-urban-river': {
    gatedByPrerequisites: false,
    mediaFormat: 'Playable Lab',
  },
  'les-childrens-share': {
    gatedByPrerequisites: false,
    mediaFormat: 'Playable Lab',
  },
  'les-mars-edl': {
    requiredXp: 2400,
    gatedByPrerequisites: true,
    mediaFormat: 'Playable Lab',
  },
  'les-rover-chassis': {
    requiredXp: 2550,
    gatedByPrerequisites: true,
    mediaFormat: 'Playable Lab',
  },
  'les-information-ecosystems': {
    requiredXp: 2420,
    gatedByPrerequisites: true,
    mediaFormat: 'Playable Lab',
  },
  'les-ambient-cities': {
    requiredXp: 2400,
    gatedByPrerequisites: true,
    mediaFormat: 'Cinema Video',
  },
  'les-supply-chains': {
    requiredXp: 2450,
    gatedByPrerequisites: true,
    mediaFormat: 'Cinema Video',
  },
  'les-mandatory-systems': {
    gatedByPrerequisites: false,
    mediaFormat: 'Playable Lab',
  },
  'les-mandatory-evidence': {
    gatedByPrerequisites: false,
    mediaFormat: 'Cinema Video',
  },
  'les-mandatory-money': {
    gatedByPrerequisites: false,
    mediaFormat: 'Cinema Video',
  },
  'les-urban-heat': {
    gatedByPrerequisites: false,
    mediaFormat: 'Cinema Video',
  },
  'les-neuro-sleep': {
    gatedByPrerequisites: false,
    mediaFormat: 'Cinema Video',
  },
  'les-coding-ai': {
    gatedByPrerequisites: false,
    mediaFormat: 'Playable Lab',
  },
  'les-maritime-trade': {
    gatedByPrerequisites: false,
    mediaFormat: 'Cinema Video',
  },
  'les-voting-paradox': {
    gatedByPrerequisites: false,
    mediaFormat: 'Cinema Video',
  },
  'les-microfinance-history': {
    gatedByPrerequisites: false,
    mediaFormat: 'Cinema Video',
  },
};

/**
 * Curated 9:16 Vertical Sparks — 60-second kinetic visual concepts
 * and single-question micro-challenges.
 */
export const SPARK_ITEMS: SparkItem[] = [
  {
    id: 'spark-aerobraking',
    title: 'Why Mars Air Is Too Thin to Brake Alone',
    hook: '1% of Earth atmosphere still burns titanium at 20,000 km/h.',
    insight:
      'Martian air is thick enough to turn a lander into plasma, yet too thin to slow a heavy rover below supersonic speed with a parachute alone—forcing a three-stage sky-crane handoff.',
    durationSeconds: 54,
    domain: 'physics',
    teacherId: 't-takahashi',
    artworkVariant: 'mars-trajectory',
    linkedLessonId: 'les-mars-edl',
    viewsLabel: '148k',
    microQuestion: {
      prompt: 'Why does Mars require a retro-rocket stage after the parachute?',
      options: [
        'Thin atmosphere leaves terminal velocity too high for safe touchdown',
        'Martian gravity is four times stronger than Earth’s',
        'Parachutes cannot deploy in cold temperatures',
      ],
      correctIndex: 0,
      explanation:
        'At 1% of Earth surface density, aerodynamic drag plateaus well above safe landing speed.',
    },
  },
  {
    id: 'spark-eutrophication',
    title: 'How One Runoff Spike Suffocates a River',
    hook: 'Fertilizer turns clear water emerald—then strips every drop of oxygen.',
    insight:
      'Excess nitrates trigger explosive algae blooms; when the bloom dies, decomposing bacteria consume dissolved oxygen faster than rapids can replenish it.',
    durationSeconds: 48,
    domain: 'systems',
    teacherId: 't-vance',
    artworkVariant: 'pollution-basin',
    linkedLessonId: 'les-urban-river',
    viewsLabel: '112k',
    microQuestion: {
      prompt: 'What actually consumes the river’s dissolved oxygen after an algae bloom?',
      options: [
        'Decomposing bacteria breaking down dead algae biomass',
        'Sunlight evaporating oxygen molecules directly',
        'Fish swimming upstream faster',
      ],
      correctIndex: 0,
      explanation:
        'Microbial respiration during decomposition crashes dissolved oxygen below 4 mg/L.',
    },
  },
  {
    id: 'spark-condorcet',
    title: 'When Every Voter Is Rational Yet the Group Loops',
    hook: 'Rock-Paper-Scissors hides inside ordinary three-candidate ballots.',
    insight:
      'Condorcet’s Paradox proves majority preferences can cycle A > B > C > A—meaning whoever sets the voting agenda can quietly pick the winner.',
    durationSeconds: 58,
    domain: 'philosophy',
    teacherId: 't-lin',
    artworkVariant: 'civic-agora',
    linkedLessonId: 'les-voting-paradox',
    viewsLabel: '94k',
    microQuestion: {
      prompt: 'What does Condorcet’s Paradox demonstrate about majority voting?',
      options: [
        'The aggregation rule and ballot order can decide the winner without any voter changing views',
        'Voters always choose randomly in three-way races',
        'Deliberation eliminates every possible disagreement',
      ],
      correctIndex: 0,
      explanation:
        'Institutional design governs how individual preferences turn into collective outcomes.',
    },
  },
  {
    id: 'spark-sleep-glymphatic',
    title: 'The Nightly Rinse Inside Your Brain',
    hook: 'Neurons shrink 20% during slow-wave sleep to open fluid channels.',
    insight:
      'Cerebrospinal fluid flushes metabolic waste while hippocampal ripples replay fragile daytime memories into durable cortical networks.',
    durationSeconds: 51,
    domain: 'systems',
    teacherId: 't-vance',
    artworkVariant: 'health-neuro',
    linkedLessonId: 'les-neuro-sleep',
    viewsLabel: '186k',
    microQuestion: {
      prompt: 'Why does spacing practice across sleep cycles outperform one-night cramming?',
      options: [
        'Slow-wave and REM cycles physically replay and stabilize newly wired synapses',
        'Cramming permanently damages short-term vision',
        'Neurons only store facts learned before noon',
      ],
      correctIndex: 0,
      explanation:
        'Sleep consolidation transfers temporary hippocampal traces into long-term knowledge.',
    },
  },
  {
    id: 'spark-childrens-share',
    title: 'Who Speaks for Citizens Who Cannot Vote?',
    hook: 'Read any national budget as a ledger of organized political power.',
    insight:
      'Because children cannot lobby, donate, or strike, comparing generational spending shares reveals blind spots hidden behind headline GDP ratios.',
    durationSeconds: 60,
    domain: 'economics',
    teacherId: 't-mensah',
    artworkVariant: 'budget-scales',
    linkedLessonId: 'les-childrens-share',
    viewsLabel: '79k',
    microQuestion: {
      prompt: 'Why is early human-capital spending unusual in a 20-year national budget?',
      options: [
        'It reduces downstream healthcare, welfare, and civic instability costs over decades',
        'It pays for itself within a single fiscal quarter',
        'It removes the need for infrastructure maintenance',
      ],
      correctIndex: 0,
      explanation:
        'Formative investments compound into healthier, higher-agency future cohorts.',
    },
  },
  {
    id: 'spark-albedo-cooling',
    title: 'Cooling a City Block by 6°C Without AC',
    hook: 'Dark asphalt traps afternoon sun and radiates it back at midnight.',
    insight:
      'Pairing high-albedo roofs with shade canopies and evapotranspiration turns passive street geometry into silent, zero-emission cooling.',
    durationSeconds: 46,
    domain: 'arts',
    teacherId: 't-almansoor',
    artworkVariant: 'grid-network',
    linkedLessonId: 'les-urban-heat',
    viewsLabel: '88k',
    microQuestion: {
      prompt: 'How do urban street trees cool neighborhoods beyond blocking direct sunlight?',
      options: [
        'Evapotranspiration absorbs latent heat as leaves release water vapor',
        'Tree bark converts carbon dioxide into ice',
        'Roots pump cold air from underground aquifers',
      ],
      correctIndex: 0,
      explanation:
        'Phase-change evaporation draws thermal energy directly out of the urban canopy.',
    },
  },
];

/**
 * Tactile Dark Ceramic Audio Briefings & Podcasts
 */
export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'pod-science-centres',
    episodeCode: 'EP. 14',
    title: 'Inside the Tactile Museum: Why Hands Remember What Slides Forget',
    subtitle: 'Designing everyday civic spaces after Cape Town Science Centre & Exploratorium craft.',
    durationSeconds: 860,
    durationLabel: '14:20',
    domain: 'arts',
    teacherId: 't-almansoor',
    linkedLessonId: 'les-ambient-cities',
    waveform: [26, 48, 72, 42, 84, 66, 92, 54, 38, 76, 88, 60, 44, 70, 96, 62, 48, 80, 56, 36, 68, 78, 52, 40],
    transcriptSnippet:
      'When a visitor turns a physical brass crank and watches a wave interfere in real time, curiosity stops feeling like homework and becomes agency.',
  },
  {
    id: 'pod-goodhart-feeds',
    episodeCode: 'EP. 11',
    title: 'Goodhart’s Law & The Architecture of Honest Algorithms',
    subtitle: 'Why randomised mastery spot-tests beat clickbait engagement loops.',
    durationSeconds: 1110,
    durationLabel: '18:30',
    domain: 'philosophy',
    teacherId: 't-lin',
    linkedLessonId: 'les-information-ecosystems',
    waveform: [34, 62, 50, 78, 90, 46, 58, 86, 74, 42, 68, 94, 52, 64, 80, 48, 72, 88, 60, 44, 56, 70, 46, 32],
    transcriptSnippet:
      'Whatever metric a platform rewards becomes gravity. Anchor ranking to verified retention, and clarity outperforms outrage every time.',
  },
  {
    id: 'pod-mars-corridor',
    episodeCode: 'EP. 09',
    title: 'Entry Corridors: Walking the Razor’s Edge Above Jezero Crater',
    subtitle: 'A field conversation with propulsion engineers on velocity squared and thermal margin.',
    durationSeconds: 985,
    durationLabel: '16:25',
    domain: 'physics',
    teacherId: 't-takahashi',
    linkedLessonId: 'les-mars-edl',
    waveform: [40, 54, 88, 76, 62, 95, 70, 48, 82, 90, 58, 44, 78, 86, 64, 50, 74, 92, 66, 52, 68, 58, 42, 30],
    transcriptSnippet:
      'Half a degree too shallow and your spacecraft skips into deep space; half a degree too steep and peak heating doubles.',
  },
  {
    id: 'pod-monsoon-credit',
    episodeCode: 'EP. 06',
    title: 'Monsoon Ledgers: Trust Networks Across the Indian Ocean',
    subtitle: 'How medieval maritime guilds solved cross-border credit centuries before modern banks.',
    durationSeconds: 1240,
    durationLabel: '20:40',
    domain: 'economics',
    teacherId: 't-mensah',
    linkedLessonId: 'les-maritime-trade',
    waveform: [28, 44, 64, 82, 56, 70, 88, 60, 46, 74, 84, 92, 58, 50, 76, 68, 86, 54, 42, 66, 78, 60, 48, 34],
    transcriptSnippet:
      'Reputation systems, shared maritime law, and seasonal wind clocks let merchants trade across three continents without armed escorts.',
  },
];
