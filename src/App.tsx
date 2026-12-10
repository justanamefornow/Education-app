import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Headphones,
  Pause,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { EXTRA_LESSONS } from './data/catalogExtensions';
import { PILLAR_EXPANSION_LESSONS } from './data/knowledgeTaxonomy';
import {
  INITIAL_COUNCIL_PROPOSALS,
  INITIAL_DIAGNOSTIC_CASES,
  INITIAL_LAB_CHALLENGES,
  INITIAL_LESSONS,
  INITIAL_PEER_SUBMISSIONS,
  INITIAL_PORTFOLIO,
  INITIAL_STUDENT,
  INITIAL_TEACHERS,
  type FoundationalExam,
} from './data/seedData';
import {
  DOMAIN_MINERALS,
  PODCAST_EPISODES,
  SPARK_ITEMS,
} from './data/storefrontMedia';
import {
  detectNewlyUnlockedExhibits,
  enrichLessonWithTaxonomy,
  evaluateExhibitUnlock,
} from './lib/knowledgeEngine';
import {
  applyCouncilVote,
  awardDomainXp,
  calculateQuickQuizRewards,
  getLevelInfo,
  getTotalXp,
  recalculateTeacherMastery,
} from './lib/progression';
import type {
  AppRole,
  CouncilArgument,
  CouncilProposal,
  DiagnosticCase,
  DomainId,
  GradeSelection,
  InterestTagId,
  LabChallenge,
  LessonModule,
  MissionId,
  NewModuleDraft,
  PeerSubmission,
  PodcastEpisode,
  PortfolioItem,
  SparkItem,
  SpotTestRecord,
  StudentProfile,
  StudentTab,
  TeacherProfile,
} from './types';
import { DiscoveryFeed } from './components/student/DiscoveryFeed';
import { SparksView } from './components/student/SparksView';
import { SparksPlayerModal } from './components/student/SparksPlayerModal';
import { KnowledgeWikiGraph } from './components/student/KnowledgeWikiGraph';
import { LessonPlayer } from './components/student/LessonPlayer';
import { TeacherLeaderboard } from './components/student/TeacherLeaderboard';
import { DigitalLanyard } from './components/student/DigitalLanyard';
import { UnlockQuestDrawer } from './components/student/UnlockQuestDrawer';
import { QuickQuizModal } from './components/student/QuickQuizModal';
import { SpotTestModal } from './components/SpotTestModal';
import { TeacherWorkspace } from './components/teacher/TeacherWorkspace';
import { ExpertCouncilView } from './components/council/ExpertCouncilView';

function mapMissionToInterestTags(
  missionId: MissionId,
  domains: DomainId[]
): InterestTagId[] {
  const tags = new Set<InterestTagId>();
  if (missionId === 'colonising-mars') tags.add('space-mars');
  if (missionId === 'urban-pollution') tags.add('clean-planet');
  if (missionId === 'ending-poverty') tags.add('money-fairness');
  if (missionId === 'how-democracy-works') tags.add('democracy-games');
  if (missionId === 'resilient-cities') tags.add('cities-art');
  if (domains.includes('physics')) tags.add('robots-motion');
  if (domains.includes('arts')) tags.add('cities-art');
  return Array.from(tags);
}

const COMBINED_INITIAL_LESSONS: LessonModule[] = [
  ...INITIAL_LESSONS,
  ...EXTRA_LESSONS,
  ...PILLAR_EXPANSION_LESSONS,
].map(enrichLessonWithTaxonomy);

export default function App() {
  const [role, setRole] = useState<AppRole>('student');
  const [studentTab, setStudentTab] = useState<StudentTab>('exhibits');
  const [gradeSelection, setGradeSelection] = useState<GradeSelection>('all');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [rabbitHoleTrail, setRabbitHoleTrail] = useState<string[]>([]);

  // Adaptive Ambient Mineral Lighting domain
  const [ambientDomain, setAmbientDomain] = useState<DomainId>('systems');

  // Core unified application state
  const [teachers, setTeachers] = useState<TeacherProfile[]>(INITIAL_TEACHERS);
  const [lessons, setLessons] = useState<LessonModule[]>(COMBINED_INITIAL_LESSONS);
  const [student, setStudent] = useState<StudentProfile>(INITIAL_STUDENT);
  const [labs, setLabs] = useState<LabChallenge[]>(INITIAL_LAB_CHALLENGES);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(INITIAL_PORTFOLIO);
  const [peerSubmissions, setPeerSubmissions] =
    useState<PeerSubmission[]>(INITIAL_PEER_SUBMISSIONS);
  const [diagnostics, setDiagnostics] =
    useState<DiagnosticCase[]>(INITIAL_DIAGNOSTIC_CASES);
  const [proposals, setProposals] = useState<CouncilProposal[]>(
    INITIAL_COUNCIL_PROPOSALS
  );
  const [recentSpotTests, setRecentSpotTests] = useState<SpotTestRecord[]>([]);

  // Storefront overlays: Unlock Quest Drawer, Vertical Spark Player, Quick Quiz, Spot Test
  const [lockedDrawerLessonId, setLockedDrawerLessonId] = useState<string | null>(null);
  const [sparkModalIndex, setSparkModalIndex] = useState<number | null>(null);
  const [quickQuizOpen, setQuickQuizOpen] = useState(false);
  const [quickQuizLessonId, setQuickQuizLessonId] = useState<string>(
    COMBINED_INITIAL_LESSONS[0].id
  );
  const [spotTestOpen, setSpotTestOpen] = useState(false);
  const [spotLessonId, setSpotLessonId] = useState<string>(
    COMBINED_INITIAL_LESSONS[0].id
  );

  // Restrained "Knowledge Unlocked" brass toast notification
  const [unlockedToastLesson, setUnlockedToastLesson] =
    useState<LessonModule | null>(null);

  // Inline Audio Deck playback state (persists while browsing)
  const [activePodcastId, setActivePodcastId] = useState<string | null>(null);
  const [podcastPlaying, setPodcastPlaying] = useState(false);
  const [podcastProgressSec, setPodcastProgressSec] = useState(0);

  // Ensure Dark Ceramic mode is always applied on <html>
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  // Sync adaptive ambient mineral RGB token smoothly onto :root
  useEffect(() => {
    const mineral = DOMAIN_MINERALS[ambientDomain] ?? DOMAIN_MINERALS.systems;
    document.documentElement.style.setProperty('--ambient-rgb', mineral.rgb);
  }, [ambientDomain]);

  // Podcast inline playback timer
  const activePodcast = useMemo(
    () => PODCAST_EPISODES.find((p) => p.id === activePodcastId) ?? null,
    [activePodcastId]
  );

  useEffect(() => {
    if (!podcastPlaying || !activePodcast) return;
    const timer = window.setInterval(() => {
      setPodcastProgressSec((prev) =>
        prev + 1 >= activePodcast.durationSeconds ? 0 : prev + 1
      );
    }, 1000);
    return () => window.clearInterval(timer);
  }, [podcastPlaying, activePodcast]);

  // Auto-dismiss Knowledge Unlocked toast after 8s
  useEffect(() => {
    if (!unlockedToastLesson) return;
    const id = window.setTimeout(() => setUnlockedToastLesson(null), 8500);
    return () => window.clearTimeout(id);
  }, [unlockedToastLesson]);

  const totalXp = getTotalXp(student.domainXp);
  const levelInfo = getLevelInfo(totalXp);

  const activeLesson = useMemo(
    () => lessons.find((l) => l.id === activeLessonId) ?? null,
    [lessons, activeLessonId]
  );

  const lockedDrawerLesson = useMemo(
    () => lessons.find((l) => l.id === lockedDrawerLessonId) ?? null,
    [lessons, lockedDrawerLessonId]
  );

  const activeTeacher = teachers[0];

  const spotLesson = useMemo(
    () => lessons.find((l) => l.id === spotLessonId) ?? lessons[0],
    [lessons, spotLessonId]
  );

  const spotTeacher = useMemo(
    () => teachers.find((t) => t.id === spotLesson?.teacherId) ?? teachers[0],
    [teachers, spotLesson]
  );

  const getUnlockStatus = useCallback(
    (lesson: LessonModule) =>
      evaluateExhibitUnlock(lesson, lessons, student.completedLessonIds, totalXp),
    [lessons, student.completedLessonIds, totalXp]
  );

  // Trigger brass "Knowledge Unlocked" toast whenever progression unlocks a gated exhibit
  const checkAndNotifyUnlocks = useCallback(
    (
      prevCompleted: string[],
      prevXp: number,
      nextCompleted: string[],
      nextXp: number
    ) => {
      const newlyUnlocked = detectNewlyUnlockedExhibits(
        lessons,
        prevCompleted,
        prevXp,
        nextCompleted,
        nextXp
      );
      if (newlyUnlocked.length > 0) {
        setUnlockedToastLesson(newlyUnlocked[0]);
      }
    },
    [lessons]
  );

  const handleOpenLesson = useCallback(
    (lesson: LessonModule) => {
      const status = evaluateExhibitUnlock(
        lesson,
        lessons,
        student.completedLessonIds,
        totalXp
      );
      if (!status.unlocked) {
        setLockedDrawerLessonId(lesson.id);
        return;
      }
      setActiveLessonId(lesson.id);
      setAmbientDomain(lesson.domains[0]);
      setRabbitHoleTrail((prev) =>
        prev[prev.length - 1] === lesson.id ? prev : [...prev.slice(-7), lesson.id]
      );
    },
    [lessons, student.completedLessonIds, totalXp]
  );

  const handleOpenLessonById = useCallback(
    (lessonId: string) => {
      const target = lessons.find((l) => l.id === lessonId);
      if (!target) return;
      handleOpenLesson(target);
    },
    [lessons, handleOpenLesson]
  );

  const handleTogglePodcast = (episode: PodcastEpisode) => {
    setAmbientDomain(episode.domain);
    if (activePodcastId === episode.id) {
      setPodcastPlaying((prev) => !prev);
    } else {
      setActivePodcastId(episode.id);
      setPodcastProgressSec(0);
      setPodcastPlaying(true);
    }
  };

  // Complete a lesson -> awards XP, marks completed, and checks newly unlocked gated exhibits!
  const handleCompleteLesson = (lesson: LessonModule) => {
    const prevCompleted = student.completedLessonIds;
    const prevXp = getTotalXp(student.domainXp);
    const alreadyDone = prevCompleted.includes(lesson.id);
    const nextDomainXp = alreadyDone
      ? student.domainXp
      : awardDomainXp(student.domainXp, lesson.domains, lesson.xpReward);
    const nextCompleted = alreadyDone
      ? prevCompleted
      : [...prevCompleted, lesson.id];
    const nextXp = getTotalXp(nextDomainXp);

    setStudent((prev) => ({
      ...prev,
      domainXp: nextDomainXp,
      completedLessonIds: nextCompleted,
      cherries: alreadyDone ? prev.cherries : prev.cherries + lesson.cherryReward,
      gems: alreadyDone ? prev.gems : prev.gems + lesson.gemReward,
    }));

    checkAndNotifyUnlocks(prevCompleted, prevXp, nextCompleted, nextXp);
  };

  // Spark 60-second pulse check reward (+15 XP)
  const handleSparkSolved = (spark: SparkItem) => {
    const prevXp = getTotalXp(student.domainXp);
    const nextDomainXp = awardDomainXp(student.domainXp, [spark.domain], 15);
    const nextXp = getTotalXp(nextDomainXp);
    setStudent((prev) => ({
      ...prev,
      domainXp: nextDomainXp,
      gems: prev.gems + 8,
    }));
    checkAndNotifyUnlocks(
      student.completedLessonIds,
      prevXp,
      student.completedLessonIds,
      nextXp
    );
  };

  // Quick Quiz completion handler
  const handleCompleteQuickQuiz = (
    lesson: LessonModule,
    correctCount: number,
    totalCount: number
  ) => {
    const rewards = calculateQuickQuizRewards(correctCount, totalCount);
    const bonusXp = correctCount * 35;
    const prevXp = getTotalXp(student.domainXp);
    const nextDomainXp = awardDomainXp(student.domainXp, lesson.domains, bonusXp);
    const nextXp = getTotalXp(nextDomainXp);
    setStudent((prev) => ({
      ...prev,
      cherries: prev.cherries + rewards.cherries,
      gems: prev.gems + rewards.gems,
      domainXp: nextDomainXp,
    }));
    checkAndNotifyUnlocks(
      student.completedLessonIds,
      prevXp,
      student.completedLessonIds,
      nextXp
    );
    return { cherries: rewards.cherries, gems: rewards.gems, xp: bonusXp };
  };

  // Randomised Spot-Test Audit completion
  const handleCompleteSpotTest = (
    lesson: LessonModule,
    score: number,
    total: number
  ) => {
    const percent = Math.round((score / total) * 100);
    const xpEarned = Math.round(percent * 1.2);
    const targetTeacher = teachers.find((t) => t.id === lesson.teacherId);
    let previousMastery = targetTeacher?.masteryRate ?? 90;
    let newMastery = previousMastery;

    if (targetTeacher) {
      const recalc = recalculateTeacherMastery(
        targetTeacher.masteryRate,
        targetTeacher.spotTestSamples,
        percent
      );
      previousMastery = targetTeacher.masteryRate;
      newMastery = recalc.masteryRate;
      setTeachers((prev) =>
        prev.map((t) =>
          t.id === targetTeacher.id
            ? {
                ...t,
                masteryRate: recalc.masteryRate,
                spotTestSamples: recalc.spotTestSamples,
              }
            : t
        )
      );
      setRecentSpotTests((prev) => [
        {
          id: `st-${Date.now()}`,
          teacherId: targetTeacher.id,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          score,
          total,
          percent,
          previousMastery: targetTeacher.masteryRate,
          newMastery: recalc.masteryRate,
          timestamp: 'Just now',
        },
        ...prev,
      ]);
    }

    return { previousMastery, newMastery, xpEarned };
  };

  // Editable Student Dossier Bio
  const handleUpdateBio = (headline: string, biography: string) => {
    setStudent((prev) => ({
      ...prev,
      headline,
      biography,
    }));
  };

  // Foundational Exam pass handler
  const handlePassExam = (exam: FoundationalExam, _scorePercent: number) => {
    const prevXp = getTotalXp(student.domainXp);
    const alreadyPassed = student.passedExamIds.includes(exam.id);
    const nextDomainXp = alreadyPassed
      ? student.domainXp
      : awardDomainXp(student.domainXp, [exam.domain], exam.xpReward);
    const nextXp = getTotalXp(nextDomainXp);

    setStudent((prev) => ({
      ...prev,
      domainXp: nextDomainXp,
      passedExamIds: alreadyPassed
        ? prev.passedExamIds
        : [...prev.passedExamIds, exam.id],
    }));

    checkAndNotifyUnlocks(
      student.completedLessonIds,
      prevXp,
      student.completedLessonIds,
      nextXp
    );
  };

  const handleToggleLabJoin = (labId: string) => {
    setLabs((prev) =>
      prev.map((lab) =>
        lab.id === labId
          ? {
              ...lab,
              joined: !lab.joined,
              peerTeamCount: lab.joined
                ? Math.max(1, lab.peerTeamCount - 1)
                : lab.peerTeamCount + 1,
            }
          : lab
      )
    );
  };

  const handleToggleLabMilestone = (labId: string, milestoneId: string) => {
    setLabs((prev) =>
      prev.map((lab) =>
        lab.id === labId
          ? {
              ...lab,
              milestones: lab.milestones.map((m) =>
                m.id === milestoneId ? { ...m, done: !m.done } : m
              ),
            }
          : lab
      )
    );
  };

  const handleAddPortfolioItem = (
    item: Omit<PortfolioItem, 'id' | 'createdAt' | 'peerEndorsements'>
  ) => {
    setPortfolio((prev) => [
      {
        ...item,
        id: `port-${Date.now()}`,
        createdAt: 'Today',
        peerEndorsements: 1,
      },
      ...prev,
    ]);
    const prevXp = getTotalXp(student.domainXp);
    const nextDomainXp = awardDomainXp(student.domainXp, ['systems', 'arts'], 65);
    setStudent((prev) => ({ ...prev, domainXp: nextDomainXp }));
    checkAndNotifyUnlocks(
      student.completedLessonIds,
      prevXp,
      student.completedLessonIds,
      getTotalXp(nextDomainXp)
    );
  };

  const handleSubmitPeerReview = (
    submissionId: string,
    scores: { utility: number; synthesis: number; craft: number },
    feedback: string
  ) => {
    setPeerSubmissions((prev) =>
      prev.map((sub) =>
        sub.id === submissionId
          ? { ...sub, reviewed: true, myScores: scores, myFeedback: feedback }
          : sub
      )
    );
    setStudent((prev) => ({
      ...prev,
      domainXp: awardDomainXp(prev.domainXp, ['philosophy'], 50),
    }));
  };

  // Teacher Creator Studio publish (with Format Type, Motion Preview & Prerequisite Gate)
  const handlePublishModule = (draft: NewModuleDraft) => {
    const newId = `les-custom-${Date.now()}`;
    const newLesson: LessonModule = enrichLessonWithTaxonomy({
      id: newId,
      title: draft.title.trim(),
      subtitle: draft.subtitle.trim() || 'Teacher-authored interactive national exhibit',
      contentType: draft.contentType,
      mediaFormat: draft.mediaFormat ?? 'Playable Lab',
      missionId: draft.missionId,
      domains: draft.domains,
      interestTags: mapMissionToInterestTags(draft.missionId, draft.domains),
      relatedLessonIds: draft.prerequisiteLessonId
        ? [draft.prerequisiteLessonId, 'les-urban-river']
        : ['les-urban-river'],
      prerequisiteIds: draft.prerequisiteLessonId
        ? [draft.prerequisiteLessonId]
        : [],
      requiredXp: draft.requiredXp,
      gatedByPrerequisites: Boolean(
        draft.prerequisiteLessonId || (draft.requiredXp && draft.requiredXp > 0)
      ),
      previewMediaUrl: draft.previewMediaUrl,
      previewMediaKind: draft.previewMediaKind,
      teacherId: activeTeacher.id,
      durationMinutes: draft.durationMinutes,
      xpReward: 165,
      cherryReward: 4,
      gemReward: 35,
      difficulty: 'Builder',
      utilityStatement: draft.utilityStatement.trim(),
      utilityLens: {
        see: draft.utilityStatement.trim(),
        think: 'Test assumptions against real evidence in the simulation bench.',
        build: 'Document one testable design trade-off in your Dossier portfolio.',
      },
      simulationKind: draft.simulationKind,
      artworkVariant:
        draft.simulationKind === 'mars-rover'
          ? 'mars-trajectory'
          : draft.simulationKind === 'public-budget'
            ? 'budget-scales'
            : 'pollution-basin',
      views: 1200,
      isUserPublished: true,
      chapters: [
        {
          title: 'Core Inquiry & Live Model',
          timestamp: '00:00',
          summary: draft.utilityStatement.trim(),
          keyTakeaway: draft.spotExplanation.trim() || 'Connect theory directly to observable evidence.',
        },
      ],
      activeRecall: [
        {
          id: `ar-${Date.now()}`,
          prompt: draft.spotQuestionPrompt.trim(),
          options: draft.spotOptions,
          correctIndex: draft.spotCorrectIndex,
          explanation: draft.spotExplanation.trim(),
        },
      ],
      spotTestBank: [
        {
          id: `st-${Date.now()}`,
          prompt: draft.spotQuestionPrompt.trim(),
          options: draft.spotOptions,
          correctIndex: draft.spotCorrectIndex,
          explanation: draft.spotExplanation.trim(),
        },
      ],
    });

    setLessons((prev) => [newLesson, ...prev]);
  };

  const handleUpdateDiagnosticCase = (
    caseId: string,
    status: DiagnosticCase['status'],
    note?: string
  ) => {
    setDiagnostics((prev) =>
      prev.map((c) =>
        c.id === caseId ? { ...c, status, teacherNote: note ?? c.teacherNote } : c
      )
    );
  };

  const handleCouncilVote = (
    proposalId: string,
    vote: 'approve' | 'revise' | 'oppose'
  ) => {
    setProposals((prev) =>
      prev.map((p) => (p.id === proposalId ? applyCouncilVote(p, vote) : p))
    );
  };

  const handleAddCouncilArgument = (
    proposalId: string,
    stance: CouncilArgument['stance'],
    body: string
  ) => {
    setProposals((prev) =>
      prev.map((p) =>
        p.id === proposalId
          ? {
              ...p,
              arguments: [
                ...p.arguments,
                {
                  id: `arg-${Date.now()}`,
                  authorName: 'Dr. Elena Vance',
                  credential: 'National Council Fellow',
                  stance,
                  body,
                  timestamp: 'Just now',
                },
              ],
            }
          : p
      )
    );
  };

  const handleCreateProposal = (draft: {
    title: string;
    summary: string;
    utilityJustification: string;
    domains: DomainId[];
    missionIds: MissionId[];
  }) => {
    setProposals((prev) => [
      {
        id: `prop-${Date.now()}`,
        title: draft.title,
        authorName: 'Dr. Elena Vance',
        authorCredential: 'National Council Fellow',
        domains: draft.domains,
        missionIds: draft.missionIds,
        stage: 'Open Deliberation',
        summary: draft.summary,
        utilityJustification: draft.utilityJustification,
        approvals: 1,
        revisions: 0,
        oppositions: 0,
        userVote: 'approve',
        arguments: [],
      },
      ...prev,
    ]);
  };

  const quickQuizLesson =
    lessons.find((l) => l.id === quickQuizLessonId) ?? lessons[0];

  const studentInitials = student.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <div className="relative min-h-screen bg-[#0A0B0E] text-[#F2F0EB]">
      {/* Adaptive Mineral Ambient Lighting + Tactile Ceramic Micro-Grain */}
      <div className="ambient-mineral-glow" aria-hidden="true" />
      <div className="ceramic-grain" aria-hidden="true" />

      {/* ═══════════════════════════════════════════════════════════════════
          ULTRA-SLIM MATTE CERAMIC TOP BAR (56px / h-14)
         ═══════════════════════════════════════════════════════════════════ */}
      <header className="no-print sticky top-0 z-40 h-14 border-b border-white/8 bg-[#0A0B0E]/92 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1380px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
          {/* LEFT: Subtle EXPEDITION Wordmark */}
          <button
            type="button"
            onClick={() => {
              setRole('student');
              setStudentTab('exhibits');
              setActiveLessonId(null);
            }}
            className="flex shrink-0 items-center gap-2 text-left"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#D4A359]/45 bg-[#13151A] text-[#D4A359]">
              <Compass className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#F2F0EB] sm:text-xs sm:tracking-[0.26em]">
              EXPEDITION
            </span>
          </button>

          {/* CENTER: Primary Section Toggles (Student Mode) */}
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-1 md:flex"
          >
            {role === 'student' ? (
              (
                [
                  { id: 'exhibits', label: 'Exhibits' },
                  { id: 'sparks', label: 'Sparks' },
                  { id: 'skill-tree', label: 'Skill Tree' },
                  { id: 'creators', label: 'Creators' },
                ] as const
              ).map((item) => {
                const active = !activeLessonId && studentTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveLessonId(null);
                      setStudentTab(item.id);
                    }}
                    className={`relative whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#1B1E26] text-[#F2F0EB]'
                        : 'text-[#8A8F9D] hover:text-[#F2F0EB]'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute inset-x-3 bottom-0 h-[1.5px] bg-[#D4A359]" />
                    )}
                  </button>
                );
              })
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F9D]">
                {role === 'teacher'
                  ? 'Educator Creator Studio · National Publishing Floor'
                  : 'National Expert Council · Deliberative Governance'}
              </span>
            )}
          </nav>

          {/* RIGHT: Quiet Role Switcher + Far-Right Dossier / Academic CV Button */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {/* Quiet Role Switcher */}
            <div
              className="flex items-center rounded-lg border border-white/10 bg-[#13151A] p-0.5"
              role="group"
              aria-label="Switch perspective"
            >
              {(
                [
                  { id: 'student', label: 'Student', mobileLabel: 'Student' },
                  { id: 'teacher', label: 'Creator Studio', mobileLabel: 'Studio' },
                  { id: 'council', label: 'Council', mobileLabel: 'Council' },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setRole(r.id);
                    setActiveLessonId(null);
                  }}
                  className={`whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium transition-colors sm:px-2.5 ${
                    role === r.id
                      ? 'bg-[#232732] text-[#F2F0EB]'
                      : 'text-[#8A8F9D] hover:text-[#F2F0EB]'
                  }`}
                >
                  <span className="hidden sm:inline">{r.label}</span>
                  <span className="sm:hidden">{r.mobileLabel}</span>
                </button>
              ))}
            </div>

            {/* FAR-RIGHT: Student Dossier / Academic CV Button */}
            <button
              type="button"
              onClick={() => {
                setRole('student');
                setActiveLessonId(null);
                setStudentTab('dossier');
              }}
              aria-label="Open Academic CV and Learner Dossier"
              className={`group flex shrink-0 items-center gap-2 rounded-lg border px-2 py-1 transition-all ${
                role === 'student' && !activeLessonId && studentTab === 'dossier'
                  ? 'border-[#D4A359]/65 bg-[#1B1E26]'
                  : 'border-white/10 bg-[#13151A] hover:border-[#D4A359]/40'
              }`}
            >
              <span className="relative flex h-6 w-6 items-center justify-center rounded-full border border-[#D4A359]/65 bg-[#0A0B0E] font-mono text-[10px] font-semibold text-[#F2F0EB]">
                {studentInitials}
              </span>
              <span className="hidden text-left sm:block">
                <span className="block font-mono text-[10px] leading-none text-[#D4A359] tabular-nums">
                  LV {levelInfo.level} · {totalXp.toLocaleString()} XP
                </span>
                <span className="mt-0.5 block text-[10px] leading-none text-[#8A8F9D] group-hover:text-[#F2F0EB]">
                  Dossier / CV
                </span>
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Section Bar (Only on <md in Student Mode) */}
      {role === 'student' && (
        <div className="no-print border-b border-white/8 bg-[#0D0F13] px-4 py-2 md:hidden">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            {(
              [
                { id: 'exhibits', label: 'Exhibits' },
                { id: 'sparks', label: 'Sparks' },
                { id: 'skill-tree', label: 'Skill Tree' },
                { id: 'creators', label: 'Creators' },
                { id: 'dossier', label: 'Dossier / CV' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveLessonId(null);
                  setStudentTab(item.id);
                }}
                className={`shrink-0 rounded-md px-3 py-1 text-xs font-medium ${
                  !activeLessonId && studentTab === item.id
                    ? 'bg-[#1B1E26] text-[#D4A359]'
                    : 'text-[#8A8F9D]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          MAIN WORKSPACE CANVAS
         ═══════════════════════════════════════════════════════════════════ */}
      <main className="relative z-10 mx-auto max-w-[1380px] px-4 pt-6 sm:px-6">
        {role === 'student' && activeLesson && (
          <LessonPlayer
            lesson={activeLesson}
            allLessons={lessons}
            teachers={teachers}
            teacher={teachers.find((t) => t.id === activeLesson.teacherId)}
            ageGroup={gradeSelection}
            selectedInterests={student.selectedInterests}
            completedLessonIds={student.completedLessonIds}
            rabbitHoleTrail={rabbitHoleTrail}
            isCompleted={student.completedLessonIds.includes(activeLesson.id)}
            onBack={() => setActiveLessonId(null)}
            onSelectLesson={handleOpenLessonById}
            onCompleteLesson={handleCompleteLesson}
            onLaunchQuickQuiz={(id) => {
              setQuickQuizLessonId(id);
              setQuickQuizOpen(true);
            }}
          />
        )}

        {role === 'student' && !activeLesson && studentTab === 'exhibits' && (
          <DiscoveryFeed
            lessons={lessons}
            teachers={teachers}
            completedLessonIds={student.completedLessonIds}
            gradeSelection={gradeSelection}
            onSelectGrade={setGradeSelection}
            getUnlockStatus={getUnlockStatus}
            onOpenLesson={handleOpenLesson}
            onOpenLockedLesson={(l) => setLockedDrawerLessonId(l.id)}
            onOpenSpark={(idx) => setSparkModalIndex(idx)}
            onOpenSkillTree={() => setStudentTab('skill-tree')}
            onAmbientDomainChange={setAmbientDomain}
            activePodcastId={activePodcastId}
            podcastPlaying={podcastPlaying}
            podcastProgressSec={podcastProgressSec}
            onTogglePodcast={handleTogglePodcast}
          />
        )}

        {role === 'student' && !activeLesson && studentTab === 'sparks' && (
          <SparksView
            teachers={teachers}
            onOpenSpark={(idx) => setSparkModalIndex(idx)}
            onAmbientDomainChange={setAmbientDomain}
            activePodcastId={activePodcastId}
            podcastPlaying={podcastPlaying}
            onTogglePodcast={handleTogglePodcast}
          />
        )}

        {role === 'student' && !activeLesson && studentTab === 'skill-tree' && (
          <KnowledgeWikiGraph
            lessons={lessons}
            completedLessonIds={student.completedLessonIds}
            getUnlockStatus={getUnlockStatus}
            onOpenLesson={handleOpenLesson}
            onOpenLockedLesson={(l) => setLockedDrawerLessonId(l.id)}
            onAmbientDomainChange={setAmbientDomain}
          />
        )}

        {role === 'student' && !activeLesson && studentTab === 'creators' && (
          <TeacherLeaderboard
            teachers={teachers}
            lessons={lessons}
            recentSpotTests={recentSpotTests}
            onFilterByTeacher={() => setStudentTab('exhibits')}
            onOpenLesson={handleOpenLesson}
            onAmbientDomainChange={setAmbientDomain}
          />
        )}

        {role === 'student' && !activeLesson && studentTab === 'dossier' && (
          <DigitalLanyard
            student={student}
            lessons={lessons}
            labs={labs}
            portfolio={portfolio}
            peerSubmissions={peerSubmissions}
            onUpdateBio={handleUpdateBio}
            onPassExam={handlePassExam}
            onToggleLabJoin={handleToggleLabJoin}
            onToggleLabMilestone={handleToggleLabMilestone}
            onAddPortfolioItem={handleAddPortfolioItem}
            onSubmitPeerReview={handleSubmitPeerReview}
          />
        )}

        {role === 'teacher' && (
          <TeacherWorkspace
            teacher={activeTeacher}
            lessons={lessons}
            diagnosticCases={diagnostics}
            spotTestHistory={recentSpotTests}
            onPublishModule={handlePublishModule}
            onUpdateDiagnosticCase={handleUpdateDiagnosticCase}
            onTriggerSampleSpotTest={(lesson) => {
              setSpotLessonId(lesson.id);
              setSpotTestOpen(true);
            }}
          />
        )}

        {role === 'council' && (
          <ExpertCouncilView
            proposals={proposals}
            lessons={lessons}
            onVote={handleCouncilVote}
            onAddArgument={handleAddCouncilArgument}
            onCreateProposal={handleCreateProposal}
            onTriggerCouncilAudit={(lesson) => {
              setSpotLessonId(lesson.id);
              setSpotTestOpen(true);
            }}
          />
        )}
      </main>

      {/* ═══════════════════════════════════════════════════════════════════
          OVERLAID CERAMIC INSTRUMENTS & TOASTS
         ═══════════════════════════════════════════════════════════════════ */}
      {lockedDrawerLesson && (
        <UnlockQuestDrawer
          lesson={lockedDrawerLesson}
          status={getUnlockStatus(lockedDrawerLesson)}
          onClose={() => setLockedDrawerLessonId(null)}
          onStartPrerequisite={(prereqId) => {
            setLockedDrawerLessonId(null);
            handleOpenLessonById(prereqId);
          }}
        />
      )}

      {sparkModalIndex !== null && (
        <SparksPlayerModal
          sparks={SPARK_ITEMS}
          initialIndex={sparkModalIndex}
          teachers={teachers}
          lessons={lessons}
          getUnlockStatus={getUnlockStatus}
          onClose={() => setSparkModalIndex(null)}
          onOpenLesson={handleOpenLesson}
          onSparkSolved={handleSparkSolved}
        />
      )}

      <QuickQuizModal
        isOpen={quickQuizOpen}
        lessons={lessons}
        initialLessonId={quickQuizLesson?.id}
        onClose={() => setQuickQuizOpen(false)}
        onCompleteQuiz={(lesson, correctCount, totalCount) =>
          handleCompleteQuickQuiz(lesson, correctCount, totalCount)
        }
      />

      <SpotTestModal
        isOpen={spotTestOpen}
        lesson={spotLesson}
        teacher={spotTeacher}
        allLessons={lessons}
        teachers={teachers}
        onSelectDifferentLesson={(id) => setSpotLessonId(id)}
        onClose={() => setSpotTestOpen(false)}
        onCompleteSpotTest={(lesson, score, total) =>
          handleCompleteSpotTest(lesson, score, total)
        }
        onViewLeaderboard={() => {
          setSpotTestOpen(false);
          setRole('student');
          setActiveLessonId(null);
          setStudentTab('creators');
        }}
      />

      {/* Restrained "Knowledge Unlocked" Ceramic & Burnished Brass Toast */}
      {unlockedToastLesson && (
        <div
          role="status"
          aria-live="polite"
          className="no-print ceramic-elevated fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-3.5 rounded-xl border-[#D4A359]/55 p-4"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4A359]/50 bg-[#D4A359]/15 text-[#D4A359]">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4A359]">
              Knowledge Unlocked
            </p>
            <p className="mt-0.5 text-sm font-medium text-[#F2F0EB]">
              {unlockedToastLesson.title}
            </p>
            <button
              type="button"
              onClick={() => {
                const target = unlockedToastLesson;
                setUnlockedToastLesson(null);
                handleOpenLesson(target);
              }}
              className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-[#D4A359] hover:underline"
            >
              Launch Exhibit
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setUnlockedToastLesson(null)}
            aria-label="Dismiss notification"
            className="text-[#8A8F9D] hover:text-[#F2F0EB]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Slim Persistent Audio Mini-Bar when a Podcast is Active */}
      {activePodcast && !unlockedToastLesson && (
        <div className="no-print ceramic-elevated fixed bottom-4 right-4 z-40 flex items-center gap-3 rounded-xl px-3.5 py-2.5">
          <Headphones className="h-3.5 w-3.5 text-[#D4A359]" />
          <div className="max-w-[190px]">
            <p className="truncate text-xs font-medium text-[#F2F0EB]">
              {activePodcast.title}
            </p>
            <p className="font-mono text-[10px] text-[#8A8F9D]">
              {activePodcast.episodeCode} · {podcastPlaying ? 'Playing' : 'Paused'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPodcastPlaying((prev) => !prev)}
            aria-label={podcastPlaying ? 'Pause audio' : 'Resume audio'}
            className="btn-ceramic flex h-7 w-7 items-center justify-center rounded-md text-[#D4A359]"
          >
            {podcastPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Play className="h-3.5 w-3.5 translate-x-0.5 fill-current" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setPodcastPlaying(false);
              setActivePodcastId(null);
            }}
            aria-label="Close audio deck"
            className="text-[#8A8F9D] hover:text-[#F2F0EB]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
