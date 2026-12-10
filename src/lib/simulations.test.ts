import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluatePollutionSystem,
  simulateMarsTrajectory,
  simulatePublicBudget,
} from './simulations';

test('pollution model improves air and river health when clean policies increase', () => {
  const baseline = evaluatePollutionSystem({
    scrubbers: 10,
    carbonPrice: 10,
    transitSubsidy: 10,
    wetlandRestoration: 10,
  });
  const balanced = evaluatePollutionSystem({
    scrubbers: 85,
    carbonPrice: 95,
    transitSubsidy: 80,
    wetlandRestoration: 85,
  });

  assert.equal(baseline.missionAchieved, false);
  assert.ok(balanced.aqi < baseline.aqi);
  assert.ok(balanced.riverOxygen > baseline.riverOxygen);
  assert.equal(balanced.missionAchieved, true);
  assert.equal(balanced.statusLabel, 'Nominal');
});

test('mars trajectory distinguishes atmosphere skip, heat breach, and safe landing', () => {
  const skip = simulateMarsTrajectory({
    entryAngleDeg: 8.5,
    retroThrustPercent: 75,
    chuteAltitudeKm: 11,
    shieldMassKg: 420,
  });
  assert.equal(skip.outcome, 'Atmosphere Skip');

  const breach = simulateMarsTrajectory({
    entryAngleDeg: 21,
    retroThrustPercent: 70,
    chuteAltitudeKm: 10,
    shieldMassKg: 210,
  });
  assert.equal(breach.outcome, 'Heat Shield Breach');

  const safe = simulateMarsTrajectory({
    entryAngleDeg: 13.5,
    retroThrustPercent: 88,
    chuteAltitudeKm: 12,
    shieldMassKg: 460,
  });
  assert.equal(safe.outcome, 'Safe Landing');
  assert.ok(safe.touchdownVelocityMs <= 18);
});

test('public budget model demonstrates long-run human capital compounding', () => {
  const underinvested = simulatePublicBudget({
    childrenShare: 6,
    preventiveHealth: 12,
    transitHousing: 8,
    progressivity: 35,
  });
  const invested = simulatePublicBudget({
    childrenShare: 22,
    preventiveHealth: 22,
    transitHousing: 18,
    progressivity: 75,
  });

  assert.equal(underinvested.equilibriumReached, false);
  assert.ok(invested.finalMobility > underinvested.finalMobility);
  assert.ok(invested.costSavingsPercent > underinvested.costSavingsPercent);
  assert.equal(invested.equilibriumReached, true);
});
