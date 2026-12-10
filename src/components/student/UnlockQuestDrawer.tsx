import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Lock, Sparkles, X } from 'lucide-react';
import { DOMAIN_MINERALS } from '../../data/storefrontMedia';
import type { ExhibitUnlockStatus, LessonModule } from '../../types';

interface UnlockQuestDrawerProps {
  lesson: LessonModule;
  status: ExhibitUnlockStatus;
  onClose: () => void;
  onStartPrerequisite: (lessonId: string) => void;
}

/**
 * Tactile Dark Ceramic drawer displayed when a student clicks a locked advanced exhibit.
 * Clearly shows required prerequisite mini-quests, live XP progress bar, and direct launch button.
 */
export const UnlockQuestDrawer: React.FC<UnlockQuestDrawerProps> = ({
  lesson,
  status,
  onClose,
  onStartPrerequisite,
}) => {
  const mineral = DOMAIN_MINERALS[lesson.domains[0]] ?? DOMAIN_MINERALS.systems;
  const xpPercent =
    status.requiredXp > 0
      ? Math.min(100, Math.round((status.currentXp / status.requiredXp) * 100))
      : 100;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/72"
      role="dialog"
      aria-modal="true"
      aria-label={`Unlock requirements for ${lesson.title}`}
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-white/12 bg-[#13151A] p-6 shadow-2xl"
        style={{
          backgroundImage: `radial-gradient(90% 45% at 50% 0%, rgba(${mineral.rgb}, 0.14), transparent 72%)`,
        }}
      >
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4A359]/35 bg-[#0D0F13] text-[#D4A359] shadow-inner">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4A359]">
                  Exhibit Locked · Unlock Quest
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#8A8F9D]">
                  {lesson.courseCode ?? 'EXPD 300'} · {mineral.domainLabel}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close unlock quest drawer"
              className="btn-ceramic flex h-8 w-8 items-center justify-center rounded-md text-[#8A8F9D] hover:text-[#F2F0EB]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Exhibit Summary */}
          <div>
            <h2 className="font-display text-2xl font-medium leading-tight text-[#F2F0EB]">
              {lesson.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#B6BAC5]">
              {lesson.subtitle}
            </p>
            <div className="mt-4 rounded-lg border border-white/8 bg-[#0D0F13] p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
                Why This Unlocks Capability
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F2F0EB]/90">
                {lesson.utilityStatement}
              </p>
            </div>
          </div>

          {/* Requirement 1: Prerequisite Quests */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
                01 · Prerequisite Mastery Quest
              </p>
              <span className="font-mono text-[11px] text-[#D4A359]">
                {status.missingPrereqs.length === 0 ? 'Cleared' : `${status.missingPrereqs.length} Required`}
              </span>
            </div>

            {status.missingPrereqs.length === 0 ? (
              <div className="flex items-center gap-2.5 rounded-lg border border-[#2E8B7A]/35 bg-[#0D0F13] px-3.5 py-3 text-xs text-[#F2F0EB]">
                <CheckCircle2 className="h-4 w-4 text-[#2E8B7A]" />
                All conceptual prerequisites are verified in your dossier.
              </div>
            ) : (
              <div className="space-y-2.5">
                {status.missingPrereqs.map((prereq) => (
                  <div
                    key={prereq.id}
                    className="ceramic-elevated rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                        {prereq.courseCode ?? 'FOUNDATION'} · {prereq.durationMinutes} min
                      </span>
                      <span className="font-mono text-[10px] text-[#D4A359]">
                        +{prereq.xpReward} XP
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-semibold text-[#F2F0EB]">
                      {prereq.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#8A8F9D]">
                      {prereq.subtitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => onStartPrerequisite(prereq.id)}
                      className="btn-institutional mt-3.5 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold"
                    >
                      Begin Prerequisite Quest
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Requirement 2: Cumulative Mastery XP */}
          {status.requiredXp > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
                  02 · Mastery Experience Threshold
                </p>
                <span className="font-mono text-xs tabular-nums text-[#F2F0EB]">
                  {status.currentXp.toLocaleString()} / {status.requiredXp.toLocaleString()} XP
                </span>
              </div>
              <div className="ceramic-recessed rounded-lg p-3.5">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/8">
                  <div
                    className="h-full rounded-full bg-[#D4A359] transition-all duration-500"
                    style={{ width: `${xpPercent}%` }}
                  />
                </div>
                <p className="mt-2.5 text-xs text-[#8A8F9D]">
                  {status.xpRemaining === 0 ? (
                    <span className="text-[#2E8B7A]">
                      XP threshold met. Complete the prerequisite quest above to unlock.
                    </span>
                  ) : (
                    <>
                      Earn <span className="font-mono text-[#D4A359]">{status.xpRemaining} more XP</span>{' '}
                      by completing the prerequisite quest or passing a Foundational Exam.
                    </>
                  )}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer note */}
        <div className="mt-6 border-t border-white/8 pt-4">
          <div className="flex items-center gap-2 text-[11px] text-[#8A8F9D]">
            <Sparkles className="h-3.5 w-3.5 text-[#D4A359]" />
            <span>
              Unlocking this exhibit permanently adds it to your Dossier transcript.
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
};
