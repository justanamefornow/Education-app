import type {
  CouncilProposal,
  DomainId,
  InterestTagId,
  LessonModule,
  NewModuleDraft,
  TeacherProfile,
} from '../types';

export const XP_PER_LEVEL = 500;

export function getTotalXp(domainXp: Record<DomainId, number>): number {
  return Object.values(domainXp).reduce((sum, val) => sum + val, 0);
}

export function getLevelInfo(totalXp: number): {
  level: number;
  currentLevelXp: number;
  xpForNextLevel: number;
  progressPercent: number;
} {
  const safeXp = Math.max(0, Math.floor(totalXp));
  const level = Math.floor(safeXp / XP_PER_LEVEL) + 1;
  const currentLevelXp = safeXp % XP_PER_LEVEL;
  const progressPercent = Math.round((currentLevelXp / XP_PER_LEVEL) * 100);
  return {
    level,
    currentLevelXp,
    xpForNextLevel: XP_PER_LEVEL,
    progressPercent,
  };
}

export function awardDomainXp(
  domainXp: Record<DomainId, number>,
  domains: DomainId[],
  totalReward: number
): Record<DomainId, number> {
  if (domains.length === 0 || totalReward <= 0) {
    return { ...domainXp };
  }
  const updated = { ...domainXp };
  const baseShare = Math.floor(totalReward / domains.length);
  const remainder = totalReward % domains.length;
  domains.forEach((domain, idx) => {
    updated[domain] = (updated[domain] ?? 0) + baseShare + (idx < remainder ? 1 : 0);
  });
  return updated;
}

/**
 * Updates a teacher's live Verified Mastery Rate when a student submits a randomised spot test.
 * Uses an effective sample window (capped at 45 prior samples) so a live demo submission
 * visibly moves the mastery rate in a realistic, mathematically grounded direction.
 */
export function recalculateTeacherMastery(
  currentMasteryRate: number,
  currentSamples: number,
  spotTestPercent: number
): { masteryRate: number; spotTestSamples: number; delta: number } {
  const clampedScore = Math.max(0, Math.min(100, spotTestPercent));
  const effectiveWeight = Math.min(Math.max(1, currentSamples), 24);
  const newRateRaw =
    (currentMasteryRate * effectiveWeight + clampedScore) / (effectiveWeight + 1);
  const masteryRate = Math.round(newRateRaw * 10) / 10;
  const delta = Math.round((masteryRate - currentMasteryRate) * 10) / 10;
  return {
    masteryRate,
    spotTestSamples: currentSamples + 1,
    delta,
  };
}

export function rankTeachersByDomain(
  teachers: TeacherProfile[],
  domainFilter: DomainId | 'all'
): TeacherProfile[] {
  const filtered =
    domainFilter === 'all'
      ? [...teachers]
      : teachers.filter((t) => t.domains.includes(domainFilter));

  return filtered.sort((a, b) => {
    if (b.masteryRate !== a.masteryRate) {
      return b.masteryRate - a.masteryRate;
    }
    return b.guardianHelpfulness - a.guardianHelpfulness;
  });
}

export function calculateTeacherImpactScore(teacher: TeacherProfile): number {
  const masteryComponent = teacher.masteryRate * 0.55;
  const completionComponent = teacher.completionRate * 0.2;
  const guardianComponent = (teacher.guardianHelpfulness / 5) * 100 * 0.25;
  return Math.round((masteryComponent + completionComponent + guardianComponent) * 10) / 10;
}

export function evaluateProposalConsensus(proposal: CouncilProposal): {
  totalVotes: number;
  approvalPercent: number;
  recommendedStage: CouncilProposal['stage'];
} {
  const totalVotes = proposal.approvals + proposal.revisions + proposal.oppositions;
  if (totalVotes === 0) {
    return {
      totalVotes: 0,
      approvalPercent: 0,
      recommendedStage: 'Open Deliberation',
    };
  }
  const approvalPercent = Math.round((proposal.approvals / totalVotes) * 100);
  let recommendedStage: CouncilProposal['stage'] = 'Open Deliberation';
  if (approvalPercent >= 78 && totalVotes >= 40) {
    recommendedStage = 'Adopted';
  } else if (approvalPercent >= 65 && totalVotes >= 25) {
    recommendedStage = 'Consensus Bottleneck';
  }
  return { totalVotes, approvalPercent, recommendedStage };
}

export function applyCouncilVote(
  proposal: CouncilProposal,
  nextVote: 'approve' | 'revise' | 'oppose'
): CouncilProposal {
  let { approvals, revisions, oppositions } = proposal;

  // Undo prior vote if the expert is changing their vote
  if (proposal.userVote === 'approve') approvals = Math.max(0, approvals - 1);
  if (proposal.userVote === 'revise') revisions = Math.max(0, revisions - 1);
  if (proposal.userVote === 'oppose') oppositions = Math.max(0, oppositions - 1);

  if (nextVote === 'approve') approvals += 1;
  if (nextVote === 'revise') revisions += 1;
  if (nextVote === 'oppose') oppositions += 1;

  const updated: CouncilProposal = {
    ...proposal,
    approvals,
    revisions,
    oppositions,
    userVote: nextVote,
  };
  const { recommendedStage } = evaluateProposalConsensus(updated);
  return {
    ...updated,
    stage: recommendedStage,
  };
}

export interface ModuleValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateModuleDraft(draft: NewModuleDraft): ModuleValidationResult {
  const errors: Record<string, string> = {};

  if (!draft.title.trim() || draft.title.trim().length < 5) {
    errors.title = 'Enter a clear lesson title (at least 5 characters).';
  }
  if (draft.domains.length === 0) {
    errors.domains = 'Select at least one domain so the lesson bridges real-world disciplines.';
  }
  if (!draft.utilityStatement.trim() || draft.utilityStatement.trim().length < 24) {
    errors.utilityStatement =
      'Mandatory Utility Gate: explain concretely how this helps students see, think, choose, build, or live (at least 24 characters).';
  }
  if (!draft.spotQuestionPrompt.trim() || draft.spotQuestionPrompt.trim().length < 10) {
    errors.spotQuestionPrompt =
      'Include at least one conceptual Spot-Test verification question.';
  }
  const emptyOption = draft.spotOptions.some((opt) => !opt.trim());
  if (emptyOption) {
    errors.spotOptions = 'Fill in all four Spot-Test answer choices.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterLessonsByInterests(
  lessons: LessonModule[],
  selectedInterests: InterestTagId[]
): LessonModule[] {
  if (selectedInterests.length === 0) return [];
  const chosen = new Set(selectedInterests);
  return lessons.filter((lesson) =>
    lesson.interestTags.some((tag) => chosen.has(tag))
  );
}

export function calculateQuickQuizRewards(
  correctCount: number,
  totalCount: number
): { cherries: number; gems: number; xp: number } {
  const safeCorrect = Math.max(0, Math.min(totalCount, correctCount));
  const cherries = 1 + safeCorrect; // 1 cherry just for trying, +1 per correct answer
  const gems = safeCorrect * 12 + (safeCorrect === totalCount && totalCount > 0 ? 15 : 0);
  const xp = 25 + safeCorrect * 35;
  return { cherries, gems, xp };
}

export function getWikiConnectedIds(
  lessons: LessonModule[],
  targetLessonId: string
): Set<string> {
  const connected = new Set<string>([targetLessonId]);
  const target = lessons.find((l) => l.id === targetLessonId);
  if (!target) return connected;

  target.relatedLessonIds.forEach((id) => connected.add(id));
  lessons.forEach((l) => {
    if (l.relatedLessonIds.includes(targetLessonId)) {
      connected.add(l.id);
    }
  });
  return connected;
}

export function searchInterestTags(
  allTags: import('../types').InterestTagInfo[],
  query: string,
  selectedIds: InterestTagId[]
): import('../types').InterestTagInfo[] {
  const q = query.trim().toLowerCase();
  const chosen = new Set(selectedIds);
  return allTags.filter((tag) => {
    if (chosen.has(tag.id)) return false;
    if (!q) return true;
    return (
      tag.label.toLowerCase().includes(q) ||
      tag.category.toLowerCase().includes(q) ||
      tag.tagline.toLowerCase().includes(q)
    );
  });
}

export function matchesAgeGroup(
  itemAges: import('../types').AgeGroupId[] | undefined,
  ageGroup: import('../types').GradeSelection
): boolean {
  if (ageGroup === 'all') return true;
  if (!itemAges || itemAges.length === 0) return true;
  return itemAges.includes(ageGroup);
}

export function filterLessonsForStudent(
  lessons: LessonModule[],
  selectedInterests: InterestTagId[],
  ageGroup: import('../types').GradeSelection
): LessonModule[] {
  const ageFiltered = lessons.filter((l) => matchesAgeGroup(l.ageGroups, ageGroup));
  if (selectedInterests.length === 0) return ageFiltered;
  const chosen = new Set(selectedInterests);
  return ageFiltered.filter((l) => l.interestTags.some((t) => chosen.has(t)));
}

export function getMandatoryLessons(
  lessons: LessonModule[],
  ageGroup: import('../types').GradeSelection
): LessonModule[] {
  return lessons.filter((l) => Boolean(l.isMandatory) && matchesAgeGroup(l.ageGroups, ageGroup));
}

export interface StarterRecommendation {
  kind: 'lesson' | 'game';
  id: string;
  title: string;
  subtitle: string;
  reason: string;
  durationMinutes: number;
  cherryReward: number;
  gemReward: number;
  badgeText: string;
  lesson?: LessonModule;
  game?: import('../types').MiniGameItem;
}

export function getMoodStarterRecommendations(
  lessons: LessonModule[],
  games: import('../types').MiniGameItem[],
  selectedInterests: InterestTagId[],
  ageGroup: import('../types').GradeSelection,
  mood: import('../types').LearningMoodId
): StarterRecommendation[] {
  const interestSet = new Set(selectedInterests);
  const scoreInterest = (tags: InterestTagId[]) =>
    tags.reduce((acc, t) => acc + (interestSet.has(t) ? 2 : 0), 0);

  if (mood === 'arcade-play') {
    const rankedGames = [...games]
      .filter((g) => matchesAgeGroup(g.ageGroups, ageGroup))
      .sort((a, b) => scoreInterest(b.interestTags) - scoreInterest(a.interestTags))
      .slice(0, 3);

    return rankedGames.map((g) => ({
      kind: 'game',
      id: g.id,
      title: g.title,
      subtitle: g.tagline,
      reason: `Arcade match · ${g.genre}`,
      durationMinutes: g.durationMinutes,
      cherryReward: g.cherryReward,
      gemReward: g.gemReward,
      badgeText: 'Mini-Game',
      game: g,
    }));
  }

  const rankedLessons = [...lessons]
    .filter((l) => matchesAgeGroup(l.ageGroups, ageGroup))
    .sort((a, b) => {
      const aMood = a.moods?.includes(mood) ? 3 : 0;
      const bMood = b.moods?.includes(mood) ? 3 : 0;
      const aSim =
        mood === 'hands-on-lab' && a.contentType === 'Interactive Simulation' ? 2 : 0;
      const bSim =
        mood === 'hands-on-lab' && b.contentType === 'Interactive Simulation' ? 2 : 0;
      const aQuick = mood === 'quick-spark' && a.durationMinutes <= 12 ? 2 : 0;
      const bQuick = mood === 'quick-spark' && b.durationMinutes <= 12 ? 2 : 0;
      const aScore = aMood + aSim + aQuick + scoreInterest(a.interestTags);
      const bScore = bMood + bSim + bQuick + scoreInterest(b.interestTags);
      return bScore - aScore;
    });

  const topTwoLessons: StarterRecommendation[] = rankedLessons.slice(0, 2).map((l) => ({
    kind: 'lesson',
    id: l.id,
    title: l.title,
    subtitle: l.subtitle,
    reason: l.isMandatory ? 'Mandatory Core' : l.contentType,
    durationMinutes: l.durationMinutes,
    cherryReward: l.cherryReward,
    gemReward: l.gemReward,
    badgeText: l.isMandatory ? 'Required' : l.contentType,
    lesson: l,
  }));

  const topGame = [...games]
    .filter((g) => matchesAgeGroup(g.ageGroups, ageGroup))
    .sort((a, b) => {
      const aMood = a.moods.includes(mood) ? 3 : 0;
      const bMood = b.moods.includes(mood) ? 3 : 0;
      return bMood + scoreInterest(b.interestTags) - (aMood + scoreInterest(a.interestTags));
    })[0];

  if (topGame) {
    topTwoLessons.push({
      kind: 'game',
      id: topGame.id,
      title: topGame.title,
      subtitle: topGame.tagline,
      reason: `Playable pick · ${topGame.genre}`,
      durationMinutes: topGame.durationMinutes,
      cherryReward: topGame.cherryReward,
      gemReward: topGame.gemReward,
      badgeText: 'Mini-Game',
      game: topGame,
    });
  }

  return topTwoLessons;
}


