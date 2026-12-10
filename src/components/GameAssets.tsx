/**
 * Crisp, joyful custom vector game & Science Centre web assets for Expedition:
 * Glossy Twin Cherries, Faceted Mastery Gems, Streak Flame, Level Crown,
 * Explorer Avatar, and Constellation Spark.
 */

export function CherryIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      {/* Stems */}
      <path
        d="M12 18 C13 10, 18 7, 22 5 C23 9, 25 13, 25 18"
        stroke="#15803D"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Leaf */}
      <path
        d="M22 5 C27 4, 31 7, 30 11 C26 12, 23 9, 22 5 Z"
        fill="#22C55E"
        stroke="#15803D"
        strokeWidth="1.5"
      />
      {/* Left cherry */}
      <circle cx="11.5" cy="23.5" r="7.5" fill="#F43F5E" stroke="#9F1239" strokeWidth="1.8" />
      <ellipse cx="9.2" cy="20.8" rx="2.4" ry="1.5" transform="rotate(-25 9.2 20.8)" fill="#FDA4AF" />
      {/* Right cherry */}
      <circle cx="24" cy="24.5" r="7.5" fill="#E11D48" stroke="#881337" strokeWidth="1.8" />
      <ellipse cx="21.6" cy="21.8" rx="2.4" ry="1.5" transform="rotate(-25 21.6 21.8)" fill="#FDA4AF" />
    </svg>
  );
}

export function GemIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      {/* Outer faceted sapphire-cyan gem */}
      <polygon
        points="11,6 25,6 32,14 18,31 4,14"
        fill="#0EA5E9"
        stroke="#0369A1"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Top light facet */}
      <polygon points="11,6 25,6 22,14 14,14" fill="#7DD3FC" />
      {/* Left facet */}
      <polygon points="11,6 14,14 4,14" fill="#38BDF8" />
      {/* Right facet */}
      <polygon points="25,6 32,14 22,14" fill="#0284C7" />
      {/* Bottom center facet */}
      <polygon points="14,14 22,14 18,31" fill="#38BDF8" />
      {/* Sparkle highlight */}
      <circle cx="15.5" cy="10" r="1.4" fill="#FFFFFF" />
    </svg>
  );
}

export function StreakFlameIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M19 4 C24 10, 29 14.5, 29 21.5 C29 27.6, 24.2 32, 18 32 C11.8 32, 7 27.6, 7 21.5 C7 17, 9.6 13.4, 12.2 11 C12 14.5, 13.8 16.5, 15.2 17 C14.5 11.8, 16.5 7.4, 19 4 Z"
        fill="#F97316"
        stroke="#C2410C"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M18 16 C21 19, 23 21.5, 23 24.5 C23 27.5, 20.8 29.5, 18 29.5 C15.2 29.5, 13 27.5, 13 24.5 C13 21.5, 15 19, 18 16 Z"
        fill="#FDE047"
      />
    </svg>
  );
}

export function ExplorerAvatar({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#0F766E" />
      <circle cx="50" cy="14" r="14" fill="#2DD4BF" fillOpacity="0.25" />
      <circle cx="14" cy="52" r="12" fill="#D4A44A" fillOpacity="0.2" />
      <circle cx="32" cy="34" r="18" fill="#F5E6D3" stroke="#14161A" strokeWidth="2.2" />
      <path
        d="M15 30 C16 17, 28 13, 39 16 C46 18, 49 23, 50 29 C44 25, 36 22, 26 24 C21 25, 17 27, 15 30 Z"
        fill="#1E242B"
      />
      <rect x="20" y="18" width="11" height="8" rx="4" fill="#38BDF8" stroke="#14161A" strokeWidth="1.8" />
      <rect x="33" y="18" width="11" height="8" rx="4" fill="#38BDF8" stroke="#14161A" strokeWidth="1.8" />
      <line x1="31" y1="22" x2="33" y2="22" stroke="#14161A" strokeWidth="2" />
      <circle cx="25.5" cy="34" r="2.1" fill="#14161A" />
      <circle cx="38.5" cy="34" r="2.1" fill="#14161A" />
      <path
        d="M27.5 39.5 Q32 43.2 36.5 39.5"
        stroke="#14161A"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M18 52 C22 46, 42 46, 46 52 L48 64 L16 64 Z"
        fill="#1E293B"
        stroke="#14161A"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function LevelCrownIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 21 L6 9 L11 14 L14 6 L17 14 L22 9 L24 21 Z"
        fill="#D4A44A"
        stroke="#926C24"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect x="5" y="21" width="18" height="3" rx="1.5" fill="#C9973E" stroke="#926C24" strokeWidth="1.3" />
      <circle cx="14" cy="16" r="1.5" fill="#0F766E" />
    </svg>
  );
}

export function QuestSparkIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="#D4A44A" strokeWidth="1.4" strokeOpacity="0.6" />
      <path
        d="M12 3.2 L14.1 9.9 L20.8 12 L14.1 14.1 L12 20.8 L9.9 14.1 L3.2 12 L9.9 9.9 Z"
        fill="#D4A44A"
      />
      <circle cx="12" cy="12" r="1.6" fill="#0B0D10" />
    </svg>
  );
}
