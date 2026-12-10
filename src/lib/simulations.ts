export interface PollutionParams {
  scrubbers: number; // 0 - 100%
  carbonPrice: number; // 0 - 150 $/ton
  transitSubsidy: number; // 0 - 100%
  wetlandRestoration: number; // 0 - 100%
}

export interface PollutionMetrics {
  aqi: number; // 10 (pristine) - 180 (hazardous)
  riverOxygen: number; // 2.0 - 10.0 mg/L
  economicVitality: number; // 45 - 105%
  citizenHealth: number; // 30 - 100%
  missionAchieved: boolean;
  statusLabel: 'Nominal' | 'Improving' | 'Elevated Risk';
}

export function evaluatePollutionSystem(params: PollutionParams): PollutionMetrics {
  const { scrubbers, carbonPrice, transitSubsidy, wetlandRestoration } = params;

  // Emissions reduction driven by scrubbers, carbon price incentive, and public transit shift
  const airReduction =
    scrubbers * 0.62 +
    (carbonPrice / 150) * 44 +
    transitSubsidy * 0.34 +
    wetlandRestoration * 0.12;
  const aqi = Math.round(Math.max(12, Math.min(180, 148 - airReduction)));

  // River dissolved oxygen improves strongly with wetland bio-filtration & industrial scrubber runoff capture
  const oxygenGain =
    wetlandRestoration * 0.036 + scrubbers * 0.018 + (carbonPrice / 150) * 0.9;
  const riverOxygen = Math.round(Math.max(2.2, Math.min(9.8, 3.6 + oxygenGain)) * 10) / 10;

  // Economic vitality reflects compliance cost offset by green transit multiplier and lower healthcare drag
  const complianceDrag = (carbonPrice / 150) * 14 + scrubbers * 0.09;
  const greenDividend =
    transitSubsidy * 0.14 +
    wetlandRestoration * 0.06 +
    Math.max(0, 80 - aqi) * 0.16;
  const economicVitality = Math.round(
    Math.max(52, Math.min(104, 86 - complianceDrag + greenDividend))
  );

  // Citizen health tracks clean air and healthy water
  const healthRaw = 100 - (aqi - 12) * 0.42 + (riverOxygen - 5.5) * 4.2;
  const citizenHealth = Math.round(Math.max(32, Math.min(99, healthRaw)));

  const missionAchieved =
    aqi <= 35 && riverOxygen >= 7.5 && economicVitality >= 80;

  let statusLabel: PollutionMetrics['statusLabel'] = 'Elevated Risk';
  if (missionAchieved) {
    statusLabel = 'Nominal';
  } else if (aqi <= 60 && riverOxygen >= 6.2) {
    statusLabel = 'Improving';
  }

  return {
    aqi,
    riverOxygen,
    economicVitality,
    citizenHealth,
    missionAchieved,
    statusLabel,
  };
}

export interface MarsEntryParams {
  entryAngleDeg: number; // 8 - 22 degrees (sweet spot ~12 - 15)
  retroThrustPercent: number; // 20 - 100%
  chuteAltitudeKm: number; // 4 - 16 km (sweet spot ~9 - 13)
  shieldMassKg: number; // 200 - 600 kg
}

export interface MarsTrajectoryPoint {
  timeSec: number;
  altitudeKm: number;
  velocityMs: number;
  heatC: number;
}

export interface MarsSimulationResult {
  points: MarsTrajectoryPoint[];
  touchdownVelocityMs: number;
  peakHeatC: number;
  peakGForce: number;
  fuelRemainingPercent: number;
  outcome: 'Safe Landing' | 'Heat Shield Breach' | 'Hard Impact' | 'Atmosphere Skip';
  guidanceNote: string;
}

export function simulateMarsTrajectory(params: MarsEntryParams): MarsSimulationResult {
  const { entryAngleDeg, retroThrustPercent, chuteAltitudeKm, shieldMassKg } = params;

  const points: MarsTrajectoryPoint[] = [];
  let altitudeKm = 125;
  let velocityMs = 5400; // Initial Martian atmospheric interface velocity
  let peakHeatC = 220;
  let peakGForce = 1.2;

  const angleRad = (entryAngleDeg * Math.PI) / 180;
  const sinAngle = Math.sin(angleRad);
  const dt = 2; // 2-second steps

  // Too shallow skips back into space
  if (entryAngleDeg < 9.5) {
    for (let step = 0; step <= 20; step++) {
      const t = step * 8;
      const dip = 125 - Math.sin((step / 20) * Math.PI) * 32;
      points.push({
        timeSec: t,
        altitudeKm: Math.round(dip * 10) / 10,
        velocityMs: Math.round(5400 - step * 35),
        heatC: Math.round(350 + Math.sin((step / 20) * Math.PI) * 620),
      });
    }
    return {
      points,
      touchdownVelocityMs: 4700,
      peakHeatC: 970,
      peakGForce: 1.8,
      fuelRemainingPercent: 100,
      outcome: 'Atmosphere Skip',
      guidanceNote:
        'Entry angle below 9.5° lacks enough atmospheric drag—the aeroshell bounces back into orbit. Steepen entry toward 12°–15°.',
    };
  }

  let fuelRemaining = 100;
  for (let step = 0; step <= 95 && altitudeKm > 0; step++) {
    const t = step * dt;
    // Exponential thin Martian atmosphere density profile
    const density = Math.exp(-altitudeKm / 11.1);
    const chuteActive = altitudeKm <= chuteAltitudeKm && altitudeKm > 1.8;
    const retroActive = altitudeKm <= 2.4 && fuelRemaining > 0;

    // Aerodynamic drag deceleration
    const dragFactor = chuteActive ? 1.85 : 0.42;
    const massFactor = 1100 / (900 + shieldMassKg);
    const aeroDecel = density * velocityMs * velocityMs * 0.00018 * dragFactor * massFactor;

    // Retro-thruster braking near surface
    let retroDecel = 0;
    if (retroActive) {
      retroDecel = (retroThrustPercent / 100) * 58;
      fuelRemaining = Math.max(0, fuelRemaining - (retroThrustPercent / 100) * 7.5);
    }

    const marsGravity = 3.72;
    const netDecel = Math.max(0, aeroDecel + retroDecel - marsGravity * sinAngle);
    const gForce = netDecel / 9.81;
    if (gForce > peakGForce) peakGForce = gForce;

    // Thermal load rises sharply with velocity^2 and steep entry angle, buffered by shield mass
    const heatFlux =
      (density * Math.pow(velocityMs, 2.02) * (0.45 + Math.pow(sinAngle, 1.35) * 4.8)) /
      (780 + shieldMassKg * 2.2);
    const heatC = Math.min(2800, 120 + heatFlux);
    if (heatC > peakHeatC) peakHeatC = heatC;

    points.push({
      timeSec: t,
      altitudeKm: Math.round(Math.max(0, altitudeKm) * 10) / 10,
      velocityMs: Math.round(Math.max(0, velocityMs)),
      heatC: Math.round(heatC),
    });

    velocityMs = Math.max(1.5, velocityMs - netDecel * dt);
    const verticalSpeedKmS = (velocityMs * sinAngle) / 1000;
    altitudeKm = Math.max(0, altitudeKm - Math.max(0.18, verticalSpeedKmS) * dt);
  }

  // Final touchdown point
  points.push({
    timeSec: points.length * dt,
    altitudeKm: 0,
    velocityMs: Math.round(velocityMs * 10) / 10,
    heatC: 110,
  });

  const shieldLimitC = 1480 + (shieldMassKg - 200) * 1.35;
  const touchdownVelocityMs = Math.round(velocityMs * 10) / 10;
  const roundedHeat = Math.round(peakHeatC);
  const roundedG = Math.round(peakGForce * 10) / 10;
  const roundedFuel = Math.round(fuelRemaining);

  if (roundedHeat > shieldLimitC) {
    return {
      points,
      touchdownVelocityMs,
      peakHeatC: roundedHeat,
      peakGForce: roundedG,
      fuelRemainingPercent: roundedFuel,
      outcome: 'Heat Shield Breach',
      guidanceNote: `Peak temperature (${roundedHeat}°C) exceeded your thermal shield rating (${Math.round(
        shieldLimitC
      )}°C). Lower entry angle or increase heat shield mass.`,
    };
  }

  if (touchdownVelocityMs > 18) {
    return {
      points,
      touchdownVelocityMs,
      peakHeatC: roundedHeat,
      peakGForce: roundedG,
      fuelRemainingPercent: roundedFuel,
      outcome: 'Hard Impact',
      guidanceNote: `Touchdown speed was ${touchdownVelocityMs} m/s (safe limit ≤ 18 m/s). Deploy the parachute earlier (10–14 km) or increase retro-thruster burn.`,
    };
  }

  return {
    points,
    touchdownVelocityMs,
    peakHeatC: roundedHeat,
    peakGForce: roundedG,
    fuelRemainingPercent: roundedFuel,
    outcome: 'Safe Landing',
    guidanceNote: `Nominal touchdown in Jezero Crater at ${touchdownVelocityMs} m/s with ${roundedFuel}% fuel reserve and peak heating safely within thermal margins.`,
  };
}

export interface BudgetParams {
  childrenShare: number; // 4 - 28% of public budget
  preventiveHealth: number; // 10 - 30%
  transitHousing: number; // 6 - 24%
  progressivity: number; // 0 - 100 policy fairness index
}

export interface BudgetYearPoint {
  year: number;
  mobilityIndex: number;
  preventableCostIndex: number;
  civicTrust: number;
}

export interface BudgetSimulationResult {
  series: BudgetYearPoint[];
  finalMobility: number;
  costSavingsPercent: number;
  civicTrust: number;
  equilibriumReached: boolean;
}

export function simulatePublicBudget(params: BudgetParams): BudgetSimulationResult {
  const { childrenShare, preventiveHealth, transitHousing, progressivity } = params;
  const series: BudgetYearPoint[] = [];

  for (let i = 0; i <= 10; i++) {
    const year = 2026 + i * 2;
    const t = i / 10; // 0 to 1 over 20 years

    // Compounding human-capital return from early childhood & Science Centre investment
    const childBoost = (childrenShare - 8) * 1.85 * Math.pow(t, 1.15);
    const transitBoost = (transitHousing - 10) * 0.75 * t;
    const equityBoost = (progressivity - 45) * 0.22 * t;

    const mobilityIndex = Math.round(
      Math.max(30, Math.min(98, 52 + childBoost + transitBoost + equityBoost))
    );

    // Better educated & healthier population lowers long-term emergency healthcare & welfare costs
    const preventionDrop =
      (childrenShare - 8) * 1.15 * Math.pow(t, 1.2) +
      (preventiveHealth - 15) * 0.9 * t;
    const preventableCostIndex = Math.round(
      Math.max(34, Math.min(118, 100 - preventionDrop))
    );

    const civicTrust = Math.round(
      Math.max(28, Math.min(96, 48 + childBoost * 0.72 + equityBoost * 0.95 + transitBoost * 0.45))
    );

    series.push({
      year,
      mobilityIndex,
      preventableCostIndex,
      civicTrust,
    });
  }

  const last = series[series.length - 1];
  const costSavingsPercent = Math.round(100 - last.preventableCostIndex);
  const equilibriumReached =
    last.mobilityIndex >= 78 && costSavingsPercent >= 18 && last.civicTrust >= 72;

  return {
    series,
    finalMobility: last.mobilityIndex,
    costSavingsPercent,
    civicTrust: last.civicTrust,
    equilibriumReached,
  };
}
