import { AlertTriangle, Play, X } from 'lucide-react';
import type { MiniGameItem } from '../../types';

interface MiniGameErrorModalProps {
  game: MiniGameItem | null;
  onClose: () => void;
  onOpenRelatedLesson: (lessonId: string) => void;
}

export function MiniGameErrorModal({
  game,
  onClose,
  onOpenRelatedLesson,
}: MiniGameErrorModalProps) {
  if (!game) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-error-title"
      data-testid="minigame-error-modal"
    >
      <div className="w-full max-w-md rounded-2xl bg-[var(--bg-surface)] border border-rose-500/40 shadow-2xl overflow-hidden">
        <div className="px-5 py-4 bg-rose-500/12 border-b border-rose-500/20 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-rose-500/20 text-rose-500 dark:text-rose-400 shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="game-error-title"
                className="font-display text-lg font-bold text-[var(--ink-primary)] leading-tight"
              >
                Unable to Launch Mini-Game
              </h2>
              <p className="text-xs font-mono text-rose-600 dark:text-rose-400 mt-0.5">
                {game.errorCode}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close game error dialog"
            className="p-1.5 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface-2)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="space-y-1.5">
            <div className="text-sm font-semibold text-[var(--ink-primary)]">
              “{game.title}” could not be started
            </div>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              {game.errorDetails}
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border-subtle)] p-3 text-[11px] font-mono text-[var(--ink-muted)] space-y-1">
            <div>Game ID: {game.id}</div>
            <div>Genre: {game.genre} · Runtime status: Offline (Demo Prototype)</div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg bg-[var(--bg-surface-2)] hover:opacity-90 border border-[var(--border-subtle)] text-xs font-semibold text-[var(--ink-primary)] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                const target = game.relatedLessonId;
                onClose();
                onOpenRelatedLesson(target);
              }}
              className="btn-institutional inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Open Related Video &amp; Sim
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
