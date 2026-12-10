import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';
import { ExhibitArtwork } from '../ExhibitArtwork';
import { DOMAIN_MINERALS } from '../../data/storefrontMedia';
import type { ExhibitUnlockStatus, LessonModule, SparkItem, TeacherProfile } from '../../types';

interface SparksPlayerModalProps {
  sparks: SparkItem[];
  initialIndex: number;
  teachers: TeacherProfile[];
  lessons: LessonModule[];
  getUnlockStatus: (lesson: LessonModule) => ExhibitUnlockStatus;
  onClose: () => void;
  onOpenLesson: (lesson: LessonModule) => void;
  onSparkSolved: (spark: SparkItem) => void;
}

/**
 * Focused, keyboard-navigable (ArrowUp / ArrowDown / Escape) Vertical 9:16 Spark Player.
 */
export const SparksPlayerModal: React.FC<SparksPlayerModalProps> = ({
  sparks,
  initialIndex,
  teachers,
  lessons,
  getUnlockStatus,
  onClose,
  onOpenLesson,
  onSparkSolved,
}) => {
  const [activeIndex, setActiveIndex] = useState(
    Math.max(0, Math.min(initialIndex, sparks.length - 1))
  );
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [elapsed, setElapsed] = useState(0);

  const spark = sparks[activeIndex];
  const mineral = DOMAIN_MINERALS[spark.domain] ?? DOMAIN_MINERALS.systems;
  const teacher = teachers.find((t) => t.id === spark.teacherId);
  const linkedLesson = lessons.find((l) => l.id === spark.linkedLessonId);
  const unlockStatus = linkedLesson ? getUnlockStatus(linkedLesson) : null;

  useEffect(() => {
    setSelectedOption(null);
    setElapsed(0);
  }, [activeIndex]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsed((prev) => (prev < spark.durationSeconds ? prev + 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [spark.durationSeconds, activeIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % sparks.length);
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + sparks.length) % sparks.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, sparks.length]);

  const handleAnswer = (optIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);
    if (
      optIdx === spark.microQuestion.correctIndex &&
      !solvedIds.includes(spark.id)
    ) {
      setSolvedIds((prev) => [...prev, spark.id]);
      onSparkSolved(spark);
    }
  };

  const progressPct = Math.min(100, (elapsed / spark.durationSeconds) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/84 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Vertical Spark Player"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-4xl flex-col items-center gap-5 md:flex-row md:items-stretch md:justify-center"
      >
        {/* 9:16 Vertical Monolith Card */}
        <div className="ceramic-elevated relative flex h-[78vh] max-h-[680px] w-full max-w-[380px] flex-col justify-between overflow-hidden rounded-2xl">
          {/* Kinetic Background Visual */}
          <div className="absolute inset-0">
            <ExhibitArtwork
              variant={spark.artworkVariant}
              title={spark.title}
              className="hero-kinetic-backdrop h-full w-full"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(180deg, rgba(10,11,14,0.72) 0%, rgba(10,11,14,0.34) 38%, rgba(10,11,14,0.94) 84%, #0A0B0E 100%)`,
              }}
            />
          </div>

          {/* Top Scrubber & Counter */}
          <div className="relative z-10 p-4">
            <div className="h-0.5 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: mineral.hex,
                }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F2F0EB]/85">
                Spark {activeIndex + 1}/{sparks.length} · {mineral.domainLabel}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] tabular-nums text-[#B6BAC5]">
                <Clock className="h-3 w-3" />
                {spark.durationSeconds}s
              </span>
            </div>
          </div>

          {/* Bottom Narrative */}
          <div className="relative z-10 space-y-3 p-5">
            {teacher && (
              <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D4A359]/45 bg-[#13151A] font-mono text-[10px] text-[#D4A359]">
                  {teacher.avatarInitials}
                </div>
                <span className="text-xs font-medium text-[#F2F0EB]">
                  {teacher.name}
                </span>
                <span className="font-mono text-[10px] text-[#D4A359]">
                  · {teacher.masteryRate.toFixed(1)}%
                </span>
              </div>
            )}
            <h2 className="font-display text-2xl font-medium leading-tight text-[#F2F0EB]">
              {spark.title}
            </h2>
            <p className="text-xs font-medium text-[#D4A359]">{spark.hook}</p>
            <p className="text-xs leading-relaxed text-[#B6BAC5]">
              {spark.insight}
            </p>
          </div>
        </div>

        {/* Side Instrument Panel: Micro-Check + Navigation + Full Exhibit Launch */}
        <div className="ceramic-card flex w-full max-w-sm flex-col justify-between rounded-2xl p-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/8 pb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4A359]">
                60-Second Pulse Check
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Spark player"
                className="btn-ceramic flex h-7 w-7 items-center justify-center rounded-md text-[#8A8F9D] hover:text-[#F2F0EB]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="text-sm font-medium leading-snug text-[#F2F0EB]">
              {spark.microQuestion.prompt}
            </p>

            <div className="space-y-2">
              {spark.microQuestion.options.map((opt, idx) => {
                const chosen = selectedOption === idx;
                const isCorrect = idx === spark.microQuestion.correctIndex;
                let stateClass =
                  'border-white/10 bg-[#0D0F13] text-[#B6BAC5] hover:border-white/25 hover:text-[#F2F0EB]';
                if (selectedOption !== null) {
                  if (isCorrect) {
                    stateClass =
                      'border-[#2E8B7A] bg-[#2E8B7A]/15 text-[#F2F0EB]';
                  } else if (chosen) {
                    stateClass =
                      'border-[#C4633E] bg-[#C4633E]/15 text-[#F2F0EB]';
                  } else {
                    stateClass = 'border-white/6 bg-[#0D0F13]/60 text-[#8A8F9D]';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleAnswer(idx)}
                    className={`w-full rounded-lg border px-3 py-2.5 text-left text-xs leading-relaxed transition-colors ${stateClass}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="rounded-lg border border-white/10 bg-[#0D0F13] p-3 text-xs leading-relaxed text-[#B6BAC5]">
                <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4A359]">
                  {selectedOption === spark.microQuestion.correctIndex ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2E8B7A]" />
                      Verified · +15 XP Awarded
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5 text-[#D4A359]" />
                      Concept Note
                    </>
                  )}
                </div>
                {spark.microQuestion.explanation}
              </div>
            )}
          </div>

          <div className="mt-5 space-y-3 border-t border-white/8 pt-4">
            {linkedLesson && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenLesson(linkedLesson);
                }}
                className="btn-institutional flex w-full items-center justify-between rounded-md px-3 py-2 text-xs font-semibold"
              >
                <span className="truncate">
                  {unlockStatus && !unlockStatus.unlocked
                    ? `Unlock: ${linkedLesson.title}`
                    : `Full Exhibit: ${linkedLesson.title}`}
                </span>
                {unlockStatus && !unlockStatus.unlocked ? (
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                )}
              </button>
            )}

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + sparks.length) % sparks.length)
                }
                className="btn-ceramic inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % sparks.length)}
                className="btn-ceramic inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium"
              >
                Next
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
