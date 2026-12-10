import test from 'node:test';
import assert from 'node:assert/strict';
import { EXTRA_LESSONS } from '../data/catalogExtensions';
import {
  KNOWLEDGE_PILLARS,
  PILLAR_EXPANSION_LESSONS,
  UNIVERSITY_PROGRAMS,
} from '../data/knowledgeTaxonomy';
import { INITIAL_LESSONS } from '../data/seedData';
import {
  computeProgramProgress,
  computeRabbitHoleRecommendations,
  detectNewlyUnlockedExhibits,
  enrichLessonWithTaxonomy,
  evaluateExhibitUnlock,
  getDependencyChain,
} from './knowledgeEngine';

const ALL_ENRICHED = [
  ...INITIAL_LESSONS,
  ...EXTRA_LESSONS,
  ...PILLAR_EXPANSION_LESSONS,
].map(enrichLessonWithTaxonomy);

test('all 8 overarching Knowledge Pillars are populated with enriched lessons', () => {
  assert.equal(KNOWLEDGE_PILLARS.length, 8);
  for (const pillar of KNOWLEDGE_PILLARS) {
    const count = ALL_ENRICHED.filter((l) => l.pillarId === pillar.id).length;
    assert.ok(count >= 1, `Expected at least 1 module in pillar ${pillar.name}`);
  }
});

test('getDependencyChain resolves multi-hop topological upstream prerequisites and downstream unlocks', () => {
  // les-ambient-cities -> les-urban-heat -> les-urban-river -> les-mandatory-systems
  const chain = getDependencyChain(ALL_ENRICHED, 'les-ambient-cities', ['les-mandatory-systems']);
  assert.deepEqual(
    chain.directPrerequisites.map((l) => l.id),
    ['les-urban-heat']
  );
  const upstreamIds = chain.upstreamChain.map((l) => l.id);
  assert.ok(upstreamIds.includes('les-mandatory-systems'));
  assert.ok(upstreamIds.includes('les-urban-river'));
  assert.ok(upstreamIds.includes('les-urban-heat'));
  assert.ok(
    upstreamIds.indexOf('les-mandatory-systems') < upstreamIds.indexOf('les-urban-river'),
    'Foundational root should precede dependent intermediate course'
  );
  assert.equal(chain.isReady, false);

  const readyChain = getDependencyChain(ALL_ENRICHED, 'les-ambient-cities', ['les-urban-heat']);
  assert.equal(readyChain.isReady, true);

  const rootChain = getDependencyChain(ALL_ENRICHED, 'les-mandatory-systems', []);
  assert.equal(rootChain.isReady, true);
  assert.ok(rootChain.unlocks.some((l) => l.id === 'les-urban-river'));
});

test('computeRabbitHoleRecommendations prioritizes direct unlocks, deduplicates trail, and includes cross-pillar bridge', () => {
  const recs = computeRabbitHoleRecommendations(
    ALL_ENRICHED,
    'les-mandatory-systems',
    ['les-mandatory-systems'],
    ['clean-planet', 'space-mars'],
    6
  );

  assert.equal(recs.length, 6);
  assert.ok(!recs.some((r) => r.lesson.id === 'les-mandatory-systems'));
  assert.equal(recs[0].relationKind, 'unlocks-next');

  // Verify trail deduplication pushes already-visited topics down
  const firstPickId = recs[0].lesson.id;
  const nextRecs = computeRabbitHoleRecommendations(
    ALL_ENRICHED,
    'les-mandatory-systems',
    ['les-mandatory-systems', firstPickId],
    ['clean-planet', 'space-mars'],
    6
  );
  assert.notEqual(nextRecs[0].lesson.id, firstPickId);

  // Verify cross-pillar curiosity leap exists
  const currentPillar = ALL_ENRICHED.find((l) => l.id === 'les-mandatory-systems')?.pillarId;
  assert.ok(
    recs.some((r) => r.lesson.pillarId && r.lesson.pillarId !== currentPillar),
    'Expected at least one cross-pillar curiosity bridge'
  );
});

test('computeProgramProgress calculates university credit completion accurately', () => {
  const bsc = UNIVERSITY_PROGRAMS[0];
  const progress = computeProgramProgress(bsc, ALL_ENRICHED, [
    'les-mandatory-systems',
    'les-urban-river',
  ]);
  assert.equal(progress.completedCourses, 2);
  assert.equal(progress.totalCourses, bsc.courseIds.length);
  assert.equal(progress.earnedCredits, 7); // 3 + 4 credits
  assert.ok(progress.percent > 0 && progress.percent < 100);
});

test('evaluateExhibitUnlock gates flagship exhibits until prerequisite & XP met, and detectNewlyUnlockedExhibits fires on completion', () => {
  const mars = ALL_ENRICHED.find((l) => l.id === 'les-mars-edl')!;
  const river = ALL_ENRICHED.find((l) => l.id === 'les-urban-river')!;

  // Foundational / completed exhibit is unlocked
  assert.equal(
    evaluateExhibitUnlock(river, ALL_ENRICHED, ['les-urban-river'], 2290).unlocked,
    true
  );

  // Flagship Mars EDL starts locked at 2,290 XP without les-mandatory-systems
  const locked = evaluateExhibitUnlock(mars, ALL_ENRICHED, ['les-urban-river', 'les-voting-paradox'], 2290);
  assert.equal(locked.unlocked, false);
  assert.equal(locked.isGated, true);
  assert.deepEqual(locked.missingPrereqIds, ['les-mandatory-systems']);
  assert.equal(locked.xpRemaining, 110);

  // Completing les-mandatory-systems and reaching 2,450 XP unlocks Mars EDL live
  const newlyUnlocked = detectNewlyUnlockedExhibits(
    ALL_ENRICHED,
    ['les-urban-river', 'les-voting-paradox'],
    2290,
    ['les-urban-river', 'les-voting-paradox', 'les-mandatory-systems'],
    2450
  );
  assert.ok(newlyUnlocked.some((l) => l.id === 'les-mars-edl'));
});

