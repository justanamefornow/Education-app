export type ThemeMode = 'dark' | 'light';

export type AppRole = 'student' | 'teacher' | 'council';

export type StudentTab =
  | 'exhibits'
  | 'sparks'
  | 'skill-tree'
  | 'creators'
  | 'dossier';

export type TeacherTab = 'studio' | 'analytics' | 'guardian';

export type MediaFormat =
  | 'Playable Lab'
  | 'Cinema Video'
  | '60s Spark'
  | 'Podcast';

export type AgeGroupId =
  | 'ages-5-7'
  | 'ages-8-10'
  | 'ages-11-13'
  | 'ages-14-16'
  | 'ages-17-19';

export type GradeSelection = 'all' | AgeGroupId;

export type KnowledgePillarId =
  | 'philosophy-maths-science'
  | 'health-psychology'
  | 'politics-law-economics-society'
  | 'futurism-technology'
  | 'communication-design-arts-literature'
  | 'history-anthropology'
  | 'gen-realities'
  | 'business-commerce';

export interface KnowledgePillarInfo {
  id: KnowledgePillarId;
  roman: string;
  name: string;
  shortName: string;
  summary: string;
  facultyName: string;
  accentHex: string;
  coverImage: string;
  coverAlt: string;
}

export interface AgeGroupConfig {
  id: AgeGroupId;
  label: string;
  shortLabel: string;
  ageRange: string;
  subtitle: string;
  feedHeading: string;
  getStartedHeading: string;
  arcadeHeading: string;
  mandatoryHeading: string;
  cardScale: 'playful' | 'balanced' | 'analytical';
}

export type LearningMoodId =
  | 'quick-spark'
  | 'hands-on-lab'
  | 'arcade-play'
  | 'deep-dive'
  | 'creative-build';

export interface LearningMoodInfo {
  id: LearningMoodId;
  label: string;
  description: string;
}

export type DomainId =
  | 'systems'
  | 'physics'
  | 'economics'
  | 'philosophy'
  | 'arts';

export type MissionId =
  | 'urban-pollution'
  | 'colonising-mars'
  | 'ending-poverty'
  | 'how-democracy-works'
  | 'resilient-cities';

export type ContentType = 'Video Lesson' | 'Interactive Simulation' | 'Lab Mission';

export type SimulationKind = 'pollution' | 'mars-rover' | 'public-budget';

export interface DomainInfo {
  id: DomainId;
  name: string;
  shortName: string;
  accentHex: string;
  barClass: string;
  textClass: string;
}

export interface MissionInfo {
  id: MissionId;
  title: string;
  tagline: string;
  domains: DomainId[];
  realWorldQuestion: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonChapter {
  title: string;
  timestamp: string;
  summary: string;
  keyTakeaway: string;
}

export interface TeacherProfile {
  id: string;
  name: string;
  credentials: string;
  city: string;
  style: string;
  primaryDomain: DomainId;
  domains: DomainId[];
  masteryRate: number; // 0 - 100 verified spot test percentage
  spotTestSamples: number;
  studentViews: number;
  completionRate: number; // 0 - 100
  guardianHelpfulness: number; // 0 - 5.0
  guardianSessions: number;
  avatarInitials: string;
  accentTone: 'cyan' | 'emerald' | 'gold' | 'magenta';
  bio: string;
}

export type InterestTagId =
  | 'space-mars'
  | 'clean-planet'
  | 'cities-art'
  | 'money-fairness'
  | 'democracy-games'
  | 'robots-motion'
  | 'coding-ai'
  | 'ocean-bio'
  | 'music-sound'
  | 'human-body'
  | 'history-myths'
  | 'game-design'
  | 'quantum-light'
  | 'food-chem';

export interface InterestTagInfo {
  id: InterestTagId;
  label: string;
  category: string;
  tagline: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  dotColor: string;
}

export type ArtworkVariant =
  | 'pollution-basin'
  | 'mars-trajectory'
  | 'budget-scales'
  | 'civic-agora'
  | 'grid-network'
  | 'ocean-currents'
  | 'rover-chassis'
  | 'city-commons'
  | 'energy-lens'
  | 'health-neuro'
  | 'history-archive'
  | 'business-desk'
  | 'national-portal';

export interface LessonModule {
  id: string;
  title: string;
  subtitle: string;
  contentType: ContentType;
  mediaFormat?: MediaFormat;
  missionId: MissionId;
  domains: DomainId[];
  interestTags: InterestTagId[];
  relatedLessonIds: string[];
  teacherId: string;
  durationMinutes: number;
  xpReward: number;
  cherryReward: number;
  gemReward: number;
  difficulty: 'Explorer' | 'Builder' | 'Pioneer';
  utilityStatement: string;
  utilityLens: {
    see: string;
    think: string;
    build: string;
  };
  simulationKind: SimulationKind;
  artworkVariant: ArtworkVariant;
  chapters: LessonChapter[];
  activeRecall: QuizQuestion[];
  spotTestBank: QuizQuestion[];
  views: number;
  isUserPublished?: boolean;
  isMandatory?: boolean;
  mandatoryTrack?: string;
  ageGroups?: AgeGroupId[];
  moods?: LearningMoodId[];
  // 8-Pillar Universal Taxonomy, Dependency DAG & University System metadata
  pillarId?: KnowledgePillarId;
  courseCode?: string;
  credits?: number;
  universityLevel?: '100 · Foundation' | '200 · Core' | '300 · Seminar' | '400 · Fellowship';
  prerequisiteIds?: string[];
  conceptTags?: string[];
  // Game-like Prerequisite Gating & Motion Previews
  requiredXp?: number;
  gatedByPrerequisites?: boolean;
  previewMediaUrl?: string;
  previewMediaKind?: 'gif' | 'video' | 'audio';
}

export interface ExhibitUnlockStatus {
  unlocked: boolean;
  isGated: boolean;
  missingPrereqIds: string[];
  missingPrereqs: LessonModule[];
  requiredXp: number;
  currentXp: number;
  xpRemaining: number;
  shortReason: string;
}

export interface SparkItem {
  id: string;
  title: string;
  hook: string;
  insight: string;
  durationSeconds: number;
  domain: DomainId;
  teacherId: string;
  artworkVariant: ArtworkVariant;
  linkedLessonId: string;
  viewsLabel: string;
  microQuestion: {
    prompt: string;
    options: [string, string, string];
    correctIndex: number;
    explanation: string;
  };
}

export interface PodcastEpisode {
  id: string;
  episodeCode: string;
  title: string;
  subtitle: string;
  durationSeconds: number;
  durationLabel: string;
  domain: DomainId;
  teacherId: string;
  linkedLessonId: string;
  waveform: number[];
  transcriptSnippet: string;
}

export interface DependencyChainSummary {
  directPrerequisites: LessonModule[];
  upstreamChain: LessonModule[];
  unlocks: LessonModule[];
  missingPrerequisites: LessonModule[];
  isReady: boolean;
}

export interface RabbitHoleRecommendation {
  lesson: LessonModule;
  score: number;
  relationKind: 'unlocks-next' | 'prerequisite' | 'same-pillar' | 'curiosity-leap';
  reason: string;
}

export interface UniversityProgram {
  id: string;
  degreeCode: string;
  title: string;
  faculty: string;
  pillarIds: KnowledgePillarId[];
  totalCredits: number;
  summary: string;
  capstoneTitle: string;
  courseIds: string[];
}

export interface MiniGameItem {
  id: string;
  title: string;
  tagline: string;
  genre: string;
  interestTags: InterestTagId[];
  ageGroups: AgeGroupId[];
  moods: LearningMoodId[];
  durationMinutes: number;
  playersCount: number;
  cherryReward: number;
  gemReward: number;
  artworkVariant: ArtworkVariant;
  relatedLessonId: string;
  errorCode: string;
  errorDetails: string;
}

export interface EarnedBadge {
  id: string;
  title: string;
  description: string;
  earnedAt: string;
  domain: DomainId;
  verificationNote?: string;
}

export interface LabChallenge {
  id: string;
  title: string;
  missionId: MissionId;
  domains: DomainId[];
  duration: string;
  materials: string[];
  brief: string;
  milestones: { id: string; label: string; done: boolean }[];
  peerTeamCount: number;
  joined: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  kind: 'Physical Build' | 'Simulation Report' | 'Essay' | 'Field Experiment';
  missionId: MissionId;
  summary: string;
  utilityReflection: string;
  createdAt: string;
  peerEndorsements: number;
}

export interface PeerSubmission {
  id: string;
  studentName: string;
  projectTitle: string;
  missionId: MissionId;
  summary: string;
  evidenceNote: string;
  reviewed: boolean;
  myFeedback?: string;
  myScores?: { utility: number; synthesis: number; craft: number };
}

export interface StudentProfile {
  name: string;
  callsign: string;
  schoolHub: string;
  headline?: string;
  biography?: string;
  cherries: number;
  gems: number;
  streakDays: number;
  selectedInterests: InterestTagId[];
  domainXp: Record<DomainId, number>;
  completedLessonIds: string[];
  passedExamIds: string[];
  spotTestsCompleted: number;
  spotTestAverage: number;
  badges: EarnedBadge[];
}

export interface DiagnosticCase {
  id: string;
  studentName: string;
  lessonTitle: string;
  domain: DomainId;
  conceptGap: string;
  source: 'Spot Test' | 'Mock Exam' | 'Lab Check-in';
  scorePercent: number;
  flaggedAt: string;
  status: 'Needs Guidance' | 'Lab Scheduled' | 'Resolved';
  teacherNote?: string;
}

export interface CouncilArgument {
  id: string;
  authorName: string;
  credential: string;
  stance: 'Support' | 'Refinement' | 'Concern';
  body: string;
  timestamp: string;
}

export interface CouncilProposal {
  id: string;
  title: string;
  authorName: string;
  authorCredential: string;
  domains: DomainId[];
  missionIds: MissionId[];
  stage: 'Open Deliberation' | 'Consensus Bottleneck' | 'Adopted';
  summary: string;
  utilityJustification: string;
  approvals: number;
  revisions: number;
  oppositions: number;
  userVote?: 'approve' | 'revise' | 'oppose';
  arguments: CouncilArgument[];
}

export interface SpotTestRecord {
  id: string;
  teacherId: string;
  lessonId: string;
  lessonTitle: string;
  score: number;
  total: number;
  percent: number;
  previousMastery: number;
  newMastery: number;
  timestamp: string;
}

export interface NewModuleDraft {
  title: string;
  subtitle: string;
  contentType: ContentType;
  mediaFormat?: MediaFormat;
  missionId: MissionId;
  domains: DomainId[];
  durationMinutes: number;
  utilityStatement: string;
  simulationKind: SimulationKind;
  spotQuestionPrompt: string;
  spotOptions: [string, string, string, string];
  spotCorrectIndex: number;
  spotExplanation: string;
  prerequisiteLessonId?: string;
  requiredXp?: number;
  previewMediaUrl?: string;
  previewMediaKind?: 'gif' | 'video' | 'audio';
}
