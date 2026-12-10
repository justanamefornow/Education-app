import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyCouncilVote,
  awardDomainXp,
  calculateQuickQuizRewards,
  calculateTeacherImpactScore,
  evaluateProposalConsensus,
  filterLessonsByInterests,
  filterLessonsForStudent,
  getLevelInfo,
  getMandatoryLessons,
  getMoodStarterRecommendations,
  getTotalXp,
  getWikiConnectedIds,
  rankTeachersByDomain,
  recalculateTeacherMastery,
  searchInterestTags,
  validateModuleDraft,
} from './progression';
import { ALL_INTEREST_TAGS, ARCADE_MINI_GAMES, EXTRA_LESSONS } from '../data/catalogExtensions';
import type { CouncilProposal, LessonModule, NewModuleDraft, TeacherProfile } from '../types';

test('level and XP progression calculates level boundaries accurately', () => {
  const xp = {
    systems: 320,
    physics: 280,
    economics: 200,
    philosophy: 150,
    arts: 100,
  };
  assert.equal(getTotalXp(xp), 1050);
  const info = getLevelInfo(1050);
  assert.equal(info.level, 3);
  assert.equal(info.currentLevelXp, 50);
  assert.equal(info.progressPercent, 10);
});

test('awardDomainXp distributes rewards across multiple linked domains', () => {
  const initial = {
    systems: 100,
    physics: 100,
    economics: 100,
    philosophy: 100,
    arts: 100,
  };
  const updated = awardDomainXp(initial, ['systems', 'physics', 'economics'], 100);
  assert.equal(updated.systems, 134);
  assert.equal(updated.physics, 133);
  assert.equal(updated.economics, 133);
  assert.equal(updated.philosophy, 100);
});

test('recalculateTeacherMastery updates teacher rating upward on 100% spot test and downward on 33%', () => {
  const highResult = recalculateTeacherMastery(90.0, 200, 100);
  assert.equal(highResult.spotTestSamples, 201);
  assert.ok(highResult.masteryRate > 90.0);
  assert.ok(highResult.delta > 0);

  const lowResult = recalculateTeacherMastery(90.0, 200, 33.3);
  assert.ok(lowResult.masteryRate < 90.0);
  assert.ok(lowResult.delta < 0);
});

test('rankTeachersByDomain filters by domain and sorts by verified mastery rate', () => {
  const sampleTeachers: TeacherProfile[] = [
    {
      id: 't1',
      name: 'Teacher A',
      credentials: 'MSc',
      city: 'Cape Town',
      style: 'Visual',
      primaryDomain: 'physics',
      domains: ['physics', 'systems'],
      masteryRate: 88.5,
      spotTestSamples: 100,
      studentViews: 12000,
      completionRate: 84,
      guardianHelpfulness: 4.8,
      guardianSessions: 40,
      avatarInitials: 'TA',
      accentTone: 'cyan',
      bio: 'Bio',
    },
    {
      id: 't2',
      name: 'Teacher B',
      credentials: 'PhD',
      city: 'Singapore',
      style: 'Hands-on',
      primaryDomain: 'physics',
      domains: ['physics'],
      masteryRate: 94.2,
      spotTestSamples: 140,
      studentViews: 9000,
      completionRate: 91,
      guardianHelpfulness: 4.9,
      guardianSessions: 55,
      avatarInitials: 'TB',
      accentTone: 'emerald',
      bio: 'Bio',
    },
  ];

  const ranked = rankTeachersByDomain(sampleTeachers, 'physics');
  assert.equal(ranked[0].id, 't2');
  assert.equal(rankTeachersByDomain(sampleTeachers, 'systems').length, 1);
  assert.ok(calculateTeacherImpactScore(sampleTeachers[1]) > calculateTeacherImpactScore(sampleTeachers[0]));
});

test('applyCouncilVote updates tallies, supports switching votes, and advances consensus stage', () => {
  const proposal: CouncilProposal = {
    id: 'p1',
    title: 'Systems Ecology Lab',
    authorName: 'Dr. Vance',
    authorCredential: 'PhD Chemistry',
    domains: ['systems'],
    missionIds: ['urban-pollution'],
    stage: 'Open Deliberation',
    summary: 'Summary',
    utilityJustification: 'Helps students model pollution directly.',
    approvals: 31,
    revisions: 6,
    oppositions: 3,
    arguments: [],
  };

  const votedApprove = applyCouncilVote(proposal, 'approve');
  assert.equal(votedApprove.approvals, 32);
  assert.equal(votedApprove.userVote, 'approve');
  assert.equal(evaluateProposalConsensus(votedApprove).recommendedStage, 'Adopted');

  const switchedOppose = applyCouncilVote(votedApprove, 'oppose');
  assert.equal(switchedOppose.approvals, 31);
  assert.equal(switchedOppose.oppositions, 4);
  assert.equal(switchedOppose.userVote, 'oppose');
});

test('validateModuleDraft enforces mandatory Real-World Utility Gate', () => {
  const invalidDraft: NewModuleDraft = {
    title: 'River Chemistry',
    subtitle: 'Sub',
    contentType: 'Video Lesson',
    missionId: 'urban-pollution',
    domains: ['systems'],
    durationMinutes: 12,
    utilityStatement: 'Too short',
    simulationKind: 'pollution',
    spotQuestionPrompt: 'What happens when dissolved oxygen drops?',
    spotOptions: ['A', 'B', 'C', 'D'],
    spotCorrectIndex: 0,
    spotExplanation: 'Explanation',
  };

  const invalidRes = validateModuleDraft(invalidDraft);
  assert.equal(invalidRes.valid, false);
  assert.ok(invalidRes.errors.utilityStatement);

  const validRes = validateModuleDraft({
    ...invalidDraft,
    utilityStatement:
      'Equips students to test local waterways and interpret environmental impact reports before voting on zoning policy.',
  });
  assert.equal(validRes.valid, true);
});

test('filterLessonsByInterests only returns lessons matching chosen interest tags', () => {
  const stubs = [
    { id: 'a', interestTags: ['space-mars'], relatedLessonIds: ['b'] },
    { id: 'b', interestTags: ['clean-planet'], relatedLessonIds: [] },
    { id: 'c', interestTags: ['money-fairness'], relatedLessonIds: [] },
  ] as unknown as LessonModule[];

  assert.equal(filterLessonsByInterests(stubs, []).length, 0);
  assert.deepEqual(
    filterLessonsByInterests(stubs, ['space-mars']).map((l) => l.id),
    ['a']
  );
  assert.deepEqual(
    filterLessonsByInterests(stubs, ['space-mars', 'clean-planet']).map((l) => l.id),
    ['a', 'b']
  );

  const neighbors = getWikiConnectedIds(stubs, 'b');
  assert.equal(neighbors.has('a'), true);
  assert.equal(neighbors.has('b'), true);
  assert.equal(neighbors.has('c'), false);
});

test('calculateQuickQuizRewards scales cherries and gems with perfect-score bonus', () => {
  const zero = calculateQuickQuizRewards(0, 3);
  assert.equal(zero.cherries, 1);
  assert.equal(zero.gems, 0);

  const perfect = calculateQuickQuizRewards(3, 3);
  assert.equal(perfect.cherries, 4);
  assert.equal(perfect.gems, 51);
});

test('searchInterestTags filters by query and excludes already-selected pebbles', () => {
  const matches = searchInterestTags(ALL_INTEREST_TAGS, 'music', []);
  assert.equal(matches.length, 1);
  assert.equal(matches[0].id, 'music-sound');

  const excluded = searchInterestTags(ALL_INTEREST_TAGS, 'music', ['music-sound']);
  assert.equal(excluded.length, 0);
});

test('getMandatoryLessons and filterLessonsForStudent adapt cleanly by age group and pebbles', () => {
  const youngMandatory = getMandatoryLessons(EXTRA_LESSONS, 'ages-5-7');
  const teenMandatory = getMandatoryLessons(EXTRA_LESSONS, 'ages-14-16');
  assert.ok(youngMandatory.length >= 3);
  assert.ok(teenMandatory.length >= youngMandatory.length);

  const aiMatches = filterLessonsForStudent(EXTRA_LESSONS, ['coding-ai'], 'ages-11-13');
  assert.ok(aiMatches.some((l) => l.id === 'les-coding-ai'));
});

test('getMoodStarterRecommendations returns arcade games for arcade-play mood and mixed picks otherwise', () => {
  const arcadePicks = getMoodStarterRecommendations(
    EXTRA_LESSONS,
    ARCADE_MINI_GAMES,
    ['space-mars', 'coding-ai'],
    'ages-11-13',
    'arcade-play'
  );
  assert.equal(arcadePicks.length, 3);
  assert.ok(arcadePicks.every((p) => p.kind === 'game'));

  const labPicks = getMoodStarterRecommendations(
    EXTRA_LESSONS,
    ARCADE_MINI_GAMES,
    ['clean-planet'],
    'ages-11-13',
    'hands-on-lab'
  );
  assert.equal(labPicks.length, 3);
  assert.equal(labPicks.filter((p) => p.kind === 'lesson').length, 2);
  assert.equal(labPicks.filter((p) => p.kind === 'game').length, 1);
});


