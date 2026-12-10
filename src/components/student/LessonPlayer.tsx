import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  GitBranch,
  Lightbulb,
  Pause,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { PILLAR_MAP } from '../../data/knowledgeTaxonomy';
import { DOMAINS, MISSIONS } from '../../data/seedData';
import {
  computeRabbitHoleRecommendations,
  getDependencyChain,
} from '../../lib/knowledgeEngine';
import type {
  GradeSelection,
  InterestTagId,
  LessonModule,
  TeacherProfile,
} from '../../types';
import { ExhibitArtwork } from '../ExhibitArtwork';
import { CherryIcon, GemIcon } from '../GameAssets';
import { MarsRoverSimulator } from '../simulations/MarsRoverSimulator';
import { PollutionSimulator } from '../simulations/PollutionSimulator';
import { PublicBudgetSimulator } from '../simulations/PublicBudgetSimulator';

interface LessonPlayerProps {
  lesson: LessonModule;
  allLessons: LessonModule[];
  teachers: TeacherProfile[];
  teacher: TeacherProfile | undefined;
  ageGroup: GradeSelection;
  selectedInterests: InterestTagId[];
  completedLessonIds: string[];
  rabbitHoleTrail: string[];
  isCompleted: boolean;
  onBack: () => void;
  onSelectLesson: (lessonId: string) => void;
  onCompleteLesson: (lesson: LessonModule) => void;
  onLaunchQuickQuiz: (lessonId: string) => void;
}

export function LessonPlayer({
  lesson,
  allLessons,
  teachers,
  teacher,
  ageGroup,
  selectedInterests,
  completedLessonIds,
  rabbitHoleTrail,
  isCompleted,
  onBack,
  onSelectLesson,
  onCompleteLesson,
  onLaunchQuickQuiz,
}: LessonPlayerProps) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [playProgress, setPlayProgress] = useState(18);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedRecall, setCheckedRecall] = useState(false);
  const [simSolvedBanner, setSimSolvedBanner] = useState(false);
  const [showQuizBonusPrompt, setShowQuizBonusPrompt] = useState(false);

  // Reset per-lesson playback & check state cleanly whenever jumping down a rabbit hole
  useEffect(() => {
    setChapterIdx(0);
    setIsPlayingVideo(false);
    setPlayProgress(18);
    setSelectedAnswers({});
    setCheckedRecall(false);
    setSimSolvedBanner(false);
    setShowQuizBonusPrompt(false);
  }, [lesson.id]);

  const mission = MISSIONS.find((m) => m.id === lesson.missionId);
  const pillar = lesson.pillarId ? PILLAR_MAP[lesson.pillarId] : undefined;
  const activeChapter = lesson.chapters[chapterIdx] ?? lesson.chapters[0];

  const teacherMap = useMemo(
    () => new Map(teachers.map((t) => [t.id, t])),
    [teachers]
  );

  const lessonMap = useMemo(
    () => new Map(allLessons.map((l) => [l.id, l])),
    [allLessons]
  );

  const dependencyChain = useMemo(
    () => getDependencyChain(allLessons, lesson.id, completedLessonIds),
    [allLessons, lesson.id, completedLessonIds]
  );

  const rabbitHoleRecs = useMemo(
    () =>
      computeRabbitHoleRecommendations(
        allLessons,
        lesson.id,
        rabbitHoleTrail,
        selectedInterests,
        6
      ),
    [allLessons, lesson.id, rabbitHoleTrail, selectedInterests]
  );

  useEffect(() => {
    if (!isPlayingVideo) return;
    const id = window.setInterval(() => {
      setPlayProgress((prev) => {
        if (prev >= 100) {
          setIsPlayingVideo(false);
          return 100;
        }
        return prev + 2;
      });
    }, 350);
    return () => window.clearInterval(id);
  }, [isPlayingVideo]);

  const handleMarkComplete = () => {
    onCompleteLesson(lesson);
    setShowQuizBonusPrompt(true);
  };

  return (
    <div className="space-y-6" data-testid="lesson-player-view">
      {/* Top Breadcrumb + Live Rabbit-Hole Trail */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:text-teal-700 dark:hover:text-teal-400 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Portal Home
          </button>

          {rabbitHoleTrail.length > 1 && (
            <div
              className="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--ink-muted)] pl-3 border-l border-[var(--border-subtle)]"
              data-testid="rabbit-hole-trail"
            >
              <Compass className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span className="font-mono text-[10px] uppercase tracking-wider">Trail:</span>
              {rabbitHoleTrail.slice(-4).map((id, idx, arr) => {
                const item = lessonMap.get(id);
                if (!item) return null;
                const isLast = idx === arr.length - 1;
                return (
                  <span key={`${id}-${idx}`} className="inline-flex items-center gap-1">
                    {isLast ? (
                      <span className="font-mono font-semibold text-[var(--ink-primary)]">
                        {item.courseCode ?? item.title}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectLesson(item.id)}
                        className="font-mono hover:text-teal-600 dark:hover:text-teal-400 hover:underline cursor-pointer"
                      >
                        {item.courseCode ?? item.title}
                      </button>
                    )}
                    {!isLast && <span aria-hidden="true">→</span>}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-[var(--ink-secondary)] shrink-0">
          {lesson.courseCode && (
            <span className="font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-400">
              {lesson.courseCode}
            </span>
          )}
          {pillar && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-teal-700 dark:text-teal-400">
                {pillar.roman}. {pillar.shortName}
              </span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 font-mono text-rose-600 dark:text-rose-400 tabular-nums">
            <CherryIcon className="w-3.5 h-3.5" />+{lesson.cherryReward}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-sky-600 dark:text-sky-400 tabular-nums">
            <GemIcon className="w-3.5 h-3.5" />+{lesson.gemReward}
          </span>
        </div>
      </div>

      {/* YOUTUBE-STYLE TWO-COLUMN WATCH WORKSPACE: Left = Lecture + Dependency + Lab + Recall; Right = Rabbit-Hole Visual Rail */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
        {/* LEFT PRIMARY STAGE (8 cols) */}
        <div className="xl:col-span-8 space-y-7 min-w-0">
          {/* Primary Video Lecture Stage */}
          <div className="tactile-card rounded-2xl overflow-hidden">
            <div className="relative aspect-video bg-[#0d1117] overflow-hidden">
              <ExhibitArtwork variant={lesson.artworkVariant} ageGroup={ageGroup} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090c11]/95 via-[#090c11]/45 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 space-y-3 text-white">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold text-amber-300">
                    Chapter {chapterIdx + 1} of {lesson.chapters.length} · {activeChapter.timestamp}
                  </span>
                  {teacher && (
                    <span className="text-xs text-slate-200">
                      {teacher.name} ·{' '}
                      <span className="font-mono text-emerald-300 font-semibold">
                        {teacher.masteryRate.toFixed(1)}% mastery
                      </span>
                    </span>
                  )}
                </div>

                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-tight">
                  {lesson.title}
                </h1>
                <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
                  <strong className="text-white">{activeChapter.title}:</strong> {activeChapter.summary}
                </p>

                <div className="pt-1.5 space-y-2">
                  <div className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
                    <div
                      className="h-full bg-amber-400 transition-all duration-200 rounded-full"
                      style={{ width: `${playProgress}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlayingVideo((p) => !p)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#f3f1eb] hover:bg-white text-[#0a0c0f] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {isPlayingVideo ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          Pause Lecture
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-[#0a0c0f]" />
                          {playProgress >= 100 ? 'Replay Chapter' : 'Play Lecture'}
                        </>
                      )}
                    </button>
                    <span className="text-xs text-slate-200">
                      Key Insight:{' '}
                      <span className="text-amber-200 font-medium">{activeChapter.keyTakeaway}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Chapter Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              {lesson.chapters.map((ch, idx) => (
                <button
                  key={ch.title}
                  type="button"
                  onClick={() => {
                    setChapterIdx(idx);
                    setPlayProgress(12);
                  }}
                  className={`p-3.5 text-left transition-colors cursor-pointer ${
                    idx === chapterIdx
                      ? 'bg-teal-50 dark:bg-teal-500/12 text-[var(--ink-primary)]'
                      : 'bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface-2)]'
                  }`}
                >
                  <div className="font-mono text-[10px] font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                    {ch.timestamp}
                  </div>
                  <div className="text-xs font-semibold mt-0.5 line-clamp-2">{ch.title}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Structured Dependency Chain Strip + Mandate of Utility */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Topic Dependency Chain (5 cols) */}
            <div
              className="md:col-span-5 tactile-card rounded-2xl p-5 space-y-3.5"
              data-testid="player-dependency-chain"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)]">
                  <GitBranch className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  Dependency Chain
                </span>
                <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                  {lesson.universityLevel ?? 'University Core'}
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-teal-700 dark:text-teal-400 mb-1">
                    Foundations ({dependencyChain.directPrerequisites.length})
                  </div>
                  {dependencyChain.directPrerequisites.length === 0 ? (
                    <div className="text-[var(--ink-muted)]">Open entry module — no prerequisites.</div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {dependencyChain.directPrerequisites.map((pre) => (
                        <button
                          key={pre.id}
                          type="button"
                          onClick={() => onSelectLesson(pre.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[var(--bg-surface-2)] hover:border-teal-500 border border-[var(--border-subtle)] text-[11px] font-medium text-[var(--ink-primary)] cursor-pointer transition-colors"
                        >
                          <span className="font-mono text-[10px] text-teal-700 dark:text-teal-400">
                            {pre.courseCode}
                          </span>
                          <span className="truncate max-w-[130px]">{pre.title}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-[var(--border-subtle)]">
                  <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-amber-700 dark:text-amber-400 mb-1">
                    Unlocks Next ({dependencyChain.unlocks.length})
                  </div>
                  {dependencyChain.unlocks.length === 0 ? (
                    <div className="text-[var(--ink-muted)]">Capstone seminar module.</div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {dependencyChain.unlocks.map((next) => (
                        <button
                          key={next.id}
                          type="button"
                          onClick={() => onSelectLesson(next.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[var(--bg-surface-2)] hover:border-amber-500 border border-[var(--border-subtle)] text-[11px] font-medium text-[var(--ink-primary)] cursor-pointer transition-colors"
                        >
                          <span className="font-mono text-[10px] text-amber-700 dark:text-amber-400">
                            {next.courseCode}
                          </span>
                          <span className="truncate max-w-[130px]">{next.title}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Mandate of Utility (7 cols) */}
            <div className="md:col-span-7 tactile-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
                  <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
                  <h2 className="font-display text-xl font-semibold">What is this for?</h2>
                </div>
                <span className="text-[11px] text-[var(--ink-muted)]">
                  {mission?.title} · {lesson.domains.map((d) => DOMAINS[d].shortName).join(' / ')}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[var(--ink-primary)] font-medium leading-relaxed">
                {lesson.utilityStatement}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-[var(--border-subtle)] text-[11px]">
                <div className="rounded-lg bg-[var(--bg-surface-2)] p-2.5">
                  <div className="font-semibold text-sky-700 dark:text-sky-400 mb-0.5">See</div>
                  <p className="text-[var(--ink-secondary)] leading-relaxed">{lesson.utilityLens.see}</p>
                </div>
                <div className="rounded-lg bg-[var(--bg-surface-2)] p-2.5">
                  <div className="font-semibold text-teal-700 dark:text-teal-400 mb-0.5">Think</div>
                  <p className="text-[var(--ink-secondary)] leading-relaxed">{lesson.utilityLens.think}</p>
                </div>
                <div className="rounded-lg bg-[var(--bg-surface-2)] p-2.5">
                  <div className="font-semibold text-emerald-700 dark:text-emerald-400 mb-0.5">Build</div>
                  <p className="text-[var(--ink-secondary)] leading-relaxed">{lesson.utilityLens.build}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Playable Interactive Science Centre Exhibit Console */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  Interactive Science Centre Laboratory
                </h2>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
                  Adjust the physical parameters on this live model to test the real system dynamics.
                </p>
              </div>
              {simSolvedBanner && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/35 px-3 py-1.5 rounded-lg">
                  <CheckCircle2 className="w-4 h-4" />
                  Equilibrium Discovered (+20 Bonus Gems ready)
                </span>
              )}
            </div>

            <div className="rounded-2xl p-2 bg-[#0e1218] border border-white/10 shadow-lg">
              {lesson.simulationKind === 'pollution' && (
                <PollutionSimulator onMissionSolved={() => setSimSolvedBanner(true)} />
              )}
              {lesson.simulationKind === 'mars-rover' && (
                <MarsRoverSimulator onMissionSolved={() => setSimSolvedBanner(true)} />
              )}
              {lesson.simulationKind === 'public-budget' && (
                <PublicBudgetSimulator onMissionSolved={() => setSimSolvedBanner(true)} />
              )}
            </div>
          </section>

          {/* Instant Active-Recall Check & Loot Claim */}
          <section className="tactile-card rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  Quick Understanding Check
                </h2>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
                  Lock in the core mechanism and log this module on your Digital Lanyard.
                </p>
              </div>
              {isCompleted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  Logged on Digital Lanyard
                </span>
              )}
            </div>

            <div className="space-y-5">
              {lesson.activeRecall.map((q, qIdx) => {
                const picked = selectedAnswers[q.id];
                return (
                  <div key={q.id} className="space-y-2.5">
                    <p className="text-sm font-semibold text-[var(--ink-primary)]">
                      {qIdx + 1}. {q.prompt}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = picked === optIdx;
                        const isCorrect = optIdx === q.correctIndex;
                        let tone =
                          'bg-[var(--bg-surface-2)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:border-teal-500';
                        if (checkedRecall && isCorrect) {
                          tone =
                            'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                        } else if (checkedRecall && isSelected && !isCorrect) {
                          tone =
                            'bg-rose-50 dark:bg-rose-500/15 border-rose-400 text-rose-900 dark:text-rose-200';
                        } else if (isSelected) {
                          tone =
                            'bg-teal-50 dark:bg-teal-500/15 border-teal-500 text-teal-950 dark:text-teal-200 font-semibold';
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            className={`p-3 rounded-xl border text-left text-xs leading-relaxed transition-colors cursor-pointer ${tone}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {checkedRecall && (
                      <p className="text-xs text-[var(--ink-secondary)] pt-1">
                        <span className="text-teal-700 dark:text-teal-400 font-semibold">Why:</span>{' '}
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setCheckedRecall(true)}
                className="px-4 py-2 rounded-lg bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface-3)] border border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-primary)] transition-colors cursor-pointer"
              >
                Check My Answers
              </button>
              <button
                type="button"
                onClick={handleMarkComplete}
                className="tactile-btn inline-flex items-center gap-2 px-5 py-2 rounded-lg btn-institutional text-xs font-semibold cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {isCompleted
                  ? 'Completed · Play Bonus Quiz'
                  : `Claim +${lesson.cherryReward} Cherries & +${lesson.gemReward} Gems`}
              </button>
            </div>

            {showQuizBonusPrompt && (
              <div className="rounded-xl bg-amber-50 dark:bg-amber-500/12 border border-amber-300 dark:border-amber-500/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
                    <Zap className="w-4 h-4 fill-amber-400 text-amber-600 dark:text-amber-300" />
                    Bonus Curiosity Quiz Unlocked
                  </div>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    Test your intuition with 3 quick questions on this module to earn bonus Cherries and Gems.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onLaunchQuickQuiz(lesson.id)}
                  className="tactile-btn px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-600 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-[#0a0c0f] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Play 3-Question Quiz
                </button>
              </div>
            )}
          </section>
        </div>

        {/* RIGHT YOUTUBE-STYLE "FOLLOW THE RABBIT HOLE" RECOMMENDATION SIDEBAR (4 cols) */}
        <aside
          className="xl:col-span-4 space-y-4 xl:sticky xl:top-20"
          data-testid="rabbit-hole-sidebar"
        >
          <div className="tactile-card rounded-2xl p-5 space-y-4">
            <div className="pb-3 border-b border-[var(--border-subtle)] space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400 font-semibold">
                  Non-Linear Engine · Next Inquiry
                </span>
                <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
                  {rabbitHoleRecs.length} Ranked
                </span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                Follow the Rabbit Hole
              </h2>
              <p className="text-[11px] text-[var(--ink-muted)] leading-relaxed">
                Ranked dynamically by dependency links, concept similarity, and cross-pillar curiosity leaps.
              </p>
            </div>

            <div className="space-y-3.5">
              {rabbitHoleRecs.map((rec) => {
                const recTeacher = teacherMap.get(rec.lesson.teacherId);
                const badgeTone =
                  rec.relationKind === 'unlocks-next'
                    ? 'text-amber-700 dark:text-amber-400'
                    : rec.relationKind === 'prerequisite'
                    ? 'text-teal-700 dark:text-teal-400'
                    : 'text-sky-700 dark:text-sky-400';

                return (
                  <button
                    key={rec.lesson.id}
                    type="button"
                    data-testid={`rabbit-hole-item-${rec.lesson.id}`}
                    onClick={() => onSelectLesson(rec.lesson.id)}
                    className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-[var(--bg-surface-2)] transition-colors group cursor-pointer"
                  >
                    {/* Crisp 16:9 Mini Thumbnail */}
                    <div className="relative w-36 aspect-video rounded-lg overflow-hidden bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] shrink-0">
                      <ExhibitArtwork
                        variant={rec.lesson.artworkVariant}
                        ageGroup={ageGroup}
                      />
                      <span className="absolute bottom-1 right-1 font-mono text-[9px] bg-black/80 text-white px-1 py-0.5 rounded tabular-nums">
                        {rec.lesson.durationMinutes}:00
                      </span>
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className={`text-[10px] font-mono font-semibold truncate ${badgeTone}`}>
                        {rec.reason}
                      </div>
                      <h3 className="text-xs font-semibold text-[var(--ink-primary)] group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors leading-snug line-clamp-2">
                        {rec.lesson.title}
                      </h3>
                      <div className="text-[10px] text-[var(--ink-muted)] flex items-center gap-1.5 truncate">
                        <span className="font-mono">{rec.lesson.courseCode}</span>
                        <span>·</span>
                        <span className="truncate">{recTeacher?.name}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {teacher && (
              <div className="pt-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                    Current Lecturer
                  </div>
                  <div className="font-semibold text-[var(--ink-primary)] truncate">
                    {teacher.name}
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
                  {teacher.masteryRate.toFixed(1)}%
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onBack}
            className="w-full py-2.5 px-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            Explore All 8 Knowledge Pillars
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </aside>
      </div>
    </div>
  );
}
