import React from 'react';
import { DOMAIN_MINERALS } from '../../data/storefrontMedia';
import type { DomainId, SimulationKind } from '../../types';

interface LiveMicroPreviewProps {
  simulationKind: SimulationKind;
  domain: DomainId;
  previewMediaUrl?: string;
  previewMediaKind?: 'gif' | 'video' | 'audio';
  locked?: boolean;
  className?: string;
}

const TELEMETRY_READOUT: Record<SimulationKind, string> = {
  'mars-rover': 'ENTRY CORRIDOR · -12.4° · MACH 18.2',
  pollution: 'BASIN FLOW · DO 8.4 MG/L · EQUILIBRIUM',
  'public-budget': '20-YR MODEL · +18.4% MOBILITY',
};

/**
 * Lightweight, museum-instrument kinetic micro-preview for Playable Labs ("The Floor").
 * Renders live animated vector telemetry (orbital entry corridor, laminar watershed flow,
 * or generational equilibrium curve) or a teacher-uploaded GIF/WebM preview loop.
 */
export const LiveMicroPreview: React.FC<LiveMicroPreviewProps> = ({
  simulationKind,
  domain,
  previewMediaUrl,
  previewMediaKind,
  locked = false,
  className = '',
}) => {
  const mineral = DOMAIN_MINERALS[domain] ?? DOMAIN_MINERALS.systems;
  const stroke = locked ? '#5A6070' : mineral.hex;
  const brass = locked ? '#696F7E' : '#D4A359';

  if (previewMediaUrl && previewMediaKind === 'video') {
    return (
      <div className={`relative overflow-hidden bg-[#0B0D11] ${className}`}>
        <video
          src={previewMediaUrl}
          autoPlay
          loop
          muted
          playsInline
          className={`h-full w-full object-cover ${locked ? 'opacity-35 grayscale' : 'opacity-90'}`}
        />
      </div>
    );
  }

  if (previewMediaUrl && previewMediaKind === 'gif') {
    return (
      <div className={`relative overflow-hidden bg-[#0B0D11] ${className}`}>
        <img
          src={previewMediaUrl}
          alt="Exhibit motion preview"
          className={`h-full w-full object-cover ${locked ? 'opacity-35 grayscale' : 'opacity-90'}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#0B0D11] select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 150"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`glow-${simulationKind}-${domain}`} cx="50%" cy="55%" r="60%">
            <stop offset="0%" stopColor={stroke} stopOpacity={locked ? '0.06' : '0.22'} />
            <stop offset="100%" stopColor="#0B0D11" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`line-${simulationKind}-${domain}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={stroke} stopOpacity="0.2" />
            <stop offset="55%" stopColor={stroke} stopOpacity="0.95" />
            <stop offset="100%" stopColor={brass} stopOpacity="0.95" />
          </linearGradient>
        </defs>

        <rect width="360" height="150" fill="#0B0D11" />
        <rect width="360" height="150" fill={`url(#glow-${simulationKind}-${domain})`} />

        {[30, 60, 90, 120].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="360"
            y2={y}
            stroke="rgba(255,255,255,0.045)"
            strokeWidth="1"
          />
        ))}
        {[60, 120, 180, 240, 300].map((x) => (
          <line
            key={x}
            x1={x}
            y1="0"
            x2={x}
            y2={150}
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="1"
          />
        ))}

        {simulationKind === 'mars-rover' && (
          <g>
            <path
              d="M -20 144 Q 180 98 380 144"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
            />
            <path
              d="M 28 24 Q 165 36 306 112"
              fill="none"
              stroke={stroke}
              strokeOpacity="0.26"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M 28 24 Q 165 36 306 112"
              fill="none"
              stroke={`url(#line-${simulationKind}-${domain})`}
              strokeWidth="2"
              strokeDasharray="5 4"
            >
              {!locked && (
                <animate
                  attributeName="stroke-dashoffset"
                  from="36"
                  to="0"
                  dur="3.4s"
                  repeatCount="indefinite"
                />
              )}
            </path>
            <circle cx="306" cy="112" r="7" fill="none" stroke={brass} strokeWidth="1.2" opacity="0.8" />
            <circle cx="306" cy="112" r="2.2" fill={brass} />
            {!locked && (
              <circle r="3.5" fill="#F2F0EB">
                <animateMotion dur="4.8s" repeatCount="indefinite" path="M 28 24 Q 165 36 306 112" />
              </circle>
            )}
          </g>
        )}

        {simulationKind === 'pollution' && (
          <g>
            {[38, 64, 90].map((baseY, idx) => (
              <path
                key={baseY}
                d={`M -10 ${baseY} C 80 ${baseY - 14 + idx * 4}, 160 ${baseY + 18 - idx * 3}, 250 ${baseY - 8} S 330 ${baseY + 8}, 370 ${baseY}`}
                fill="none"
                stroke={idx === 1 ? `url(#line-${simulationKind}-${domain})` : stroke}
                strokeOpacity={idx === 1 ? 0.95 : 0.35}
                strokeWidth={idx === 1 ? 2 : 1.2}
                strokeDasharray="10 6"
              >
                {!locked && (
                  <animate
                    attributeName="stroke-dashoffset"
                    from="64"
                    to="0"
                    dur={`${3.2 + idx * 0.7}s`}
                    repeatCount="indefinite"
                  />
                )}
              </path>
            ))}
            <circle cx="118" cy="62" r="4" fill={stroke} opacity="0.9" />
            <circle cx="244" cy="56" r="4.5" fill={brass} opacity="0.9" />
            <line x1="244" y1="56" x2="244" y2="108" stroke={brass} strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
          </g>
        )}

        {simulationKind === 'public-budget' && (
          <g>
            <path
              d="M 24 104 Q 130 96 220 88 T 336 78"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            <path
              d="M 24 104 C 110 96, 190 70, 336 26"
              fill="none"
              stroke={`url(#line-${simulationKind}-${domain})`}
              strokeWidth="2.2"
              strokeDasharray="8 5"
            >
              {!locked && (
                <animate
                  attributeName="stroke-dashoffset"
                  from="52"
                  to="0"
                  dur="4s"
                  repeatCount="indefinite"
                />
              )}
            </path>
            <circle cx="180" cy="71" r="3.5" fill={stroke} />
            <circle cx="336" cy="26" r="4.5" fill={brass} />
          </g>
        )}
      </svg>

      {/* Pixel-aligned unclipped HTML telemetry caption */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0D11]/92 to-transparent px-3 pb-2 pt-4">
        <p className="truncate font-mono text-[9px] tracking-[0.1em] text-[#8A8F9D]">
          {TELEMETRY_READOUT[simulationKind]}
        </p>
      </div>
    </div>
  );
};
