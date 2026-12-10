import type { GradeSelection } from '../types';

export interface GradeVisualIdentity {
  id: GradeSelection;
  stageName: string;
  ageBadge: string;
  headline: string;
  subline: string;
  studioImage: string;
  studioImageAlt: string;
  accentTextClass: string;
  accentBorderClass: string;
  gridClass: string;
  thumbRadiusClass: string;
  titleSizeClass: string;
}

export const GRADE_VISUALS: Record<GradeSelection, GradeVisualIdentity> = {
  all: {
    id: 'all',
    stageName: 'National Knowledge Commons',
    ageBadge: 'All Audiences · Open Academy',
    headline: 'One living map of human knowledge, open to every curious mind',
    subline:
      'Follow curiosity down non-linear rabbit holes, trace topic prerequisites, or enroll in structured national university pathways.',
    studioImage: '/src/assets/images/edu_national_portal_hero_1796513991697.jpg',
    studioImageAlt:
      'Grand sunlit architectural learning hall with suspended brass armillary sphere, limestone galleries, and oak study tables',
    accentTextClass: 'text-amber-700 dark:text-amber-400',
    accentBorderClass: 'border-amber-600/30',
    gridClass: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6',
    thumbRadiusClass: 'rounded-xl',
    titleSizeClass: 'text-[15px]',
  },
  'ages-5-7': {
    id: 'ages-5-7',
    stageName: 'Early Discovery Studio',
    ageBadge: 'Ages 5–7',
    headline: 'Touch, wonder, and discover how the world works',
    subline:
      'Story-led visual inquiries, tactile museum discoveries, and gentle curiosity quests crafted for early explorers.',
    studioImage: '/src/assets/images/edu_early_explorers_1796511842798.jpg',
    studioImageAlt:
      'Sunlit oak discovery table with wooden planets, prism rainbow, pressed leaves, and brass magnifying glass',
    accentTextClass: 'text-amber-700 dark:text-amber-400',
    accentBorderClass: 'border-amber-500/30',
    gridClass: 'grid-cols-1 md:grid-cols-2 gap-7',
    thumbRadiusClass: 'rounded-2xl',
    titleSizeClass: 'text-base',
  },
  'ages-8-10': {
    id: 'ages-8-10',
    stageName: 'Junior Inventor Workshop',
    ageBadge: 'Ages 8–10',
    headline: 'Build experiments, test ideas, and solve real mysteries',
    subline:
      'Hands-on laboratory builds, tabletop prototypes, and interactive problem-solving challenges.',
    studioImage: '/src/assets/images/edu_young_builders_1796511843950.jpg',
    studioImageAlt:
      'Two young builders testing a clear-tube water filtration experiment next to a six-wheel rover model',
    accentTextClass: 'text-emerald-700 dark:text-emerald-400',
    accentBorderClass: 'border-emerald-500/30',
    gridClass: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6',
    thumbRadiusClass: 'rounded-xl',
    titleSizeClass: 'text-[15px]',
  },
  'ages-11-13': {
    id: 'ages-11-13',
    stageName: 'Creator & Inquiry Atelier',
    ageBadge: 'Ages 11–13',
    headline: 'Explore master lectures, live simulations, and curiosity trails',
    subline:
      'Curated national educators, interactive scientific models, and strategy challenges mapped across all eight pillars.',
    studioImage: '/src/assets/images/edu_creator_studio_1796511845428.jpg',
    studioImageAlt:
      'Science educator illustrating orbital mechanics on an illuminated glass lightboard beside a lander model',
    accentTextClass: 'text-teal-700 dark:text-teal-400',
    accentBorderClass: 'border-teal-500/30',
    gridClass: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5',
    thumbRadiusClass: 'rounded-xl',
    titleSizeClass: 'text-[15px]',
  },
  'ages-14-16': {
    id: 'ages-14-16',
    stageName: 'Applied Systems Laboratory',
    ageBadge: 'Ages 14–16',
    headline: 'Investigate complex systems with quantitative rigor',
    subline:
      'Laboratory instrumentation, policy trade-off modeling, and verified mastery sequences leading into university tracks.',
    studioImage: '/src/assets/images/edu_systems_lab_1796511845992.jpg',
    studioImageAlt:
      'High school students and mentor testing an optical laser rail and laminar flow tank with an oscilloscope',
    accentTextClass: 'text-sky-700 dark:text-sky-400',
    accentBorderClass: 'border-sky-500/30',
    gridClass: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5',
    thumbRadiusClass: 'rounded-lg',
    titleSizeClass: 'text-sm',
  },
  'ages-17-19': {
    id: 'ages-17-19',
    stageName: 'National University & Fellows Seminar',
    ageBadge: 'Ages 17–19+',
    headline: 'University-caliber seminars, degree pathways, and original synthesis',
    subline:
      'Full structured credit tracks across faculties, deep prerequisite chains, and national scholarly review.',
    studioImage: '/src/assets/images/edu_fellows_seminar_1796511846559.jpg',
    studioImageAlt:
      'National fellows gathered around an oak seminar table with architectural blueprints, brass astrolabe, and chalkboard',
    accentTextClass: 'text-amber-700 dark:text-amber-300',
    accentBorderClass: 'border-amber-600/30',
    gridClass: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5',
    thumbRadiusClass: 'rounded-lg',
    titleSizeClass: 'text-sm',
  },
};

// Backwards-compatible alias
export const AGE_VISUALS = GRADE_VISUALS;
