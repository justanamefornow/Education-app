import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import type { LessonModule, TeacherProfile } from '../types';

interface SpotTestModalProps {
  isOpen: boolean;
  lesson: LessonModule | null;
  teacher: TeacherProfile | null;
  allLessons: LessonModule[];
  teachers: TeacherProfile[];
  onSelectDifferentLesson: (lessonId: string) => void;
  onClose: () => void;
  onCompleteSpotTest: (
    lesson: LessonModule,
    score: number,
    total: number
  ) => { previousMastery: number; newMastery: number; xpEarned: number };
  onViewLeaderboard: () => void;
}

export function SpotTestModal({
  isOpen,
  lesson,
  teacher,
  allLessons,
  teachers,
  onSelectDifferentLesson,
  onClose,
  onCompleteSpotTest,
  onViewLeaderboard,
}: SpotTestModalProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{
    score: number;
    total: number;
    percent: number;
    previousMastery: number;
    newMastery: number;
    xpEarned: number;
  } | null>(null);

  const questions = useMemo(() => {
    if (!lesson) return [];
    return lesson.spotTestBank.slice(0, 3);
  }, [lesson]);

  if (!isOpen || !lesson || !teacher) return null;

  const allAnswered =
    questions.length > 0 && questions.every((q) => answers[q.id] !== undefined);

  const handleSubmit = () => {
    let score = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) score += 1;
    });
    const total = questions.length;
    const percent = Math.round((score / total) * 100);
    const update = onCompleteSpotTest(lesson, score, total);
    setResult({
      score,
      total,
      percent,
      ...update,
    });
  };

  const handleSwitchLesson = (nextLessonId: string) => {
    setAnswers({});
    setResult(null);
    onSelectDifferentLesson(nextLessonId);
  };

  const handleClose = () => {
    setAnswers({});
    setResult(null);
    onClose();
  };

  const delta = result
    ? Math.round((result.newMastery - result.previousMastery) * 10) / 10
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18182F]/60 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spot-test-title"
      data-testid="spot-test-modal"
    >
      <div className="w-full max-w-2xl rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-2xl overflow-hidden my-auto">
        <div className="px-6 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-100">
              <ShieldCheck className="w-4 h-4" />
              Randomised Quality Audit Simulation (Educator &amp; Council Tool)
            </div>
            <h2 id="spot-test-title" className="font-display text-xl font-bold">
              {lesson.title}
            </h2>
            <p className="text-xs text-emerald-50">
              Simulating a randomly sampled learner audit for <strong>{teacher.name}</strong>{' '}
              (current verified mastery:{' '}
              <span className="font-mono font-bold tabular-nums">
                {teacher.masteryRate.toFixed(1)}%
              </span>
              )
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close spot test"
            className="p-1.5 rounded-xl text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!result && (
          <div className="px-6 py-3 bg-[var(--bg-surface-2)] border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
            <label htmlFor="spot-lesson-picker" className="font-semibold text-[var(--ink-secondary)]">
              Sampled Concept &amp; Creator:
            </label>
            <select
              id="spot-lesson-picker"
              value={lesson.id}
              onChange={(e) => handleSwitchLesson(e.target.value)}
              className="px-2.5 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] text-xs font-medium text-[var(--ink-primary)] max-w-xs"
            >
              {allLessons.map((item) => {
                const t = teachers.find((x) => x.id === item.teacherId);
                return (
                  <option key={item.id} value={item.id}>
                    {item.title} — {t?.name ?? 'Creator'}
                  </option>
                );
              })}
            </select>
          </div>
        )}

        <div className="p-6 max-h-[64vh] overflow-y-auto space-y-5">
          {questions.map((q, idx) => {
            const picked = answers[q.id];
            return (
              <div key={q.id} className="space-y-2.5">
                <p className="text-sm font-bold text-[var(--ink-primary)]">
                  {idx + 1}. {q.prompt}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = picked === optIdx;
                    const isCorrect = optIdx === q.correctIndex;
                    let tone =
                      'bg-[var(--bg-surface-2)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:border-emerald-500';
                    if (result && isCorrect) {
                      tone =
                        'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                    } else if (result && isSelected && !isCorrect) {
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
                        disabled={Boolean(result)}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`w-full p-3 rounded-xl border-2 text-left text-xs leading-relaxed transition-colors cursor-pointer ${tone}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {result && (
                  <p className="text-xs text-[var(--ink-secondary)]">
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">Concept Note:</span>{' '}
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}

          {result && (
            <div
              className="rounded-2xl bg-emerald-50 dark:bg-emerald-500/12 border border-emerald-300 dark:border-emerald-500/35 p-4 space-y-3"
              data-testid="spot-test-results"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4" />
                  Audit Recorded: {result.score}/{result.total} ({result.percent}%)
                </div>
                <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300 tabular-nums">
                  +{result.xpEarned} XP logged
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-[var(--bg-surface)] border border-emerald-200 dark:border-emerald-500/25 p-3">
                  <div className="text-[var(--ink-muted)] font-medium">
                    {teacher.name}’s Live Verified Mastery
                  </div>
                  <div className="mt-1 font-mono text-base font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                    {result.previousMastery.toFixed(1)}% → {result.newMastery.toFixed(1)}%{' '}
                    <span className={delta >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                      ({delta >= 0 ? `+${delta.toFixed(1)}%` : `${delta.toFixed(1)}%`})
                    </span>
                  </div>
                </div>
                <div className="rounded-xl bg-[var(--bg-surface)] border border-emerald-200 dark:border-emerald-500/25 p-3">
                  <div className="text-[var(--ink-muted)] font-medium">Learning Guardian Signal</div>
                  <div className="mt-1 text-[var(--ink-secondary)] leading-relaxed">
                    {result.percent >= 67
                      ? 'Strong retention confirmed—boosts teacher’s verified national standing.'
                      : 'Flagged a targeted coaching card in Teacher Mode’s Learning Guardian queue.'}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-[var(--bg-surface-2)] border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          {result ? (
            <>
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded-xl bg-[var(--bg-surface)] hover:opacity-90 border border-[var(--border-strong)] text-xs font-bold text-[var(--ink-primary)] cursor-pointer"
              >
                Done
              </button>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onViewLeaderboard();
                }}
                className="tactile-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
              >
                Inspect Updated National Rankings
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <>
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                Answered {Object.keys(answers).length} of {questions.length} questions
              </span>
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmit}
                className="tactile-btn px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Submit Audit Sample
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
