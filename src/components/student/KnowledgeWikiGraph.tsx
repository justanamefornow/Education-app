import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  GitBranch,
  GraduationCap,
  Lock,
  Sparkles,
} from 'lucide-react';
import {
  KNOWLEDGE_PILLARS,
  PILLAR_MAP,
  UNIVERSITY_PROGRAMS,
} from '../../data/knowledgeTaxonomy';
import { DOMAIN_MINERALS } from '../../data/storefrontMedia';
import {
  computeProgramProgress,
  getDependencyChain,
} from '../../lib/knowledgeEngine';
import type {
  DomainId,
  ExhibitUnlockStatus,
  KnowledgePillarId,
  LessonModule,
} from '../../types';

interface KnowledgeWikiGraphProps {
  lessons: LessonModule[];
  completedLessonIds: string[];
  getUnlockStatus: (lesson: LessonModule) => ExhibitUnlockStatus;
  onOpenLesson: (lesson: LessonModule) => void;
  onOpenLockedLesson: (lesson: LessonModule) => void;
  onAmbientDomainChange?: (domain: DomainId) => void;
}

interface PositionedNode {
  lesson: LessonModule;
  x: number;
  y: number;
  tier: number;
}

/**
 * Dark Ceramic Skill Tree — Visual Prerequisite & Unlock Map.
 * Clearly distinguishes Mastered (Burnished Brass), Ready/Unlocked (Mineral Pigment),
 * and Locked (Recessed Ceramic + Lock Sigil) knowledge nodes across all 8 Pillars.
 */
export const KnowledgeWikiGraph: React.FC<KnowledgeWikiGraphProps> = ({
  lessons,
  completedLessonIds,
  getUnlockStatus,
  onOpenLesson,
  onOpenLockedLesson,
  onAmbientDomainChange,
}) => {
  const [selectedPillar, setSelectedPillar] = useState<KnowledgePillarId | 'all'>('all');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('les-mars-edl');

  const completedSet = useMemo(() => new Set(completedLessonIds), [completedLessonIds]);

  const visibleLessons = useMemo(() => {
    if (selectedPillar === 'all') return lessons;
    return lessons.filter((l) => l.pillarId === selectedPillar);
  }, [lessons, selectedPillar]);

  // Compute deterministic topological tier layout (0 = Roots, 1 = Core, 2 = Advanced, 3 = Specialist)
  const { nodes, edges, svgHeight } = useMemo(() => {
    const byId = new Map(visibleLessons.map((l) => [l.id, l]));
    const tierMemo = new Map<string, number>();

    const computeTier = (id: string, stack = new Set<string>()): number => {
      if (tierMemo.has(id)) return tierMemo.get(id)!;
      if (stack.has(id)) return 0;
      stack.add(id);
      const node = byId.get(id);
      if (!node || !node.prerequisiteIds || node.prerequisiteIds.length === 0) {
        tierMemo.set(id, 0);
        return 0;
      }
      const inViewPrereqs = node.prerequisiteIds.filter((pid) => byId.has(pid));
      if (inViewPrereqs.length === 0) {
        tierMemo.set(id, 0);
        return 0;
      }
      const maxParent = Math.max(
        ...inViewPrereqs.map((pid) => computeTier(pid, new Set(stack)))
      );
      const tier = Math.min(3, maxParent + 1);
      tierMemo.set(id, tier);
      return tier;
    };

    visibleLessons.forEach((l) => computeTier(l.id));

    const buckets: LessonModule[][] = [[], [], [], []];
    visibleLessons.forEach((l) => {
      const t = tierMemo.get(l.id) ?? 0;
      buckets[t].push(l);
    });

    const maxInBucket = Math.max(...buckets.map((b) => b.length), 4);
    const dynamicHeight = Math.max(460, maxInBucket * 72 + 44);

    const positioned: PositionedNode[] = [];
    const posMap = new Map<string, PositionedNode>();
    const colXs = [105, 345, 585, 765];

    buckets.forEach((col, tierIdx) => {
      const count = Math.max(1, col.length);
      const stepY = (dynamicHeight - 56) / count;
      const shouldStagger = col.length > 6;
      col.forEach((lesson, rowIdx) => {
        const staggerX = shouldStagger ? (rowIdx % 2 === 0 ? -52 : 52) : 0;
        const node: PositionedNode = {
          lesson,
          x: colXs[tierIdx] + staggerX,
          y: Math.round(stepY * rowIdx + stepY / 2 + 28),
          tier: tierIdx,
        };
        positioned.push(node);
        posMap.set(lesson.id, node);
      });
    });

    const directedEdges: { from: PositionedNode; to: PositionedNode }[] = [];
    positioned.forEach((toNode) => {
      (toNode.lesson.prerequisiteIds ?? []).forEach((preId) => {
        const fromNode = posMap.get(preId);
        if (fromNode) {
          directedEdges.push({ from: fromNode, to: toNode });
        }
      });
    });

    return { nodes: positioned, edges: directedEdges, svgHeight: dynamicHeight };
  }, [visibleLessons]);

  const activeLesson = useMemo(() => {
    return (
      visibleLessons.find((l) => l.id === selectedLessonId) ??
      lessons.find((l) => l.id === selectedLessonId) ??
      visibleLessons[0] ??
      lessons[0]
    );
  }, [visibleLessons, lessons, selectedLessonId]);

  const activeChain = useMemo(
    () =>
      activeLesson
        ? getDependencyChain(lessons, activeLesson.id, completedLessonIds)
        : null,
    [lessons, activeLesson, completedLessonIds]
  );

  const activeUnlock = activeLesson ? getUnlockStatus(activeLesson) : null;
  const activeMineral = activeLesson
    ? DOMAIN_MINERALS[activeLesson.domains[0]] ?? DOMAIN_MINERALS.systems
    : DOMAIN_MINERALS.systems;

  const unlockedCount = useMemo(
    () => lessons.filter((l) => getUnlockStatus(l).unlocked).length,
    [lessons, getUnlockStatus]
  );
  const lockedCount = lessons.length - unlockedCount;

  return (
    <div className="space-y-8 pb-16">
      {/* Header & Status Summary */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/8 pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4A359]">
            Non-Linear Dependency Graph · All 8 Knowledge Pillars
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-[#F2F0EB] sm:text-4xl">
            National Knowledge Skill Tree
          </h1>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#8A8F9D]">
            Trace how foundational concepts unlock advanced simulations and university fellowships. Select any node to inspect prerequisites or begin its unlock quest.
          </p>
        </div>

        <div className="flex items-center gap-4 font-mono text-[11px] text-[#B6BAC5]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#D4A359]" />
            {completedLessonIds.length} Mastered
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#2E8B7A]" />
            {unlockedCount - completedLessonIds.length} Ready
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3 w-3 text-[#8A8F9D]" />
            {lockedCount} Locked
          </span>
        </div>
      </div>

      {/* Compact Pillar Selector Strip */}
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSelectedPillar('all')}
          className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
            selectedPillar === 'all'
              ? 'btn-institutional'
              : 'btn-ceramic text-[#8A8F9D] hover:text-[#F2F0EB]'
          }`}
        >
          All 8 Pillars ({lessons.length})
        </button>
        {KNOWLEDGE_PILLARS.map((pillar) => {
          const isSelected = selectedPillar === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setSelectedPillar(pillar.id)}
              className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                isSelected
                  ? 'btn-institutional'
                  : 'btn-ceramic text-[#8A8F9D] hover:text-[#F2F0EB]'
              }`}
            >
              {pillar.roman}. {pillar.shortName}
            </button>
          );
        })}
      </div>

      {/* Main Split: Interactive Ceramic DAG Canvas + Prerequisite Inspector */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="ceramic-card overflow-hidden rounded-2xl p-4 lg:col-span-8">
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
            <span>Tier 100 · Foundations</span>
            <span>Tier 200 · Core</span>
            <span>Tier 300 · Seminars</span>
            <span>Tier 400 · Gated</span>
          </div>

          <div className="ceramic-recessed relative max-h-[540px] overflow-auto rounded-xl">
            <svg
              viewBox={`0 0 860 ${svgHeight}`}
              style={{ height: `${svgHeight}px` }}
              className="w-full min-w-[700px]"
              role="img"
              aria-label="Interactive prerequisite skill tree"
            >
              {/* Subtle vertical tier dividers */}
              {[215, 480, 675].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1={14}
                  x2={x}
                  y2={svgHeight - 14}
                  stroke="rgba(255,255,255,0.045)"
                  strokeDasharray="3 5"
                />
              ))}

              {/* Directed prerequisite edges */}
              {edges.map(({ from, to }) => {
                const touchesActive =
                  activeLesson &&
                  (from.lesson.id === activeLesson.id ||
                    to.lesson.id === activeLesson.id);
                const toUnlocked = getUnlockStatus(to.lesson).unlocked;
                const midX = (from.x + to.x) / 2;
                const d = `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;
                return (
                  <path
                    key={`${from.lesson.id}-${to.lesson.id}`}
                    d={d}
                    fill="none"
                    stroke={
                      touchesActive
                        ? '#D4A359'
                        : toUnlocked
                          ? 'rgba(255,255,255,0.18)'
                          : 'rgba(255,255,255,0.08)'
                    }
                    strokeWidth={touchesActive ? 2 : 1.15}
                    strokeDasharray={!toUnlocked ? '4 4' : undefined}
                  />
                );
              })}

              {/* Nodes */}
              {nodes.map(({ lesson, x, y }) => {
                const isSelected = activeLesson?.id === lesson.id;
                const isMastered = completedSet.has(lesson.id);
                const status = getUnlockStatus(lesson);
                const mineral =
                  DOMAIN_MINERALS[lesson.domains[0]] ?? DOMAIN_MINERALS.systems;

                const fill = isMastered
                  ? '#262015'
                  : status.unlocked
                    ? '#161A22'
                    : '#0D0F13';
                const stroke = isSelected
                  ? '#F2F0EB'
                  : isMastered
                    ? '#D4A359'
                    : status.unlocked
                      ? mineral.hex
                      : 'rgba(255,255,255,0.14)';

                return (
                  <g
                    key={lesson.id}
                    transform={`translate(${x}, ${y})`}
                    className="cursor-pointer"
                    onClick={() => {
                      setSelectedLessonId(lesson.id);
                      onAmbientDomainChange?.(lesson.domains[0]);
                    }}
                  >
                    {isSelected && (
                      <circle
                        r={24}
                        fill="none"
                        stroke={mineral.hex}
                        strokeOpacity="0.45"
                        strokeWidth="1.5"
                      />
                    )}
                    <circle
                      r={17}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isSelected ? 2.2 : 1.4}
                    />

                    {/* Status Glyph */}
                    {isMastered ? (
                      <text
                        textAnchor="middle"
                        dy="4"
                        fill="#D4A359"
                        fontSize="11"
                        fontWeight="700"
                      >
                        ✓
                      </text>
                    ) : !status.unlocked ? (
                      <text
                        textAnchor="middle"
                        dy="4"
                        fill="#8A8F9D"
                        fontSize="10"
                      >
                        🔒
                      </text>
                    ) : (
                      <circle r={4} fill={mineral.hex} />
                    )}

                    {/* Node Label */}
                    <text
                      y={31}
                      textAnchor="middle"
                      fill={status.unlocked ? '#F2F0EB' : '#8A8F9D'}
                      fontSize="9.5"
                      fontFamily="Manrope, sans-serif"
                      fontWeight={isSelected ? '600' : '500'}
                    >
                      {lesson.title.length > 22
                        ? `${lesson.title.slice(0, 21)}…`
                        : lesson.title}
                    </text>
                    <text
                      y={-22}
                      textAnchor="middle"
                      fill={isMastered ? '#D4A359' : '#8A8F9D'}
                      fontSize="8"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {lesson.courseCode ?? 'EXPD'}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right Ceramic Inspector */}
        {activeLesson && activeChain && activeUnlock && (
          <aside className="ceramic-elevated flex flex-col justify-between rounded-2xl p-5 lg:col-span-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                <span style={{ color: activeMineral.hex }}>
                  {activeLesson.courseCode ?? 'EXPD'} ·{' '}
                  {activeLesson.pillarId
                    ? PILLAR_MAP[activeLesson.pillarId]?.shortName
                    : activeMineral.domainLabel}
                </span>
                <span className="text-[#D4A359]">
                  {completedSet.has(activeLesson.id)
                    ? 'Mastered'
                    : activeUnlock.unlocked
                      ? 'Unlocked'
                      : 'Locked'}
                </span>
              </div>

              <div>
                <h2 className="font-display text-2xl font-medium leading-tight text-[#F2F0EB]">
                  {activeLesson.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#B6BAC5]">
                  {activeLesson.utilityStatement}
                </p>
              </div>

              {/* Upstream Prerequisites */}
              <div className="space-y-2 border-t border-white/8 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
                  Prerequisites ({activeChain.directPrerequisites.length})
                </p>
                {activeChain.directPrerequisites.length === 0 ? (
                  <p className="text-xs text-[#2E8B7A]">
                    Foundational entry point — zero prerequisites required.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {activeChain.directPrerequisites.map((pre) => {
                      const done = completedSet.has(pre.id);
                      return (
                        <button
                          key={pre.id}
                          type="button"
                          onClick={() => setSelectedLessonId(pre.id)}
                          className="flex w-full items-center justify-between rounded-lg border border-white/8 bg-[#0D0F13] px-3 py-2 text-left text-xs transition-colors hover:border-white/20"
                        >
                          <span className="truncate text-[#F2F0EB]">{pre.title}</span>
                          {done ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#D4A359]" />
                          ) : (
                            <span className="font-mono text-[10px] text-[#D4A359]">
                              Required
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Downstream Unlocks */}
              <div className="space-y-2 border-t border-white/8 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
                  Unlocks Next ({activeChain.unlocks.length})
                </p>
                {activeChain.unlocks.length === 0 ? (
                  <p className="text-xs text-[#8A8F9D]">
                    Capstone seminar exhibit in this branch.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {activeChain.unlocks.map((next) => (
                      <button
                        key={next.id}
                        type="button"
                        onClick={() => setSelectedLessonId(next.id)}
                        className="flex w-full items-center justify-between rounded-lg border border-white/8 bg-[#0D0F13] px-3 py-2 text-left text-xs text-[#B6BAC5] transition-colors hover:border-white/20 hover:text-[#F2F0EB]"
                      >
                        <span className="truncate">{next.title}</span>
                        <GitBranch className="h-3.5 w-3.5 shrink-0 text-[#8A8F9D]" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Action Footer */}
            <div className="mt-5 space-y-2 border-t border-white/8 pt-4">
              {activeUnlock.unlocked ? (
                <button
                  type="button"
                  onClick={() => onOpenLesson(activeLesson)}
                  className="btn-institutional flex w-full items-center justify-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold"
                >
                  {completedSet.has(activeLesson.id)
                    ? 'Review Mastered Exhibit'
                    : 'Enter Exhibit'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <>
                  <p className="font-mono text-[10px] text-[#D4A359]">
                    Locked · {activeUnlock.shortReason}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenLockedLesson(activeLesson)}
                    className="btn-brass flex w-full items-center justify-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Open Unlock Quest Drawer
                  </button>
                </>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* National University Degree Pathways Built Directly Over the Skill Tree */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/8 pb-3">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-[#D4A359]" />
            <h2 className="font-display text-2xl font-medium text-[#F2F0EB]">
              Accredited Degree & Fellowship Sequences
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
            Credits Tracked Automatically
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {UNIVERSITY_PROGRAMS.map((prog) => {
            const progress = computeProgramProgress(prog, lessons, completedLessonIds);
            return (
              <div key={prog.id} className="ceramic-card rounded-xl p-5">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4A359]">
                  <span>{prog.degreeCode}</span>
                  <span className="tabular-nums">
                    {progress.earnedCredits} / {progress.totalCredits} Credits
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-xl font-medium text-[#F2F0EB]">
                  {prog.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#8A8F9D]">
                  {prog.summary}
                </p>
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/8">
                  <div
                    className="h-full rounded-full bg-[#D4A359] transition-all duration-500"
                    style={{ width: `${Math.max(4, progress.percent)}%` }}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#8A8F9D]">
                  <span>
                    {progress.completedCourses} of {progress.totalCourses} exhibits mastered
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#B6BAC5]">
                    <Sparkles className="h-3 w-3 text-[#D4A359]" />
                    Capstone: {prog.capstoneTitle.split(' ').slice(0, 4).join(' ')}…
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
