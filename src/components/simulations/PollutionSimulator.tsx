import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw, AlertTriangle } from 'lucide-react';
import { evaluatePollutionSystem, type PollutionParams } from '../../lib/simulations';

interface PollutionSimulatorProps {
  onMissionSolved?: () => void;
}

const DEFAULT_PARAMS: PollutionParams = {
  scrubbers: 30,
  carbonPrice: 25,
  transitSubsidy: 25,
  wetlandRestoration: 20,
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  kind: 'smoke' | 'clean' | 'water';
  size: number;
}

export function PollutionSimulator({ onMissionSolved }: PollutionSimulatorProps) {
  const [params, setParams] = useState<PollutionParams>(DEFAULT_PARAMS);
  const [isPlaying, setIsPlaying] = useState(true);
  const [solvedNotified, setSolvedNotified] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const metricsRef = useRef(evaluatePollutionSystem(DEFAULT_PARAMS));
  const paramsRef = useRef(params);
  const isPlayingRef = useRef(isPlaying);

  const metrics = useMemo(() => evaluatePollutionSystem(params), [params]);

  useEffect(() => {
    metricsRef.current = metrics;
    paramsRef.current = params;
  }, [metrics, params]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    if (metrics.missionAchieved && !solvedNotified) {
      setSolvedNotified(true);
      onMissionSolved?.();
    }
  }, [metrics.missionAchieved, solvedNotified, onMissionSolved]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 640;
    const height = 340;

    // Seed particles in ref-local closure (no React setState at 60Hz)
    const particles: Particle[] = [];
    for (let i = 0; i < 42; i++) {
      particles.push({
        x: Math.random() * width,
        y: 35 + Math.random() * 140,
        vx: 0.4 + Math.random() * 0.8,
        vy: -0.25 - Math.random() * 0.35,
        kind: i % 3 === 0 ? 'clean' : 'smoke',
        size: 3 + Math.random() * 4,
      });
    }
    for (let i = 0; i < 34; i++) {
      particles.push({
        x: Math.random() * width,
        y: 238 + Math.random() * 76,
        vx: 0.7 + Math.random() * 0.9,
        vy: 0,
        kind: 'water',
        size: 2.5 + Math.random() * 2.5,
      });
    }

    let animId = 0;
    let tick = 0;

    const renderFrame = () => {
      const m = metricsRef.current;
      const p = paramsRef.current;
      if (isPlayingRef.current) {
        tick += 1;
      }

      // Sky gradient shifts smoothly with AQI
      const pollutionRatio = Math.min(1, Math.max(0, (m.aqi - 15) / 140));
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 225);
      skyGrad.addColorStop(
        0,
        pollutionRatio > 0.5 ? '#1B1921' : '#081A28'
      );
      skyGrad.addColorStop(
        1,
        pollutionRatio > 0.5 ? '#352624' : '#0E2D3D'
      );
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, 225);

      // Subtle coordinate grid
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = 80; gx < width; gx += 80) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, 225);
        ctx.stroke();
      }

      // Industrial stacks & city buildings
      const buildings = [
        { x: 42, y: 120, w: 36, h: 105 },
        { x: 86, y: 92, w: 42, h: 133 },
        { x: 138, y: 132, w: 34, h: 93 },
        { x: 256, y: 112, w: 44, h: 113 },
        { x: 310, y: 84, w: 50, h: 141 },
        { x: 372, y: 126, w: 36, h: 99 },
      ];
      buildings.forEach((b) => {
        ctx.fillStyle = '#132238';
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
        ctx.strokeRect(b.x, b.y, b.w, b.h);
      });

      // Scrubber rings over chimneys (visual confirmation of scrubber % slider)
      const scrubberOpacity = 0.2 + (p.scrubbers / 100) * 0.8;
      ctx.strokeStyle = `rgba(34, 211, 238, ${scrubberOpacity})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(107, 88, 10 + (p.scrubbers / 100) * 6, 0, Math.PI * 2);
      ctx.stroke();

      // Electric transit line along bridge (brightens with transitSubsidy)
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(0, 214, width, 12);
      const trainX = ((tick * (1.2 + p.transitSubsidy * 0.02)) % (width + 120)) - 120;
      ctx.fillStyle = p.transitSubsidy >= 50 ? '#22D3EE' : '#64748B';
      ctx.fillRect(trainX, 212, 76, 8);

      // River watershed bed
      const riverGrad = ctx.createLinearGradient(0, 226, 0, height);
      if (m.riverOxygen >= 7.5) {
        riverGrad.addColorStop(0, '#0B3B49');
        riverGrad.addColorStop(1, '#072230');
      } else if (m.riverOxygen >= 5.5) {
        riverGrad.addColorStop(0, '#16353B');
        riverGrad.addColorStop(1, '#0D2026');
      } else {
        riverGrad.addColorStop(0, '#2B2B20');
        riverGrad.addColorStop(1, '#1A1C16');
      }
      ctx.fillStyle = riverGrad;
      ctx.fillRect(0, 226, width, height - 226);

      // Restored wetland reeds along right riverbanks (scales visibly with wetlandRestoration)
      const reedClusters = Math.round((p.wetlandRestoration / 100) * 14);
      for (let r = 0; r < reedClusters; r++) {
        const rx = 430 + r * 14;
        const sway = Math.sin(tick * 0.04 + r) * 3;
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(rx, 246);
        ctx.quadraticCurveTo(rx + sway, 224, rx + sway * 1.4, 202 - (r % 3) * 6);
        ctx.stroke();
      }

      // Update & draw air/water particles
      particles.forEach((pt, idx) => {
        if (isPlayingRef.current) {
          pt.x += pt.vx;
          pt.y += pt.vy;
        }
        if (pt.kind === 'water') {
          if (pt.x > width + 10) pt.x = -10;
          const waveY = pt.y + Math.sin(tick * 0.05 + idx) * 2.2;
          ctx.fillStyle =
            m.riverOxygen >= 7.5
              ? 'rgba(56, 189, 248, 0.72)'
              : 'rgba(148, 163, 184, 0.4)';
          ctx.beginPath();
          ctx.arc(pt.x, waveY, pt.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          if (pt.x > width + 20 || pt.y < -20) {
            pt.x = 95 + (idx % 5) * 58;
            pt.y = 110 + (idx % 4) * 18;
          }
          // Show fewer smoky particles as AQI improves
          if (pt.kind === 'smoke') {
            const visibleThreshold = Math.max(0.12, pollutionRatio);
            if ((idx % 10) / 10 <= visibleThreshold) {
              ctx.fillStyle = `rgba(245, 158, 11, ${0.18 + pollutionRatio * 0.42})`;
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, pt.size + pollutionRatio * 4, 0, Math.PI * 2);
              ctx.fill();
            }
          } else {
            ctx.fillStyle = 'rgba(16, 185, 129, 0.45)';
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.size * 0.85, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // Stage annotations
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#94A3B8';
      ctx.fillText('ATMOSPHERIC PLUME & SCRUBBER ZONE', 18, 22);
      ctx.fillText('RIVER DISSOLVED O₂ & WETLAND BIO-FILTER', 18, 246);

      animId = requestAnimationFrame(renderFrame);
    };

    animId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(animId);
  }, []);

  const updateParam = (key: keyof PollutionParams, value: number) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#0D1526] border border-slate-800 rounded-2xl p-5"
      data-testid="pollution-simulator"
    >
      {/* Left Interactive Stage (7 cols) */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-100">
              Urban Watershed &amp; Air Balance Lab
            </h3>
            <p className="text-xs text-slate-400">
              Mission Target: AQI &le; 35 · River O₂ &ge; 7.5 mg/L · Economic Vitality &ge; 80%
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Pause' : 'Resume'}
            </button>
            <button
              type="button"
              onClick={() => {
                setParams(DEFAULT_PARAMS);
                setSolvedNotified(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/70 hover:bg-slate-700 text-xs font-medium text-slate-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-[#07101C]">
          <canvas
            ref={canvasRef}
            width={640}
            height={340}
            className="w-full h-auto block"
          />
        </div>

        {/* Live Telemetry Readout Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-[#111C31] border border-slate-800/80 p-3">
            <div className="text-xs text-slate-400">Air Quality (AQI)</div>
            <div
              className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                metrics.aqi <= 35
                  ? 'text-emerald-400'
                  : metrics.aqi <= 65
                  ? 'text-amber-300'
                  : 'text-rose-400'
              }`}
              data-testid="sim-aqi-value"
            >
              {metrics.aqi}
            </div>
            <div className="text-[11px] text-slate-400">
              {metrics.aqi <= 35 ? 'Clean Target Met' : 'Target ≤ 35'}
            </div>
          </div>

          <div className="rounded-xl bg-[#111C31] border border-slate-800/80 p-3">
            <div className="text-xs text-slate-400">River O₂</div>
            <div
              className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                metrics.riverOxygen >= 7.5 ? 'text-cyan-300' : 'text-amber-300'
              }`}
              data-testid="sim-oxygen-value"
            >
              {metrics.riverOxygen.toFixed(1)} mg/L
            </div>
            <div className="text-[11px] text-slate-400">
              {metrics.riverOxygen >= 7.5 ? 'Thriving Habitat' : 'Target ≥ 7.5'}
            </div>
          </div>

          <div className="rounded-xl bg-[#111C31] border border-slate-800/80 p-3">
            <div className="text-xs text-slate-400">Economic Vitality</div>
            <div
              className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                metrics.economicVitality >= 80 ? 'text-emerald-400' : 'text-amber-300'
              }`}
            >
              {metrics.economicVitality}%
            </div>
            <div className="text-[11px] text-slate-400">Target ≥ 80%</div>
          </div>

          <div className="rounded-xl bg-[#111C31] border border-slate-800/80 p-3">
            <div className="text-xs text-slate-400">Citizen Health</div>
            <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-slate-100">
              {metrics.citizenHealth}%
            </div>
            <div className="text-[11px] text-slate-400">Respiratory index</div>
          </div>
        </div>
      </div>

      {/* Right Control & Concept Deck (5 cols) */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-4 bg-[#111A2E] border border-slate-800/80 rounded-xl p-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-sm font-semibold text-slate-200">Policy &amp; Engineering Controls</span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                metrics.missionAchieved
                  ? 'text-emerald-400'
                  : metrics.statusLabel === 'Improving'
                  ? 'text-amber-300'
                  : 'text-rose-400'
              }`}
            >
              {metrics.missionAchieved ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <AlertTriangle className="w-4 h-4" />
              )}
              {metrics.missionAchieved ? 'Equilibrium Achieved' : metrics.statusLabel}
            </span>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="slider-scrubbers" className="text-slate-300 font-medium">
                Industrial Scrubbers
              </label>
              <span className="font-mono text-cyan-300 tabular-nums">{params.scrubbers}%</span>
            </div>
            <input
              id="slider-scrubbers"
              type="range"
              min={0}
              max={100}
              value={params.scrubbers}
              onChange={(e) => updateParam('scrubbers', Number(e.target.value))}
              className="w-full expedition-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="slider-carbon" className="text-slate-300 font-medium">
                Carbon Pricing
              </label>
              <span className="font-mono text-amber-300 tabular-nums">${params.carbonPrice} / ton</span>
            </div>
            <input
              id="slider-carbon"
              type="range"
              min={0}
              max={150}
              value={params.carbonPrice}
              onChange={(e) => updateParam('carbonPrice', Number(e.target.value))}
              className="w-full expedition-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="slider-transit" className="text-slate-300 font-medium">
                Electric Transit Subsidy
              </label>
              <span className="font-mono text-cyan-300 tabular-nums">{params.transitSubsidy}%</span>
            </div>
            <input
              id="slider-transit"
              type="range"
              min={0}
              max={100}
              value={params.transitSubsidy}
              onChange={(e) => updateParam('transitSubsidy', Number(e.target.value))}
              className="w-full expedition-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="slider-wetland" className="text-slate-300 font-medium">
                Wetland Bio-Filtration
              </label>
              <span className="font-mono text-emerald-400 tabular-nums">
                {params.wetlandRestoration}%
              </span>
            </div>
            <input
              id="slider-wetland"
              type="range"
              min={0}
              max={100}
              value={params.wetlandRestoration}
              onChange={(e) => updateParam('wetlandRestoration', Number(e.target.value))}
              className="w-full expedition-slider"
            />
          </div>
        </div>

        <div className="rounded-xl bg-[#0A1120] border border-slate-800 p-3.5 text-xs text-slate-300 leading-relaxed">
          {metrics.missionAchieved ? (
            <p className="text-emerald-300">
              Balanced system! Combining emission scrubbers, wetland bio-filtration, and affordable electric transit cleans both air and water while keeping economic vitality thriving.
            </p>
          ) : (
            <p>
              Experiment with how pricing carbon cuts emissions quickly, while investing in <strong className="text-slate-100">Electric Transit</strong> and <strong className="text-slate-100">Wetlands</strong> protects economic vitality and restores river oxygen.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
