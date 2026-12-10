import { useState } from 'react';
import type { GradeSelection, LessonModule } from '../types';

interface ExhibitArtworkProps {
  variant: LessonModule['artworkVariant'];
  ageGroup?: GradeSelection;
  title?: string;
  className?: string;
}

interface PhotoSpec {
  src: string;
  alt: string;
  position?: string;
}

/**
 * Education-authentic documentary photography:
 * Every image depicts real learning, science experimentation, creator instruction,
 * or museum discovery — never generic travel/real-estate stock scenes.
 */
const DEFAULT_EDU_PHOTOS: Partial<Record<LessonModule['artworkVariant'], PhotoSpec>> = {
  'pollution-basin': {
    src: '/src/assets/images/edu_chemistry_lab_1796511842311.jpg',
    alt: 'Environmental chemistry lab bench with pH water sample beakers, digital sensor probe, lab notebook, and chemical balance chalkboard',
    position: 'object-center',
  },
  'mars-trajectory': {
    src: '/src/assets/images/edu_creator_studio_1796511845428.jpg',
    alt: 'Science educator explaining orbital physics equations on a glowing glass lightboard beside a miniature Mars lander',
    position: 'object-center',
  },
  'civic-agora': {
    src: '/src/assets/images/edu_fellows_seminar_1796511846559.jpg',
    alt: 'Interdisciplinary civic seminar table with students, architectural blueprints, brass astrolabe, and chalkboard',
    position: 'object-center',
  },
  'grid-network': {
    src: '/src/assets/images/edu_systems_lab_1796511845992.jpg',
    alt: 'Students and mentor testing an optical physics rail, laminar flow tank, and waveform oscilloscope in a teaching lab',
    position: 'object-center',
  },
  'energy-lens': {
    src: '/src/assets/images/expedition_systems_observatory_1796508354447.jpg',
    alt: 'Brushed-brass Foucault pendulum and illuminated orbital rings inside a dark slate Science Centre observatory',
    position: 'object-center',
  },
  'budget-scales': {
    src: '/src/assets/images/edu_young_builders_1796511843950.jpg',
    alt: 'Two young builders running a hands-on water filtration experiment next to a geared rover prototype and circuit board',
    position: 'object-center',
  },
  'health-neuro': {
    src: '/src/assets/images/edu_health_neuroscience_1796513993783.jpg',
    alt: 'Glass anatomical brain model and open illustrated neuroanatomy sketchbook on a dark timber research bench',
    position: 'object-center',
  },
  'history-archive': {
    src: '/src/assets/images/edu_history_anthropology_1796513993454.jpg',
    alt: 'Curated historical artifacts including terracotta pottery fragments, brass astrolabe, and maritime trade parchment map',
    position: 'object-center',
  },
  'business-desk': {
    src: '/src/assets/images/edu_business_gen_realities_1796513994435.jpg',
    alt: 'Walnut studio desk with architectural wooden city blocks, warm brass task lamp, and open financial ledger',
    position: 'object-center',
  },
  'national-portal': {
    src: '/src/assets/images/edu_national_portal_hero_1796513991697.jpg',
    alt: 'Grand national learning gallery with suspended brass armillary sphere, oak study tables, and warm daylight',
    position: 'object-center',
  },
};

/**
 * Age-specific photographic overrides so switching between grade stages
 * visibly adapts the visual world of the learning feed to fit the learner's stage.
 */
function resolveAgeAwarePhoto(
  variant: LessonModule['artworkVariant'],
  ageGroup?: GradeSelection
): PhotoSpec | undefined {
  if (ageGroup === 'ages-5-7') {
    if (variant === 'pollution-basin' || variant === 'budget-scales') {
      return {
        src: '/src/assets/images/edu_early_explorers_1796511842798.jpg',
        alt: 'Sunlit museum discovery table with wooden planets, prism rainbow, pressed leaves, and brass magnifying glass',
      };
    }
    if (variant === 'mars-trajectory' || variant === 'grid-network') {
      return {
        src: '/src/assets/images/edu_young_builders_1796511843950.jpg',
        alt: 'Hands-on youth science centre filtration experiment and six-wheel wooden rover model',
      };
    }
  }

  if (ageGroup === 'ages-8-10') {
    if (variant === 'pollution-basin') {
      return {
        src: '/src/assets/images/edu_young_builders_1796511843950.jpg',
        alt: 'Two young builders testing a clear-tube sand and gravel water filtration tower beside a wooden rover',
      };
    }
    if (variant === 'energy-lens' || variant === 'civic-agora') {
      return {
        src: '/src/assets/images/edu_early_explorers_1796511842798.jpg',
        alt: 'Tactile wooden planetary models and glass light prism casting a rainbow on a discovery table',
      };
    }
  }

  if (ageGroup === 'ages-14-16') {
    if (variant === 'mars-trajectory') {
      return {
        src: '/src/assets/images/expedition_mars_lander_1796508351252.jpg',
        alt: 'Aerospace lander descending through thin Martian atmosphere with precision orbital trajectory arc',
      };
    }
    if (variant === 'budget-scales') {
      return {
        src: '/src/assets/images/edu_systems_lab_1796511845992.jpg',
        alt: 'Applied systems teaching laboratory with optical rail, flow channel, and live oscilloscope waveforms',
      };
    }
  }

  if (ageGroup === 'ages-17-19') {
    if (variant === 'budget-scales' || variant === 'civic-agora') {
      return {
        src: '/src/assets/images/edu_fellows_seminar_1796511846559.jpg',
        alt: 'National university seminar around an oak table with blueprints, astrolabe, and chalkboard derivations',
      };
    }
    if (variant === 'mars-trajectory') {
      return {
        src: '/src/assets/images/expedition_mars_lander_1796508351252.jpg',
        alt: 'Aerospace entry lander descending over Martian canyons with orbital telemetry arc',
      };
    }
  }

  return DEFAULT_EDU_PHOTOS[variant];
}

/**
 * Museum-grade educational documentary photography paired with dark observatory
 * technical plates for secondary catalog items. Adapts cleanly per age group.
 */
export function ExhibitArtwork({ variant, ageGroup, className = '' }: ExhibitArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const photo = resolveAgeAwarePhoto(variant, ageGroup);

  if (photo && !imgFailed) {
    return (
      <div className={`relative w-full h-full bg-[#11151c] overflow-hidden ${className}`}>
        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover ${photo.position ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
        />
      </div>
    );
  }

  // Secondary variants & resilient fallback: architectural scientific plates
  switch (variant) {
    case 'rover-chassis':
      return (
        <svg viewBox="0 0 400 225" className={`w-full h-full object-cover ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="plate-mars" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#14171D" />
              <stop offset="100%" stopColor="#261C17" />
            </linearGradient>
          </defs>
          <rect width="400" height="225" fill="url(#plate-mars)" />
          <g stroke="#D4A44A" strokeOpacity="0.1" strokeWidth="1">
            <line x1="0" y1="45" x2="400" y2="45" />
            <line x1="0" y1="90" x2="400" y2="90" />
            <line x1="0" y1="135" x2="400" y2="135" />
            <line x1="0" y1="180" x2="400" y2="180" />
            <line x1="80" y1="0" x2="80" y2="225" />
            <line x1="160" y1="0" x2="160" y2="225" />
            <line x1="240" y1="0" x2="240" y2="225" />
            <line x1="320" y1="0" x2="320" y2="225" />
          </g>
          <path d="M0 178 L112 178 L168 148 L224 156 L278 180 L400 174" fill="none" stroke="#C87D55" strokeWidth="1.5" strokeOpacity="0.7" />
          <path d="M0 178 L112 178 L168 148 L224 156 L278 180 L400 174 L400 225 L0 225 Z" fill="#C87D55" fillOpacity="0.08" />
          <g stroke="#E5DFD3" strokeWidth="1.75" fill="none">
            <rect x="136" y="72" width="128" height="36" rx="3" fill="#1C212A" />
            <line x1="234" y1="72" x2="234" y2="44" />
            <rect x="220" y="34" width="28" height="12" rx="2" stroke="#D4A44A" />
            <path d="M200 108 L142 146 L110 170" />
            <path d="M200 108 L252 138 L288 168" />
            <path d="M142 146 L186 148" stroke="#2DD4BF" />
          </g>
          {[
            { cx: 110, cy: 170 },
            { cx: 186, cy: 148 },
            { cx: 288, cy: 168 },
          ].map((w) => (
            <g key={`${w.cx}-${w.cy}`}>
              <circle cx={w.cx} cy={w.cy} r="14" fill="#12151B" stroke="#D4A44A" strokeWidth="1.75" />
              <circle cx={w.cx} cy={w.cy} r="4" fill="#D4A44A" />
            </g>
          ))}
          <text x="24" y="30" fill="#8C95A6" fontSize="9" fontFamily="monospace" letterSpacing="1.5">
            FIG. 04 — ROCKER-BOGIE KINEMATICS
          </text>
        </svg>
      );

    case 'city-commons':
      return (
        <svg viewBox="0 0 400 225" className={`w-full h-full object-cover ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="plate-urban" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10151A" />
              <stop offset="100%" stopColor="#152126" />
            </linearGradient>
          </defs>
          <rect width="400" height="225" fill="url(#plate-urban)" />
          <g fill="none" stroke="#2DD4BF" strokeOpacity="0.16" strokeWidth="1">
            <circle cx="200" cy="118" r="36" />
            <circle cx="200" cy="118" r="68" strokeDasharray="4 4" />
            <circle cx="200" cy="118" r="102" />
            <line x1="60" y1="118" x2="340" y2="118" />
            <line x1="200" y1="22" x2="200" y2="214" />
          </g>
          <g fill="#192329" stroke="#D4A44A" strokeWidth="1.25">
            <rect x="108" y="64" width="46" height="32" rx="2" />
            <rect x="246" y="64" width="46" height="32" rx="2" />
            <rect x="108" y="140" width="46" height="32" rx="2" />
            <rect x="246" y="140" width="46" height="32" rx="2" />
          </g>
          <circle cx="200" cy="118" r="18" fill="#12181E" stroke="#2DD4BF" strokeWidth="1.8" />
          <circle cx="200" cy="118" r="5" fill="#D4A44A" />
          <text x="24" y="30" fill="#8C95A6" fontSize="9" fontFamily="monospace" letterSpacing="1.5">
            PLAN 09 — ACOUSTIC CIVIC COMMONS
          </text>
        </svg>
      );

    case 'ocean-currents':
    default:
      return (
        <svg viewBox="0 0 400 225" className={`w-full h-full object-cover ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id="plate-wave" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0E1319" />
              <stop offset="100%" stopColor="#13222B" />
            </linearGradient>
          </defs>
          <rect width="400" height="225" fill="url(#plate-wave)" />
          <g stroke="#FFFFFF" strokeOpacity="0.09" strokeWidth="1">
            <line x1="28" y1="118" x2="372" y2="118" />
            <line x1="200" y1="36" x2="200" y2="196" strokeDasharray="4 4" />
          </g>
          <path
            d="M32 126 L56 88 L76 154 L98 76 L120 146 L144 92 L166 132 L184 108"
            fill="none"
            stroke="#D97757"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M214 118 C242 58, 272 178, 300 118 C328 58, 352 152, 372 118"
            fill="none"
            stroke="#2DD4BF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="300" cy="118" r="5.5" fill="#D4A44A" stroke="#0E1319" strokeWidth="1.5" />
          <text x="24" y="30" fill="#8C95A6" fontSize="9" fontFamily="monospace" letterSpacing="1.5">
            SPECTRUM — SIGNAL VS NOISE ANALYSIS
          </text>
        </svg>
      );
  }
}
