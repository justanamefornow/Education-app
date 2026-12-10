import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, AlertTriangle } from 'lucide-react';
import { simulatePublicBudget, type BudgetParams } from '../../lib/simulations';

interface PublicBudgetSimulatorProps {
  onMissionSolved?: () => void;
}

const DEFAULT_BUDGET: BudgetParams = {
  childrenShare: 8,
  preventiveHealth: 15,
  transitHousing: 10,
  progressivity: 45,
};

export function PublicBudgetSimulator({ onMissionSolved }: PublicBudgetSimulatorProps) {
  const [params, setParams] = useState<BudgetParams>(DEFAULT_BUDGET);
  const [notified, setNotified] = useState(false);

  const result = useMemo(() => simulatePublicBudget(params), [params]);

  const handleUpdate = (key: keyof BudgetParams, value: number) => {
    const next = { ...params, [key]: value };
    setParams(next);
    const check = simulatePublicBudget(next);
    if (check.equilibriumReached && !notified) {
      setNotified(true);
      onMissionSolved?.();
    }
  };

  // Build SVG polyline points for the 20-year horizon
  const width = 560;
  const height = 220;
  const padX = 44;
  const padY = 20;

  const toX = (idx: number) =>
    padX + (idx / (result.series.length - 1)) * (width - padX - 24);
  const toY = (val: number) =>
    height - padY - ((Math.min(120, Math.max(20, val)) - 20) / 100) * (height - padY * 2);

  const mobilityPath = result.series
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(pt.mobilityIndex).toFixed(1)}`)
    .join(' ');
  const costPath = result.series
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(pt.preventableCostIndex).toFixed(1)}`)
    .join(' ');
  const trustPath = result.series
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(pt.civicTrust).toFixed(1)}`)
    .join(' ');

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#0D1526] border border-slate-800 rounded-2xl p-5"
      data-testid="budget-simulator"
    >
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-100">
              Children’s Share &amp; 20-Year Public Investment Model
            </h3>
            <p className="text-xs text-slate-400">
              Mission Target: Economic Mobility &ge; 78 · Future Cost Reduction &ge; 18% · Civic Trust &ge; 72
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setParams(DEFAULT_BUDGET);
              setNotified(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to 2024 Baseline
          </button>
        </div>

        <div className="rounded-xl bg-[#07101C] border border-slate-800 p-4">
          <div className="flex flex-wrap items-center gap-5 text-xs mb-3">
            <span className="inline-flex items-center gap-2 text-cyan-300">
              <span className="w-3 h-0.5 bg-cyan-400 inline-block" />
              Economic Mobility
            </span>
            <span className="inline-flex items-center gap-2 text-amber-300">
              <span className="w-3 h-0.5 bg-amber-400 inline-block" />
              Preventable Emergency Cost
            </span>
            <span className="inline-flex items-center gap-2 text-emerald-400">
              <span className="w-3 h-0.5 bg-emerald-400 inline-block" />
              Civic Trust
            </span>
          </div>

          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto block" role="img" aria-label="20-year public investment projection chart">
            {[20, 45, 70, 95].map((tick) => (
              <g key={tick}>
                <line
                  x1={padX}
                  y1={toY(tick)}
                  x2={width - 20}
                  y2={toY(tick)}
                  stroke="rgba(148,163,184,0.14)"
                  strokeWidth="1"
                />
                <text
                  x={10}
                  y={toY(tick) + 4}
                  fill="#94A3B8"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {tick}
                </text>
              </g>
            ))}

            <path d={costPath} fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="6 4" />
            <path d={trustPath} fill="none" stroke="#10B981" strokeWidth="2.5" />
            <path d={mobilityPath} fill="none" stroke="#22D3EE" strokeWidth="3" />

            {result.series.filter((_, idx) => idx % 2 === 0).map((pt, idx) => {
              const realIdx = idx * 2;
              return (
                <text
                  key={pt.year}
                  x={toX(realIdx)}
                  y={height - 3}
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {pt.year}
                </text>
              );
            })}
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-[#111C31] border border-slate-800/80 p-3">
            <div className="text-xs text-slate-400">2046 Mobility Index</div>
            <div
              className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                result.finalMobility >= 78 ? 'text-cyan-300' : 'text-slate-100'
              }`}
            >
              {result.finalMobility}/100
            </div>
          </div>
          <div className="rounded-xl bg-[#111C31] border border-slate-800/80 p-3">
            <div className="text-xs text-slate-400">Preventable Cost Saved</div>
            <div
              className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                result.costSavingsPercent >= 18 ? 'text-emerald-400' : 'text-amber-300'
              }`}
            >
              {result.costSavingsPercent >= 0 ? `+${result.costSavingsPercent}%` : `${result.costSavingsPercent}%`}
            </div>
          </div>
          <div className="rounded-xl bg-[#111C31] border border-slate-800/80 p-3">
            <div className="text-xs text-slate-400">Civic Trust</div>
            <div
              className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                result.civicTrust >= 72 ? 'text-emerald-400' : 'text-slate-100'
              }`}
            >
              {result.civicTrust}/100
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col justify-between gap-4 bg-[#111A2E] border border-slate-800/80 rounded-xl p-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-sm font-semibold text-slate-200">Budget Allocation Levers</span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                result.equilibriumReached ? 'text-emerald-400' : 'text-amber-300'
              }`}
            >
              {result.equilibriumReached ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <AlertTriangle className="w-4 h-4" />
              )}
              {result.equilibriumReached ? 'Compounding Dividend' : 'Status Quo Drift'}
            </span>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="budget-children" className="text-slate-300 font-medium">
                Children’s Share (Schools, Labs, Nutrition)
              </label>
              <span className="font-mono text-cyan-300 tabular-nums">{params.childrenShare}%</span>
            </div>
            <input
              id="budget-children"
              type="range"
              min={4}
              max={28}
              value={params.childrenShare}
              onChange={(e) => handleUpdate('childrenShare', Number(e.target.value))}
              className="w-full expedition-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="budget-health" className="text-slate-300 font-medium">
                Preventive Healthcare &amp; Mental Health
              </label>
              <span className="font-mono text-emerald-400 tabular-nums">{params.preventiveHealth}%</span>
            </div>
            <input
              id="budget-health"
              type="range"
              min={10}
              max={30}
              value={params.preventiveHealth}
              onChange={(e) => handleUpdate('preventiveHealth', Number(e.target.value))}
              className="w-full expedition-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="budget-transit" className="text-slate-300 font-medium">
                Public Transit &amp; Commons Infrastructure
              </label>
              <span className="font-mono text-amber-300 tabular-nums">{params.transitHousing}%</span>
            </div>
            <input
              id="budget-transit"
              type="range"
              min={6}
              max={24}
              value={params.transitHousing}
              onChange={(e) => handleUpdate('transitHousing', Number(e.target.value))}
              className="w-full expedition-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <label htmlFor="budget-equity" className="text-slate-300 font-medium">
                Institutional Fairness &amp; Progressive Funding
              </label>
              <span className="font-mono text-teal-300 tabular-nums">{params.progressivity}/100</span>
            </div>
            <input
              id="budget-equity"
              type="range"
              min={0}
              max={100}
              value={params.progressivity}
              onChange={(e) => handleUpdate('progressivity', Number(e.target.value))}
              className="w-full expedition-slider"
            />
          </div>
        </div>

        <div className="rounded-xl bg-[#0A1120] border border-slate-800 p-3.5 text-xs text-slate-300 leading-relaxed">
          {result.equilibriumReached ? (
            <p className="text-emerald-300">
              Compounding return unlocked: shifting resources toward the Children’s Share and preventive care lowers long-run emergency healthcare and social costs while lifting generational mobility.
            </p>
          ) : (
            <p>
              At the 8% baseline, children compete against politically defended adult categories. Raise the <strong className="text-slate-100">Children’s Share</strong> to watch downstream emergency costs fall across 20 years.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
