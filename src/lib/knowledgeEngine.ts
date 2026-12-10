import { LESSON_TAXONOMY_MAP, PILLAR_MAP } from '../data/knowledgeTaxonomy';
import { EXHIBIT_GATE_MAP } from '../data/storefrontMedia';
import type {
  DependencyChainSummary,
  ExhibitUnlockStatus,
  InterestTagId,
  KnowledgePillarId,
  LessonModule,
  MediaFormat,
  RabbitHoleRecommendation,
  UniversityProgram,
} from '../types';

function inferFallbackPillar(lesson: LessonModule): KnowledgePillarId {
  const primary = lesson.domains[0];
  if (primary === 'physics') return 'futurism-technology';
  if (primary === 'economics') return 'politics-law-economics-society';
  if (primary === 'arts') return 'communication-design-arts-literature';
  if (primary === 'philosophy') return 'philosophy-maths-science';
  return 'philosophy-maths-science';
}

function inferDefaultMediaFormat(lesson: LessonModule): MediaFormat {
  if (lesson.mediaFormat) return lesson.mediaFormat;
  if (lesson.contentType === 'Interactive Simulation' || lesson.contentType === 'Lab Mission') {
    return 'Playable Lab';
  }
  return 'Cinema Video';
}

/**
 * Enriches any lesson module (seeded or newly published in Teacher Creator Studio)
 * with its overarching Knowledge Pillar, university course code, credit load,
 * explicit topic prerequisite chain, and game-like unlock gating metadata.
 */
export function enrichLessonWithTaxonomy(lesson: LessonModule): LessonModule {
  const entry = LESSON_TAXONOMY_MAP[lesson.id];
  const gate = EXHIBIT_GATE_MAP[lesson.id];
  const mediaFormat = lesson.mediaFormat ?? gate?.mediaFormat ?? inferDefaultMediaFormat(lesson);
  const requiredXp = lesson.requiredXp ?? gate?.requiredXp;
  const gatedByPrerequisites =
    lesson.gatedByPrerequisites ??
    gate?.gatedByPrerequisites ??
    Boolean(lesson.requiredXp || (lesson.isUserPublished && (lesson.prerequisiteIds?.length ?? 0) > 0));

  if (entry) {
    return {
      ...lesson,
      mediaFormat,
      requiredXp,
      gatedByPrerequisites,
      pillarId: lesson.pillarId ?? entry.pillarId,
      courseCode: lesson.courseCode ?? entry.courseCode,
      credits: lesson.credits ?? entry.credits,
      universityLevel: lesson.universityLevel ?? entry.universityLevel,
      prerequisiteIds: lesson.prerequisiteIds ?? entry.prerequisiteIds,
      conceptTags: lesson.conceptTags ?? entry.conceptTags,
    };
  }
  const fallbackPillar = lesson.pillarId ?? inferFallbackPillar(lesson);
  return {
    ...lesson,
    mediaFormat,
    requiredXp,
    gatedByPrerequisites,
    pillarId: fallbackPillar,
    courseCode: lesson.courseCode ?? 'EXPD 200',
    credits: lesson.credits ?? 3,
    universityLevel: lesson.universityLevel ?? '200 · Core',
    prerequisiteIds: lesson.prerequisiteIds ?? lesson.relatedLessonIds.slice(0, 1),
    conceptTags: lesson.conceptTags ?? lesson.domains,
  };
}

/**
 * Computes the complete, cycle-safe dependency chain around any topic:
 * - directPrerequisites: immediate upstream foundations
 * - upstreamChain: full topological sequence of foundational prerequisites
 * - unlocks: downstream topics that build directly on this topic
 * - isReady: whether all direct prerequisites are completed
 */
export function getDependencyChain(
  lessons: LessonModule[],
  lessonId: string,
  completedIds: string[] = []
): DependencyChainSummary {
  const byId = new Map<string, LessonModule>();
  lessons.forEach((l) => byId.set(l.id, l));
  const completedSet = new Set(completedIds);

  const target = byId.get(lessonId);
  if (!target) {
    return {
      directPrerequisites: [],
      upstreamChain: [],
      unlocks: [],
      missingPrerequisites: [],
      isReady: true,
    };
  }

  const directIds = (target.prerequisiteIds ?? []).filter(
    (id) => id !== lessonId && byId.has(id)
  );
  const directPrerequisites = directIds
    .map((id) => byId.get(id)!)
    .filter(Boolean);

  // Cycle-safe post-order DFS for topological upstream ordering (roots first)
  const visited = new Set<string>([lessonId]);
  const visiting = new Set<string>([lessonId]);
  const orderedUpstream: LessonModule[] = [];

  const visit = (id: string) => {
    if (visited.has(id) || visiting.has(id)) return;
    visiting.add(id);
    const node = byId.get(id);
    if (node) {
      (node.prerequisiteIds ?? []).forEach((preId) => {
        if (byId.has(preId)) visit(preId);
      });
      orderedUpstream.push(node);
    }
    visiting.delete(id);
    visited.add(id);
  };

  directIds.forEach((id) => visit(id));

  const unlocks = lessons.filter(
    (l) => l.id !== lessonId && (l.prerequisiteIds ?? []).includes(lessonId)
  );

  const missingPrerequisites = directPrerequisites.filter(
    (pre) => !completedSet.has(pre.id)
  );

  return {
    directPrerequisites,
    upstreamChain: orderedUpstream,
    unlocks,
    missingPrerequisites,
    isReady: missingPrerequisites.length === 0,
  };
}

/**
 * YouTube-style Non-Linear "Rabbit-Hole" Recommendation Engine.
 *
 * Ranks next topics from a currently watched lesson using a multi-factor graph + semantic model:
 * 1. Direct Dependency Momentum: topics unlocked by current lesson (+46) or foundational prerequisites (+34)
 * 2. Explicit Wiki Graph Bridges: bidirectional relatedLessonIds (+28)
 * 3. Pillar Continuity: same overarching Knowledge Pillar (+18)
 * 4. Semantic Concept & Interest Overlap: shared conceptTags, domains, and student's chosen interests
 * 5. Cross-Disciplinary Curiosity Leap: guarantees at least one unexpected bridge from a DIFFERENT pillar
 * 6. Trail Deduplication: heavily penalizes lessons already visited in the current rabbit-hole trail
 */
export function computeRabbitHoleRecommendations(
  lessons: LessonModule[],
  currentLessonId: string,
  trailIds: string[] = [],
  selectedInterests: InterestTagId[] = [],
  limit = 6
): RabbitHoleRecommendation[] {
  const current = lessons.find((l) => l.id === currentLessonId);
  if (!current) return [];

  const recentTrailSet = new Set(trailIds);
  const interestSet = new Set(selectedInterests);
  const currentConcepts = new Set(current.conceptTags ?? []);
  const currentDomains = new Set(current.domains);
  const currentRelated = new Set(current.relatedLessonIds);
  const currentPrereqs = new Set(current.prerequisiteIds ?? []);

  const scored: RabbitHoleRecommendation[] = [];

  for (const candidate of lessons) {
    if (candidate.id === currentLessonId) continue;

    let score = 0;
    const candidatePrereqs = new Set(candidate.prerequisiteIds ?? []);
    const isUnlock = candidatePrereqs.has(currentLessonId);
    const isPrereq = currentPrereqs.has(candidate.id);
    const isWikiBridge =
      currentRelated.has(candidate.id) ||
      candidate.relatedLessonIds.includes(currentLessonId);
    const samePillar =
      Boolean(current.pillarId) && candidate.pillarId === current.pillarId;

    const sharedConcepts = (candidate.conceptTags ?? []).filter((c) =>
      currentConcepts.has(c)
    ).length;
    const sharedDomains = candidate.domains.filter((d) =>
      currentDomains.has(d)
    ).length;
    const interestHits = candidate.interestTags.filter((t) =>
      interestSet.has(t)
    ).length;

    let relationKind: RabbitHoleRecommendation['relationKind'] = 'curiosity-leap';
    let reason = 'Cross-disciplinary curiosity bridge';

    if (isUnlock) {
      score += 46;
      relationKind = 'unlocks-next';
      reason = `Unlocks directly from ${current.courseCode ?? 'this topic'}`;
    } else if (isPrereq) {
      score += 34;
      relationKind = 'prerequisite';
      reason = 'Foundational prerequisite';
    } else if (isWikiBridge && !samePillar) {
      score += 32;
      relationKind = 'curiosity-leap';
      const targetPillar = candidate.pillarId
        ? PILLAR_MAP[candidate.pillarId]?.shortName
        : 'another field';
      reason = `Cross-pillar bridge · ${targetPillar}`;
    } else if (isWikiBridge) {
      score += 28;
      relationKind = 'same-pillar';
      reason = 'Connected inquiry in this pillar';
    } else if (samePillar) {
      score += 18;
      relationKind = 'same-pillar';
      const pillarName = candidate.pillarId
        ? PILLAR_MAP[candidate.pillarId]?.shortName
        : 'this discipline';
      reason = `Deeper in ${pillarName}`;
    } else {
      const targetPillar = candidate.pillarId
        ? PILLAR_MAP[candidate.pillarId]?.shortName
        : 'adjacent discipline';
      reason = `Curiosity leap · ${targetPillar}`;
    }

    score += sharedConcepts * 9;
    score += sharedDomains * 6;
    score += interestHits * 5;

    // Slight quality/engagement tie-breaker
    score += Math.min(4, Math.floor(candidate.views / 20000));

    // Penalize topics already visited in this rabbit-hole session so the trail always moves forward
    if (recentTrailSet.has(candidate.id)) {
      score -= 40;
    }

    scored.push({
      lesson: candidate,
      score,
      relationKind,
      reason,
    });
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return b.lesson.views - a.lesson.views;
  });

  const top = scored.slice(0, limit);

  // Guarantee at least one cross-pillar "Curiosity Leap" in the visible rail when available
  const hasCrossPillar = top.some(
    (item) => item.lesson.pillarId && item.lesson.pillarId !== current.pillarId
  );
  if (!hasCrossPillar && top.length >= 2) {
    const leap = scored.find(
      (item) =>
        item.lesson.pillarId &&
        item.lesson.pillarId !== current.pillarId &&
        !recentTrailSet.has(item.lesson.id)
    );
    if (leap) {
      top[top.length - 1] = {
        ...leap,
        relationKind: 'curiosity-leap',
        reason: `Curiosity leap · ${PILLAR_MAP[leap.lesson.pillarId!]?.shortName ?? 'Cross-Disciplinary'}`,
      };
    }
  }

  return top;
}

export function computeProgramProgress(
  program: UniversityProgram,
  lessons: LessonModule[],
  completedIds: string[]
): {
  completedCourses: number;
  totalCourses: number;
  earnedCredits: number;
  totalCredits: number;
  percent: number;
} {
  const completedSet = new Set(completedIds);
  const byId = new Map(lessons.map((l) => [l.id, l]));
  let completedCourses = 0;
  let earnedCredits = 0;
  let calculatedCredits = 0;

  program.courseIds.forEach((id) => {
    const course = byId.get(id);
    const cr = course?.credits ?? 3;
    calculatedCredits += cr;
    if (completedSet.has(id)) {
      completedCourses += 1;
      earnedCredits += cr;
    }
  });

  const totalCourses = program.courseIds.length;
  const totalCredits = calculatedCredits || program.totalCredits;
  const percent =
    totalCredits > 0 ? Math.round((earnedCredits / totalCredits) * 100) : 0;

  return {
    completedCourses,
    totalCourses,
    earnedCredits,
    totalCredits,
    percent,
  };
}

/**
 * Evaluates whether a gated exhibit is currently unlocked for a student based on
 * explicit prerequisite completion and cumulative XP requirements.
 */
export function evaluateExhibitUnlock(
  lesson: LessonModule,
  allLessons: LessonModule[],
  completedLessonIds: string[],
  totalXp: number
): ExhibitUnlockStatus {
  const requiredXp = lesson.requiredXp ?? 0;
  const isGated = Boolean(lesson.gatedByPrerequisites || requiredXp > 0);
  const completedSet = new Set(completedLessonIds);

  if (!isGated || completedSet.has(lesson.id)) {
    return {
      unlocked: true,
      isGated,
      missingPrereqIds: [],
      missingPrereqs: [],
      requiredXp,
      currentXp: totalXp,
      xpRemaining: 0,
      shortReason: 'Unlocked',
    };
  }

  const byId = new Map(allLessons.map((l) => [l.id, l]));
  const prereqIds = (lesson.prerequisiteIds ?? []).filter(
    (id) => id !== lesson.id && byId.has(id)
  );
  const missingPrereqIds = prereqIds.filter((id) => !completedSet.has(id));
  const missingPrereqs = missingPrereqIds
    .map((id) => byId.get(id)!)
    .filter(Boolean);

  const xpRemaining = Math.max(0, requiredXp - totalXp);
  const unlocked = missingPrereqIds.length === 0 && xpRemaining === 0;

  let shortReason = 'Unlocked';
  if (!unlocked) {
    if (missingPrereqs.length > 0) {
      shortReason = `Complete "${missingPrereqs[0].title}" Quest`;
    } else if (xpRemaining > 0) {
      shortReason = `Requires ${requiredXp.toLocaleString()} XP`;
    }
  }

  return {
    unlocked,
    isGated,
    missingPrereqIds,
    missingPrereqs,
    requiredXp,
    currentXp: totalXp,
    xpRemaining,
    shortReason,
  };
}

/**
 * Compares before/after student progression state and returns every exhibit
 * that transitioned from Locked -> Unlocked, used to trigger the restrained
 * "Knowledge Unlocked" brass toast notification.
 */
export function detectNewlyUnlockedExhibits(
  allLessons: LessonModule[],
  prevCompletedIds: string[],
  prevTotalXp: number,
  nextCompletedIds: string[],
  nextTotalXp: number
): LessonModule[] {
  return allLessons.filter((lesson) => {
    const before = evaluateExhibitUnlock(
      lesson,
      allLessons,
      prevCompletedIds,
      prevTotalXp
    );
    const after = evaluateExhibitUnlock(
      lesson,
      allLessons,
      nextCompletedIds,
      nextTotalXp
    );
    return !before.unlocked && after.unlocked;
  });
}

