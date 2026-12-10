import { useMemo, useState } from 'react';
import { CheckCircle2, Shuffle, Sparkles, X, Zap } from 'lucide-react';
import { calculateQuickQuizRewards } from '../../lib/progression';
import type { LessonModule } from '../../types';
import { CherryIcon, GemIcon } from '../GameAssets';

interface QuickQuizModalProps {
  isOpen: boolean;
  lessons: LessonModule[];
  initialLessonId?: string;
  onClose: () => void;
  onCompleteQuiz: (
    lesson: LessonModule,
    correct: number,
    total: number
  ) => { cherries: number; gems: number; xp: number };
}

export function QuickQuizModal({
  isOpen,
  lessons,
  initialLessonId,
  onClose,
  onCompleteQuiz,
}: QuickQuizModalProps) {
  const [chosenLessonId, setChosenLessonId] = useState<string>(
    initialLessonId ?? lessons[0]?.id ?? ''
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState<{
    correct: number;
    total: number;
    cherries: number;
    gems: number;
    xp: number;
  } | null>(null);

  const activeLesson = useMemo(
    () => lessons.find((l) => l.id === chosenLessonId) ?? lessons[0],
    [lessons, chosenLessonId]
  );

  const questions = useMemo(
    () => (activeLesson ? activeLesson.spotTestBank.slice(0, 3) : []),
    [activeLesson]
  );

  if (!isOpen || !activeLesson) return null;

  const allAnswered =
    questions.length > 0 && questions.every((q) => answers[q.id] !== undefined);

  const handleSurpriseMe = () => {
    const others = lessons.filter((l) => l.id !== activeLesson.id);
    const pick = others[Math.floor(Math.random() * others.length)] ?? lessons[0];
    setChosenLessonId(pick.id);
    setAnswers({});
    setFinished(null);
  };

  const handleSubmit = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct += 1;
    });
    const rewards = onCompleteQuiz(activeLesson, correct, questions.length);
    setFinished({
      correct,
      total: questions.length,
      ...rewards,
    });
  };

  const handleClose = () => {
    setAnswers({});
    setFinished(null);
    onClose();
  };

  const previewMax = calculateQuickQuizRewards(questions.length, questions.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18182F]/60 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-quiz-title"
      data-testid="quick-quiz-modal"
    >
      <div className="w-full max-w-2xl rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-2xl overflow-hidden my-auto">
        {/* Joyful Arcade Quiz Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-teal-600 via-teal-600 to-sky-600 text-white flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200">
              <Zap className="w-4 h-4 fill-amber-300 text-amber-200" />
              Curiosity Quick Quiz · Up to +{previewMax.cherries} Cherries &amp; +{previewMax.gems} Gems
            </div>
            <h2 id="quick-quiz-title" className="font-display text-xl font-bold">
              {activeLesson.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Quick Quiz"
            className="p-1.5 rounded-xl text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Topic Picker + Surprise Me */}
        {!finished && (
          <div className="px-6 py-3 bg-[var(--bg-surface-2)] border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
              <label htmlFor="quick-quiz-topic" className="font-semibold text-[var(--ink-secondary)] shrink-0">
                Topic:
              </label>
              <select
                id="quick-quiz-topic"
                value={activeLesson.id}
                onChange={(e) => {
                  setChosenLessonId(e.target.value);
                  setAnswers({});
                }}
                className="flex-1 max-w-sm px-2.5 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] text-xs font-medium text-[var(--ink-primary)]"
              >
                {lessons.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={handleSurpriseMe}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-500/20 hover:bg-amber-200 dark:hover:bg-amber-500/30 text-amber-900 dark:text-amber-300 font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Surprise Me
            </button>
          </div>
        )}

        {/* Questions */}
        <div className="p-6 max-h-[64vh] overflow-y-auto space-y-5">
          {questions.map((q, idx) => {
            const picked = answers[q.id];
            return (
              <div key={q.id} className="space-y-2.5" data-testid={`quick-quiz-q-${idx}`}>
                <p className="text-sm font-bold text-[var(--ink-primary)]">
                  {idx + 1}. {q.prompt}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = picked === optIdx;
                    const isCorrect = optIdx === q.correctIndex;
                    let cls =
                      'bg-[var(--bg-surface-2)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:border-teal-400';
                    if (finished && isCorrect) {
                      cls =
                        'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                    } else if (finished && isSelected && !isCorrect) {
                      cls =
                        'bg-rose-50 dark:bg-rose-500/15 border-rose-400 text-rose-900 dark:text-rose-200';
                    } else if (isSelected) {
                      cls =
                        'bg-teal-50 dark:bg-teal-500/15 border-teal-500 text-teal-950 dark:text-teal-200 font-semibold';
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(finished)}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`w-full p-3 rounded-xl border-2 text-left text-xs leading-relaxed transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {finished && (
                  <p className="text-xs text-[var(--ink-secondary)]">
                    <span className="font-bold text-teal-700 dark:text-teal-400">Aha moment:</span> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}

          {finished && (
            <div
              className="rounded-2xl bg-amber-50 dark:bg-amber-500/12 border border-amber-300 dark:border-amber-500/35 p-5 space-y-3"
              data-testid="quick-quiz-results"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 font-display text-lg font-bold text-[var(--ink-primary)]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  Awesome Run! {finished.correct} / {finished.total} Correct
                </div>
                <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-300 tabular-nums">
                  +{finished.xp} XP
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm font-mono font-bold tabular-nums">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-400">
                  <CherryIcon className="w-5 h-5" />+{finished.cherries} Cherries
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-sky-200 dark:border-sky-500/30 text-sky-600 dark:text-sky-400">
                  <GemIcon className="w-5 h-5" />+{finished.gems} Gems
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[var(--bg-surface-2)] border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          {finished ? (
            <>
              <button
                type="button"
                onClick={handleSurpriseMe}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--bg-surface)] hover:opacity-90 border border-[var(--border-strong)] text-xs font-bold text-[var(--ink-primary)] cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-teal-500" />
                Play Another Topic
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="tactile-btn px-5 py-2.5 rounded-xl btn-institutional text-xs font-bold cursor-pointer"
              >
                Collect Rewards
              </button>
            </>
          ) : (
            <>
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                Answered {Object.keys(answers).length} of {questions.length} — zero penalties, pure discovery
              </span>
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmit}
                className="tactile-btn px-5 py-2.5 rounded-xl bg-[#FF5A5F] hover:bg-[#F43F5E] disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold cursor-pointer"
              >
                Check Answers &amp; Claim Loot
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
