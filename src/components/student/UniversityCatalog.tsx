import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  GitBranch,
  GraduationCap,
  Lock,
} from 'lucide-react';
import {
  KNOWLEDGE_PILLARS,
  PILLAR_MAP,
  UNIVERSITY_PROGRAMS,
} from '../../data/knowledgeTaxonomy';
import {
  computeProgramProgress,
  getDependencyChain,
} from '../../lib/knowledgeEngine';
import type {
  GradeSelection,
  KnowledgePillarId,
  LessonModule,
  TeacherProfile,
} from '../../types';

interface UniversityCatalogProps {
  lessons: LessonModule[];
  teachers: TeacherProfile[];
  completedLessonIds: string[];
  grade: GradeSelection;
  onOpenLesson: (lessonId: string) => void;
  onOpenKnowledgeMap: (pillarId?: KnowledgePillarId) => void;
}

export function UniversityCatalog({
  lessons,
  teachers,
  completedLessonIds,
  grade,
  onOpenLesson,
  onOpenKnowledgeMap,
}: UniversityCatalogProps) {
  const [selectedProgramId, setSelectedProgramId] = useState<string>(
    UNIVERSITY_PROGRAMS[0].id
  );
  const [selectedPillarFilter, setSelectedPillarFilter] = useState<
    KnowledgePillarId | 'all'
  >('all');

  const lessonMap = useMemo(
    () => new Map(lessons.map((l) => [l.id, l])),
    [lessons]
  );

  const teacherMap = useMemo(
    () => new Map(teachers.map((t) => [t.id, t])),
    [teachers]
  );

  const activeProgram = useMemo(
    () =>
      UNIVERSITY_PROGRAMS.find((p) => p.id === selectedProgramId) ??
      UNIVERSITY_PROGRAMS[0],
    [selectedProgramId]
  );

  const activeProgress = useMemo(
    () => computeProgramProgress(activeProgram, lessons, completedLessonIds),
    [activeProgram, lessons, completedLessonIds]
  );

  const catalogByPillar = useMemo(() => {
    const list =
      selectedPillarFilter === 'all'
        ? lessons
        : lessons.filter((l) => l.pillarId === selectedPillarFilter);

    return [...list].sort((a, b) =>
      (a.courseCode ?? a.title).localeCompare(b.courseCode ?? b.title)
    );
  }, [lessons, selectedPillarFilter]);

  return (
    <div className="space-y-10" data-testid="university-system-view">
      {/* Header Banner */}
      <section className="pb-6 border-b border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-amber-700 dark:text-amber-400">
            <GraduationCap className="w-3.5 h-3.5" />
            National University System · Structured Credit Pathways
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink-primary)] leading-tight">
            Structured Degree Architecture Built on a Non-Linear Graph
          </h1>
          <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
            Beneath every curiosity rabbit hole lies a formal university curriculum—complete with faculty credit sequences, verifiable prerequisite chains, and capstone laboratory fellowships open to self-paced learners at any stage
            {grade === 'all' ? '' : ` (currently previewing ${grade.replace('ages-', 'Ages ')})`}.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenKnowledgeMap()}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-strong)] hover:border-teal-600 dark:hover:border-teal-400 text-xs font-semibold text-[var(--ink-primary)] transition-colors cursor-pointer self-start lg:self-auto whitespace-nowrap"
        >
          <GitBranch className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
          Inspect Full Dependency Graph
        </button>
      </section>

      {/* Degree & Fellowship Pathways Selector + Active Syllabus */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left 5 cols: Degree Program Cards */}
        <div className="xl:col-span-5 space-y-3" role="tablist" aria-label="University Degree Pathways">
          <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Degree &amp; Fellowship Tracks ({UNIVERSITY_PROGRAMS.length})
          </div>
          {UNIVERSITY_PROGRAMS.map((program) => {
            const prog = computeProgramProgress(program, lessons, completedLessonIds);
            const isSelected = program.id === activeProgram.id;
            return (
              <button
                key={program.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-testid={`uni-program-${program.id}`}
                onClick={() => setSelectedProgramId(program.id)}
                className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer space-y-2.5 ${
                  isSelected
                    ? 'bg-[var(--bg-surface)] border-amber-600/60 dark:border-amber-400/50 shadow-sm'
                    : 'bg-[var(--bg-surface)]/65 border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-amber-700 dark:text-amber-400 font-semibold">
                    {program.degreeCode}
                  </span>
                  <span className="text-[var(--ink-muted)] tabular-nums">
                    {prog.earnedCredits}/{prog.totalCredits} cr
                  </span>
                </div>
                <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)] leading-snug">
                  {program.title}
                </h2>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {program.summary}
                </p>
                <div className="pt-1 space-y-1.5">
                  <div className="h-1 w-full rounded-full bg-[var(--bg-surface-2)] overflow-hidden">
                    <div
                      className="h-full bg-teal-600 dark:bg-teal-400 transition-all duration-300"
                      style={{ width: `${prog.percent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
                    <span>{program.faculty}</span>
                    <span className="font-mono tabular-nums">
                      {prog.completedCourses}/{prog.totalCourses} courses
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right 7 cols: Active Program Course Sequence & Dependency Ledger */}
        <div
          className="xl:col-span-7 tactile-card rounded-xl overflow-hidden"
          data-testid="uni-active-syllabus"
        >
          <div className="p-6 border-b border-[var(--border-subtle)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-700 dark:text-amber-400 font-semibold">
                {activeProgram.degreeCode}
              </span>
              <span className="font-mono text-xs text-[var(--ink-secondary)] tabular-nums">
                {activeProgress.earnedCredits} / {activeProgress.totalCredits} Credits Earned ({activeProgress.percent}%)
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)]">
              {activeProgram.title}
            </h2>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
              <span>Pillars bridged:</span>
              {activeProgram.pillarIds.map((pid) => (
                <button
                  key={pid}
                  type="button"
                  onClick={() => onOpenKnowledgeMap(pid)}
                  className="font-medium text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  {PILLAR_MAP[pid].roman}. {PILLAR_MAP[pid].shortName}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {activeProgram.courseIds.map((courseId, index) => {
              const course = lessonMap.get(courseId);
              if (!course) return null;
              const teacher = teacherMap.get(course.teacherId);
              const done = completedLessonIds.includes(course.id);
              const chain = getDependencyChain(lessons, course.id, completedLessonIds);

              return (
                <div
                  key={course.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--bg-surface-2)]/50 transition-colors"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                      <span className="text-[var(--ink-muted)] tabular-nums">
                        0{index + 1}
                      </span>
                      <span className="font-semibold text-[var(--ink-primary)]">
                        {course.courseCode}
                      </span>
                      <span className="text-[var(--ink-muted)]">·</span>
                      <span className="text-[var(--ink-muted)]">
                        {course.universityLevel}
                      </span>
                      <span className="text-[var(--ink-muted)]">·</span>
                      <span className="text-amber-700 dark:text-amber-400 tabular-nums">
                        {course.credits ?? 3} Credits
                      </span>
                      {done ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-sans font-semibold">
                          · <CheckCircle2 className="w-3.5 h-3.5" /> Credited
                        </span>
                      ) : !chain.isReady ? (
                        <span className="inline-flex items-center gap-1 text-[var(--ink-muted)] font-sans">
                          · <Lock className="w-3 h-3" /> Prereq recommended
                        </span>
                      ) : null}
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)] leading-snug">
                      {course.title}
                    </h3>

                    <p className="text-xs text-[var(--ink-secondary)] line-clamp-2 max-w-xl">
                      {course.subtitle}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[var(--ink-muted)] pt-0.5">
                      {teacher && (
                        <span>
                          Chair: <strong className="text-[var(--ink-secondary)]">{teacher.name}</strong> ({teacher.masteryRate.toFixed(1)}%)
                        </span>
                      )}
                      {chain.directPrerequisites.length > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px]">
                          <GitBranch className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                          Requires:{' '}
                          {chain.directPrerequisites
                            .map((p) => p.courseCode ?? p.title)
                            .join(', ')}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenLesson(course.id)}
                    className="btn-institutional inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    {done ? 'Review' : 'Enter Course'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="p-5 bg-[var(--bg-surface-2)]/70 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Award className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs">
                <div className="font-semibold text-[var(--ink-primary)]">
                  Capstone Fellowship Requirement
                </div>
                <div className="text-[var(--ink-secondary)]">
                  {activeProgram.capstoneTitle}
                </div>
              </div>
            </div>
            <span className="font-mono text-[11px] text-[var(--ink-muted)] shrink-0">
              Self-Paced · Open Admission
            </span>
          </div>
        </div>
      </section>

      {/* Complete National Course Directory by 8 Pillars */}
      <section className="space-y-4 pt-4 border-t border-[var(--border-subtle)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Master Course Registry
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-0.5">
              Complete Index Across All Eight Pillars ({catalogByPillar.length} Courses)
            </h2>
          </div>

          <select
            aria-label="Filter university directory by Knowledge Pillar"
            value={selectedPillarFilter}
            onChange={(e) =>
              setSelectedPillarFilter(e.target.value as KnowledgePillarId | 'all')
            }
            className="px-3.5 py-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-strong)] text-xs font-medium text-[var(--ink-primary)] focus:outline-none focus:border-teal-600 dark:focus:border-teal-400"
          >
            <option value="all">All Eight Knowledge Pillars</option>
            {KNOWLEDGE_PILLARS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.roman}. {p.name}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[10px] font-mono uppercase tracking-[0.12em] text-[var(--ink-muted)] bg-[var(--bg-surface-2)]/60">
                <th className="py-3 px-4 font-semibold">Code</th>
                <th className="py-3 px-4 font-semibold">Course Title</th>
                <th className="py-3 px-4 font-semibold hidden md:table-cell">Pillar</th>
                <th className="py-3 px-4 font-semibold hidden lg:table-cell">Prerequisites</th>
                <th className="py-3 px-4 font-semibold text-right">Credits</th>
                <th className="py-3 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {catalogByPillar.map((course) => {
                const pillar = course.pillarId ? PILLAR_MAP[course.pillarId] : undefined;
                const chain = getDependencyChain(lessons, course.id, completedLessonIds);
                const done = completedLessonIds.includes(course.id);

                return (
                  <tr
                    key={course.id}
                    className="hover:bg-[var(--bg-surface-2)]/40 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-mono font-semibold text-[var(--ink-primary)] whitespace-nowrap">
                      {course.courseCode}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                        <span>{course.title}</span>
                        {done && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        )}
                      </div>
                      <div className="text-[11px] text-[var(--ink-muted)] line-clamp-1 mt-0.5">
                        {course.subtitle}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 hidden md:table-cell text-[var(--ink-secondary)] whitespace-nowrap">
                      {pillar ? `${pillar.roman}. ${pillar.shortName}` : '—'}
                    </td>
                    <td className="py-3.5 px-4 hidden lg:table-cell font-mono text-[11px] text-[var(--ink-muted)] whitespace-nowrap">
                      {chain.directPrerequisites.length > 0
                        ? chain.directPrerequisites.map((p) => p.courseCode).join(', ')
                        : 'Open entry'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[var(--ink-secondary)]">
                      {course.credits ?? 3}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenLesson(course.id)}
                        className="inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Open
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
