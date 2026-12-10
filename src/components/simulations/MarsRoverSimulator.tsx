import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Rocket, RotateCcw, AlertTriangle } from 'lucide-react';
import { simulateMarsTrajectory, type MarsEntryParams } from '../../lib/simulations';

interface MarsRoverSimulatorProps {
  onMissionSolved?: () => void;
}

const DEFAULT_MARS: MarsEntryParams = {
  entryAngleDeg: 17.5,
  retroThrustPercent: 55,
  chuteAltitudeKm: 7,
  shieldMassKg: 280,
};

export function MarsRoverSimulator({ onMissionSolved }: MarsRoverSimulatorProps) {
  const [params, setParams] = useState<MarsEntryParams>(DEFAULT_MARS);
  const [launchCount, setLaunchCount] = useState(0);
  const [progressIdx, setProgressIdx] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const solvedRef = useRef(false);

  const result = useMemo(() => simulateMarsTrajectory(params), [params]);

  useEffect(() => {
    if (!isAnimating) {
      setProgressIdx(result.points.length - 1);
      return;
    }
    setProgressIdx(0);
    let step = 0;
    const interval = window.setInterval(() => {
      step += 2;
      if (step >= result.points.length - 1) {
        setProgressIdx(result.points.length - 1);
        setIsAnimating(false);
        if (result.outcome === 'Safe Landing' && !solvedRef.current) {
          solvedRef.current = true;
          onMissionSolved?.();
        }
        window.clearInterval(interval);
      } else {
        setProgressIdx(step);
      }
    }, 40);

    return () => window.clearInterval(interval);
  }, [isAnimating, launchCount, result, onMissionSolved]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 640;
    const h = 340;
    ctx.clearRect(0, 0, w, h);

    // Space-to-Mars atmospheric gradient
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#070B16');
    bg.addColorStop(0.68, '#191324');
    bg.addColorStop(1, '#3B180E');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Altitude grid lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.lineWidth = 1;
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#94A3B8';
    [120, 80, 40, 12].forEach((alt) => {
      const y = 30 + ((125 - alt) / 125) * 255;
      ctx.beginPath();
      ctx.moveTo(48, y);
      ctx.lineTo(w - 20, y);
      ctx.stroke();
      ctx.fillText(`${alt} km`, 8, y + 3);
    });

    // Parachute altitude marker band
    const chuteY = 30 + ((125 - params.chuteAltitudeKm) / 125) * 255;
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(48, chuteY);
    ctx.lineTo(w - 20, chuteY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#22D3EE';
    ctx.fillText(`CHUTE DEPLOY (${params.chuteAltitudeKm} km)`, w - 180, chuteY - 6);

    // Martian surface terrain
    ctx.fillStyle = '#7C2D12';
    ctx.beginPath();
    ctx.moveTo(0, 290);
    ctx.lineTo(180, 286);
    ctx.lineTo(310, 294);
    ctx.lineTo(440, 285);
    ctx.lineTo(w, 290);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Landing target zone (Jezero Crater)
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w - 130, 286);
    ctx.lineTo(w - 42, 286);
    ctx.stroke();
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText('JEZERO LANDING ZONE', w - 165, 316);

    // Draw trajectory path up to progressIdx
    const pts = result.points;
    const maxDraw = Math.min(pts.length - 1, progressIdx);

    ctx.lineWidth = 3;
    for (let i = 1; i <= maxDraw; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const x1 = 56 + ((i - 1) / Math.max(1, pts.length - 1)) * (w - 135);
      const y1 = 30 + ((125 - prev.altitudeKm) / 125) * 255;
      const x2 = 56 + (i / Math.max(1, pts.length - 1)) * (w - 135);
      const y2 = 30 + ((125 - curr.altitudeKm) / 125) * 255;

      ctx.strokeStyle =
        curr.heatC > 1350
          ? '#F43F5E'
          : curr.heatC > 850
          ? '#F59E0B'
          : '#22D3EE';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // Current capsule position
    const activePt = pts[maxDraw] ?? pts[0];
    const cx = 56 + (maxDraw / Math.max(1, pts.length - 1)) * (w - 135);
    const cy = 30 + ((125 - activePt.altitudeKm) / 125) * 255;

    // Parachute canopy if below chute alt
    if (activePt.altitudeKm <= params.chuteAltitudeKm && activePt.altitudeKm > 1.5 && result.outcome !== 'Atmosphere Skip') {
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 4);
      ctx.lineTo(cx - 12, cy - 22);
      ctx.moveTo(cx, cy - 4);
      ctx.lineTo(cx + 12, cy - 22);
      ctx.stroke();

      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(cx, cy - 22, 13, Math.PI, 0);
      ctx.fill();
    }

    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#22D3EE';
    ctx.lineWidth = 2;
    ctx.stroke();
  }, [result, progressIdx, params.chuteAltitudeKm]);

  const currentPoint = result.points[Math.min(progressIdx, result.points.length - 1)] ?? result.points[0];

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#0D1526] border border-slate-800 rounded-2xl p-5"
      data-testid="mars-simulator"
    >
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-100">
              Mars Entry, Descent &amp; Landing Simulator
            </h3>
            <p className="text-xs text-slate-400">
              Mission Target: Safe Touchdown (&le; 18 m/s) without heat-shield breach or atmosphere skip
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setLaunchCount((c) => c + 1);
                setIsAnimating(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Rocket className="w-3.5 h-3.5" />
              Launch Entry
            </button>
            <button
              type="button"
              onClick={() => {
                setParams(DEFAULT_MARS);
                setIsAnimating(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#070B16]">
          <canvas ref={canvasRef} width={640} height={340} className="w-full h-auto block" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-[#111C31] border border-slate-800/80 p-3">
            <div className="text-xs text-slate-400">Touchdown Speed</div>
            <div
              className={`mt-1 font-mono text-lg font-semibold tabular-nums ${
                result.touchdownVelocityMs <= 18 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {isAnimating ? `${currentPoint.velocityMs} m/s` : `${result.touchdownVelocityMs} m/s`}
            </div>
            <div className="text-[11px] text-slate-400">Limit ≤ 18 m/s</div>
          </div>

          <div className="rounded-xl bg-[#111C31] border border-slate-800/80 p-3">
            <div className="text-xs text-slate-400">Peak Heat Load</div>
            <div
              className={`mt-1 font-mono text-lg font-semibold tabular-nums ${
                result.outcome === 'Heat Shield Breach' ? 'text-rose-400' : 'text-amber-300'
              }`}
            >
              {result.peakHeatC}°C
            </div>
            <div className="text-[11px] text-slate-400">Thermal shield peak</div>
          </div>

          <div className="rounded-xl bg-[#111C31] border border-slate-800/80 p-3">
            <div className="text-xs text-slate-400">Peak Decel</div>
            <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-cyan-300">
              {result.peakGForce} g
            </div>
            <div className="text-[11px] text-slate-400">Structural load</div>
          </div>

          <div className="rounded-xl bg-[#111C31] border border-slate-800/80 p-3">
            <div className="text-xs text-slate-400">Fuel Reserve</div>
            <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-100">
              {result.fuelRemainingPercent}%
            </div>
            <div className="text-[11px] text-slate-400">Sky-crane tank</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col justify-between gap-4 bg-[#111A2E] border border-slate-800/80 rounded-xl p-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-sm font-semibold text-slate-200">Flight Parameters</span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                result.outcome === 'Safe Landing' ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {result.outcome === 'Safe Landing' ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <AlertTriangle className="w-4 h-4" />
              )}
              {result.outcome}
            </span>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="mars-angle" className="text-slate-300 font-medium">
                Atmospheric Entry Angle
              </label>
              <span className="font-mono text-cyan-300 tabular-nums">{params.entryAngleDeg.toFixed(1)}°</span>
            </div>
            <input
              id="mars-angle"
              type="range"
              min={8}
              max={22}
              step={0.5}
              value={params.entryAngleDeg}
              onChange={(e) => setParams((p) => ({ ...p, entryAngleDeg: Number(e.target.value) }))}
              className="w-full expedition-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="mars-chute" className="text-slate-300 font-medium">
                Parachute Deploy Altitude
              </label>
              <span className="font-mono text-amber-300 tabular-nums">{params.chuteAltitudeKm} km</span>
            </div>
            <input
              id="mars-chute"
              type="range"
              min={4}
              max={16}
              step={1}
              value={params.chuteAltitudeKm}
              onChange={(e) => setParams((p) => ({ ...p, chuteAltitudeKm: Number(e.target.value) }))}
              className="w-full expedition-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="mars-retro" className="text-slate-300 font-medium">
                Retro-Thruster Burn Power
              </label>
              <span className="font-mono text-cyan-300 tabular-nums">{params.retroThrustPercent}%</span>
            </div>
            <input
              id="mars-retro"
              type="range"
              min={20}
              max={100}
              step={2}
              value={params.retroThrustPercent}
              onChange={(e) =>
                setParams((p) => ({ ...p, retroThrustPercent: Number(e.target.value) }))
              }
              className="w-full expedition-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="mars-shield" className="text-slate-300 font-medium">
                Heat Shield Mass
              </label>
              <span className="font-mono text-emerald-400 tabular-nums">{params.shieldMassKg} kg</span>
            </div>
            <input
              id="mars-shield"
              type="range"
              min={200}
              max={600}
              step={10}
              value={params.shieldMassKg}
              onChange={(e) => setParams((p) => ({ ...p, shieldMassKg: Number(e.target.value) }))}
              className="w-full expedition-slider"
            />
          </div>
        </div>

        <div className="rounded-xl bg-[#0A1120] border border-slate-800 p-3.5 text-xs text-slate-300 leading-relaxed">
          <p className={result.outcome === 'Safe Landing' ? 'text-emerald-300' : 'text-slate-300'}>
            {result.guidanceNote}
          </p>
        </div>
      </div>
    </div>
  );
}
