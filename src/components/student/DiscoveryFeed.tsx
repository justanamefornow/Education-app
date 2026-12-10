import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Headphones,
  Lock,
  Pause,
  Play,
  SlidersHorizontal,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { ExhibitArtwork } from '../ExhibitArtwork';
import { LiveMicroPreview } from './LiveMicroPreview';
import {
  DOMAIN_MINERALS,
  PODCAST_EPISODES,
  SPARK_ITEMS,
} from '../../data/storefrontMedia';
import { AGE_GROUPS } from '../../data/catalogExtensions';
import type {
  DomainId,
  ExhibitUnlockStatus,
  GradeSelection,
  LessonModule,
  PodcastEpisode,
  SparkItem,
  TeacherProfile,
} from '../../types';

interface DiscoveryFeedProps {
  lessons: LessonModule[];
  teachers: TeacherProfile[];
  completedLessonIds: string[];
  gradeSelection: GradeSelection;
  onSelectGrade: (grade: GradeSelection) => void;
  getUnlockStatus: (lesson: LessonModule) => ExhibitUnlockStatus;
  onOpenLesson: (lesson: LessonModule) => void;
  onOpenLockedLesson: (lesson: LessonModule) => void;
  onOpenSpark: (index: number) => void;
  onOpenSkillTree: () => void;
  onAmbientDomainChange: (domain: DomainId) => void;
  activePodcastId: string | null;
  podcastPlaying: boolean;
  podcastProgressSec: number;
  onTogglePodcast: (episode: PodcastEpisode) => void;
}

type HeroBeatIndex = 0 | 1 | 2;

const SPOTLIGHT_IDS = [
  'les-urban-river',
  'les-mars-edl',
  'les-childrens-share',
  'les-neuro-sleep',
  'les-ambient-cities',
];

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export const DiscoveryFeed: React.FC<DiscoveryFeedProps> = ({
  lessons,
  teachers,
  completedLessonIds,
  gradeSelection,
  onSelectGrade,
  getUnlockStatus,
  onOpenLesson,
  onOpenLockedLesson,
  onOpenSpark,
  onOpenSkillTree,
  onAmbientDomainChange,
  activePodcastId,
  podcastPlaying,
  podcastProgressSec,
  onTogglePodcast,
}) => {
  const [heroLessonId, setHeroLessonId] = useState<string>('les-urban-river');
  const [activeBeat, setActiveBeat] = useState<HeroBeatIndex>(0);
  const [gradeMenuOpen, setGradeMenuOpen] = useState(false);

  const teacherMap = useMemo(() => {
    const map = new Map<string, TeacherProfile>();
    teachers.forEach((t) => map.set(t.id, t));
    return map;
  }, [teachers]);

  const completedSet = useMemo(() => new Set(completedLessonIds), [completedLessonIds]);

  const gradeFilteredLessons = useMemo(() => {
    if (gradeSelection === 'all') return lessons;
    return lessons.filter(
      (l) => !l.ageGroups || l.ageGroups.includes(gradeSelection)
    );
  }, [lessons, gradeSelection]);

  // Curated 5-item Hero Selector Rail
  const heroRoster = useMemo(() => {
    const picked = SPOTLIGHT_IDS.map((id) => lessons.find((l) => l.id === id)).filter(
      (l): l is LessonModule => Boolean(l)
    );
    return picked.length > 0 ? picked : lessons.slice(0, 5);
  }, [lessons]);

  const heroLesson = useMemo(
    () => heroRoster.find((l) => l.id === heroLessonId) ?? heroRoster[0],
    [heroRoster, heroLessonId]
  );

  const heroTeacher = heroLesson ? teacherMap.get(heroLesson.teacherId) : undefined;
  const heroUnlock = heroLesson ? getUnlockStatus(heroLesson) : null;
  const heroMineral = heroLesson
    ? DOMAIN_MINERALS[heroLesson.domains[0]] ?? DOMAIN_MINERALS.systems
    : DOMAIN_MINERALS.systems;

  useEffect(() => {
    if (heroLesson) {
      onAmbientDomainChange(heroLesson.domains[0]);
    }
  }, [heroLesson, onAmbientDomainChange]);

  // Format-distinct lanes
  const playableLabs = useMemo(() => {
    const preferredOrder = [
      'les-mars-edl',
      'les-urban-river',
      'les-childrens-share',
      'les-rover-chassis',
      'les-mandatory-systems',
      'les-information-ecosystems',
    ];
    const labs = gradeFilteredLessons.filter(
      (l) =>
        l.mediaFormat === 'Playable Lab' ||
        l.contentType === 'Interactive Simulation' ||
        l.contentType === 'Lab Mission'
    );
    return [...labs].sort((a, b) => {
      const ia = preferredOrder.indexOf(a.id);
      const ib = preferredOrder.indexOf(b.id);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return b.views - a.views;
    }).slice(0, 6);
  }, [gradeFilteredLessons]);

  const cinemaCourses = useMemo(() => {
    const labsIds = new Set(playableLabs.map((l) => l.id));
    const preferred = gradeFilteredLessons.filter(
      (l) =>
        (l.mediaFormat === 'Cinema Video' || l.contentType === 'Video Lesson') &&
        !labsIds.has(l.id)
    );
    return preferred.slice(0, 6);
  }, [gradeFilteredLessons, playableLabs]);

  const heroBeats = useMemo(() => {
    if (!heroLesson) return [];
    return [
      {
        index: 0 as HeroBeatIndex,
        code: '01',
        label: 'The Hook',
        headline: heroLesson.subtitle,
        detail: heroLesson.utilityLens.see,
      },
      {
        index: 1 as HeroBeatIndex,
        code: '02',
        label: 'What You’ll Build',
        headline: heroLesson.chapters[0]?.title ?? 'Interactive Model & Telemetry',
        detail: heroLesson.utilityLens.build,
      },
      {
        index: 2 as HeroBeatIndex,
        code: '03',
        label: 'Real-World Utility',
        headline: 'What this is for in life',
        detail: heroLesson.utilityStatement,
      },
    ];
  }, [heroLesson]);

  const handleExhibitClick = (lesson: LessonModule) => {
    const status = getUnlockStatus(lesson);
    if (!status.unlocked) {
      onOpenLockedLesson(lesson);
    } else {
      onOpenLesson(lesson);
    }
  };

  if (!heroLesson || !heroUnlock) return null;

  const activeBeatData = heroBeats[activeBeat] ?? heroBeats[0];
  const activeGradeLabel =
    gradeSelection === 'all'
      ? 'All Cohorts'
      : AGE_GROUPS.find((g) => g.id === gradeSelection)?.shortLabel ?? 'All Cohorts';

  return (
    <div className="space-y-12 pb-16">
      {/* ═══════════════════════════════════════════════════════════════════
          1. KINETIC HERO STAGE (~64vh, PS5 / Steam Museum Storefront)
         ═══════════════════════════════════════════════════════════════════ */}
      <section aria-label="Featured Exhibit Showcase" className="space-y-3">
        <div
          className="ceramic-elevated relative flex min-h-[520px] flex-col justify-between overflow-hidden rounded-2xl lg:min-h-[560px]"
          style={{
            boxShadow: `0 24px 60px -20px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(${heroMineral.rgb}, 0.18)`,
          }}
        >
          {/* Living Animated Visual Backdrop */}
          <div className="absolute inset-0 overflow-hidden">
            {heroLesson.previewMediaUrl && heroLesson.previewMediaKind === 'video' ? (
              <video
                src={heroLesson.previewMediaUrl}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover opacity-75"
              />
            ) : (
              <ExhibitArtwork
                key={heroLesson.id}
                variant={heroLesson.artworkVariant}
                title={heroLesson.title}
                className="hero-kinetic-backdrop h-full w-full"
              />
            )}
            {/* Architectural Museum Scrim */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(96deg, rgba(10,11,14,0.95) 0%, rgba(10,11,14,0.78) 46%, rgba(10,11,14,0.34) 100%), linear-gradient(180deg, rgba(10,11,14,0.32) 0%, rgba(10,11,14,0.12) 45%, rgba(10,11,14,0.96) 100%)`,
              }}
            />
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-700"
              style={{
                background: `radial-gradient(50% 60% at 80% 30%, rgba(${heroMineral.rgb}, 0.22), transparent 70%)`,
              }}
            />
          </div>

          {/* Top Bar Inside Stage: Accession Meta & Quiet Cohort Selector */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-6 pt-5 sm:px-8">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#B6BAC5]">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: heroMineral.hex }}
              />
              <span className="uppercase">{heroMineral.domainLabel}</span>
              <span className="text-white/25">·</span>
              <span>{heroLesson.courseCode ?? 'EXPD 204'}</span>
              <span className="text-white/25">·</span>
              <span>{heroLesson.mediaFormat ?? heroLesson.contentType}</span>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setGradeMenuOpen((prev) => !prev)}
                className="btn-ceramic inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium text-[#B6BAC5] hover:text-[#F2F0EB]"
              >
                <SlidersHorizontal className="h-3 w-3 text-[#D4A359]" />
                <span>Cohort: {activeGradeLabel}</span>
              </button>
              {gradeMenuOpen && (
                <div className="ceramic-elevated absolute right-0 top-9 z-30 w-44 rounded-lg p-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectGrade('all');
                      setGradeMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left text-xs ${
                      gradeSelection === 'all'
                        ? 'bg-white/10 text-[#F2F0EB]'
                        : 'text-[#8A8F9D] hover:bg-white/5 hover:text-[#F2F0EB]'
                    }`}
                  >
                    <span>All Audiences</span>
                    <span className="font-mono text-[10px]">All</span>
                  </button>
                  {AGE_GROUPS.map((group) => (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => {
                        onSelectGrade(group.id);
                        setGradeMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left text-xs ${
                        gradeSelection === group.id
                          ? 'bg-white/10 text-[#F2F0EB]'
                          : 'text-[#8A8F9D] hover:bg-white/5 hover:text-[#F2F0EB]'
                      }`}
                    >
                      <span>{group.shortLabel}</span>
                      <span className="font-mono text-[10px]">{group.ageRange}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Middle Focal Content */}
          <div className="relative z-10 grid items-end gap-8 px-6 py-8 sm:px-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {heroTeacher && (
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#B6BAC5]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D4A359]/45 bg-[#13151A] font-mono text-[10px] font-semibold text-[#D4A359]">
                    {heroTeacher.avatarInitials}
                  </span>
                  <span className="font-medium text-[#F2F0EB]">{heroTeacher.name}</span>
                  <span className="text-white/25">·</span>
                  <span className="font-mono text-[11px] text-[#D4A359]">
                    {heroTeacher.masteryRate.toFixed(1)}% Verified Mastery
                  </span>
                </div>
              )}

              <h1 className="font-display text-4xl font-medium leading-[1.04] tracking-tight text-[#F2F0EB] sm:text-5xl lg:text-[3.35rem]">
                {heroLesson.title}
              </h1>

              {/* Smoothly Crossfading Beat Narrative */}
              <div
                key={`${heroLesson.id}-${activeBeat}`}
                className="max-w-xl border-l border-[#D4A359]/45 pl-4 transition-opacity duration-300"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4A359]">
                  {activeBeatData.code} · {activeBeatData.label} — {activeBeatData.headline}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B6BAC5]">
                  {activeBeatData.detail}
                </p>
              </div>

              {/* Compact Hardware Controls */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {heroUnlock.unlocked ? (
                  <button
                    type="button"
                    onClick={() => onOpenLesson(heroLesson)}
                    className="btn-institutional inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {completedSet.has(heroLesson.id)
                      ? 'Re-enter Exhibit'
                      : 'Launch Exhibit'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenLockedLesson(heroLesson)}
                    className="btn-brass inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Inspect Unlock Quest
                  </button>
                )}

                <button
                  type="button"
                  onClick={onOpenSkillTree}
                  className="btn-ceramic inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium text-[#B6BAC5] hover:text-[#F2F0EB]"
                >
                  View Skill Tree
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <span className="ml-1 font-mono text-[11px] text-[#8A8F9D]">
                  {heroLesson.durationMinutes} min · +{heroLesson.xpReward} XP
                </span>
              </div>
            </div>

            {/* Right Floating Telemetry Preview Instrument */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="ceramic-card overflow-hidden rounded-xl">
                <div className="flex items-center justify-between border-b border-white/8 px-3.5 py-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#8A8F9D]">
                    Live Instrument Preview
                  </span>
                  <span className="font-mono text-[10px] text-[#D4A359]">
                    {heroUnlock.unlocked ? 'READY' : 'GATED'}
                  </span>
                </div>
                <LiveMicroPreview
                  simulationKind={heroLesson.simulationKind}
                  domain={heroLesson.domains[0]}
                  previewMediaUrl={heroLesson.previewMediaUrl}
                  previewMediaKind={heroLesson.previewMediaKind}
                  locked={!heroUnlock.unlocked}
                  className="h-36 w-full"
                />
              </div>
            </div>
          </div>

          {/* 3-Beat Interactive Preview Strip Along Bottom Edge */}
          <div className="relative z-10 grid grid-cols-1 divide-y divide-white/8 border-t border-white/10 bg-[#0A0B0E]/82 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {heroBeats.map((beat) => {
              const isActive = activeBeat === beat.index;
              return (
                <button
                  key={beat.code}
                  type="button"
                  onMouseEnter={() => setActiveBeat(beat.index)}
                  onFocus={() => setActiveBeat(beat.index)}
                  onClick={() => setActiveBeat(beat.index)}
                  className={`group relative px-5 py-3.5 text-left transition-colors ${
                    isActive ? 'bg-white/[0.045]' : 'hover:bg-white/[0.025]'
                  }`}
                >
                  <span
                    className="absolute inset-x-0 top-0 h-[1.5px] transition-opacity duration-300"
                    style={{
                      backgroundColor: isActive ? '#D4A359' : 'transparent',
                    }}
                  />
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                        isActive ? 'text-[#D4A359]' : 'text-[#8A8F9D]'
                      }`}
                    >
                      {beat.code} · {beat.label}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-[#F2F0EB]/90">
                    {beat.headline}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Horizontal Exhibit Selector Rail (Shifts Ambient Lighting) */}
        <div
          className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1"
          aria-label="Spotlight Exhibit Selector"
        >
          {heroRoster.map((item) => {
            const isSelected = item.id === heroLesson.id;
            const status = getUnlockStatus(item);
            const mineral = DOMAIN_MINERALS[item.domains[0]] ?? DOMAIN_MINERALS.systems;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => {
                  onAmbientDomainChange(item.domains[0]);
                }}
                onClick={() => {
                  setHeroLessonId(item.id);
                  setActiveBeat(0);
                  onAmbientDomainChange(item.domains[0]);
                }}
                className={`group flex min-w-[215px] flex-1 items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all ${
                  isSelected
                    ? 'ceramic-elevated'
                    : status.unlocked
                      ? 'ceramic-card hover:bg-[#1B1E26]'
                      : 'ceramic-recessed opacity-80 hover:opacity-100'
                }`}
                style={{
                  borderColor: isSelected ? mineral.softBorder : undefined,
                }}
              >
                <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-md bg-[#0A0B0E]">
                  <ExhibitArtwork
                    variant={item.artworkVariant}
                    title={item.title}
                    className={`h-full w-full ${!status.unlocked ? 'opacity-45 grayscale' : ''}`}
                  />
                  {!status.unlocked && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-[#D4A359]">
                      <Lock className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A8F9D]">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: mineral.hex }}
                    />
                    <span className="truncate">{mineral.mineralName}</span>
                    {!status.unlocked && (
                      <span className="shrink-0 whitespace-nowrap text-[#D4A359]">· Locked</span>
                    )}
                  </div>
                  <p className="mt-0.5 truncate text-xs font-medium text-[#F2F0EB]">
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          2. PLAYABLE LABS & GAMES ("THE FLOOR") — Live Micro-Previews + Locks
         ═══════════════════════════════════════════════════════════════════ */}
      <section aria-label="Playable Labs and Interactive Exhibits" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/8 pb-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F9D]">
              Exhibition Hall 01 · Interactive Instruments
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-[#F2F0EB] sm:text-3xl">
              Playable Labs & Games — “The Floor”
            </h2>
          </div>
          <p className="text-xs text-[#8A8F9D]">
            Manipulate live simulations. Clear prerequisites to unlock advanced rigs.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {playableLabs.map((lab) => {
            const status = getUnlockStatus(lab);
            const mineral = DOMAIN_MINERALS[lab.domains[0]] ?? DOMAIN_MINERALS.systems;
            const teacher = teacherMap.get(lab.teacherId);
            const isCompleted = completedSet.has(lab.id);

            return (
              <article
                key={lab.id}
                onMouseEnter={() => onAmbientDomainChange(lab.domains[0])}
                onClick={() => handleExhibitClick(lab)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleExhibitClick(lab);
                  }
                }}
                className={`group cursor-pointer overflow-hidden rounded-xl ${
                  status.unlocked
                    ? 'ceramic-interactive'
                    : 'ceramic-recessed transition-colors hover:border-white/15'
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  {/* Live Animated Micro-Preview */}
                  <div className="relative sm:col-span-5">
                    <LiveMicroPreview
                      simulationKind={lab.simulationKind}
                      domain={lab.domains[0]}
                      previewMediaUrl={lab.previewMediaUrl}
                      previewMediaKind={lab.previewMediaKind}
                      locked={!status.unlocked}
                      className="h-40 w-full sm:h-full"
                    />
                    {!status.unlocked && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0A0B0E]/68 px-3 text-center">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4A359]/40 bg-[#13151A] text-[#D4A359]">
                          <Lock className="h-4 w-4" />
                        </div>
                        <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4A359]">
                          Locked Exhibit
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-col justify-between p-4 sm:col-span-7">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: status.unlocked ? mineral.hex : '#5A6070' }}
                          />
                          {lab.courseCode ?? 'LAB'} · {mineral.domainLabel}
                        </span>
                        <span className="tabular-nums text-[#D4A359]">
                          +{lab.xpReward} XP
                        </span>
                      </div>

                      <h3
                        className={`mt-2 font-display text-xl font-medium leading-snug ${
                          status.unlocked ? 'text-[#F2F0EB]' : 'text-[#B6BAC5]'
                        }`}
                      >
                        {lab.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#8A8F9D]">
                        {lab.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/6 pt-3">
                      {!status.unlocked ? (
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-mono text-[10px] text-[#D4A359]">
                            Locked · {status.shortReason}
                          </p>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-[11px] text-[#8A8F9D]">
                          {isCompleted ? (
                            <span className="inline-flex items-center gap-1 text-[#2E8B7A]">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Mastered
                            </span>
                          ) : (
                            <span>{teacher?.name ?? 'National Fellow'}</span>
                          )}
                          <span>·</span>
                          <span className="font-mono">{lab.durationMinutes}m</span>
                        </div>
                      )}

                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-md px-3 py-1.5 text-xs font-semibold ${
                          status.unlocked
                            ? 'btn-ceramic text-[#F2F0EB] group-hover:border-white/30'
                            : 'btn-brass'
                        }`}
                      >
                        {status.unlocked ? (
                          <>
                            Launch
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            <Lock className="h-3 w-3" />
                            Unlock
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          3. SPARKS — 9:16 VERTICAL MONOLITH STRIP (TikTok / Reels Inspired)
         ═══════════════════════════════════════════════════════════════════ */}
      <section aria-label="Sparks 60-second visual concepts" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/8 pb-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F9D]">
              Exhibition Hall 02 · 60-Second Visual Concepts
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-[#F2F0EB] sm:text-3xl">
              Sparks — Rapid Concept Monoliths
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenSpark(0)}
            className="btn-ceramic inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-[#F2F0EB]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4A359]" />
            Open Vertical Player
          </button>
        </div>

        <div className="no-scrollbar flex gap-3.5 overflow-x-auto pb-2">
          {SPARK_ITEMS.map((spark: SparkItem, idx: number) => {
            const mineral = DOMAIN_MINERALS[spark.domain] ?? DOMAIN_MINERALS.systems;
            return (
              <button
                key={spark.id}
                type="button"
                onMouseEnter={() => onAmbientDomainChange(spark.domain)}
                onClick={() => onOpenSpark(idx)}
                className="ceramic-interactive group relative aspect-[9/16] w-[198px] shrink-0 overflow-hidden rounded-xl text-left sm:w-[210px]"
              >
                <ExhibitArtwork
                  variant={spark.artworkVariant}
                  title={spark.title}
                  className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(10,11,14,0.68) 0%, rgba(10,11,14,0.16) 40%, rgba(10,11,14,0.94) 84%, #0A0B0E 100%)',
                  }}
                />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: mineral.hex }}
                  />
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] tabular-nums text-[#F2F0EB]/85">
                    <Clock className="h-2.5 w-2.5" />
                    {spark.durationSeconds}s
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 space-y-1.5 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4A359]">
                    {mineral.mineralName} · {spark.viewsLabel}
                  </p>
                  <h3 className="font-display text-lg font-medium leading-tight text-[#F2F0EB]">
                    {spark.title}
                  </h3>
                  <p className="line-clamp-2 text-[11px] leading-relaxed text-[#B6BAC5]">
                    {spark.hook}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          4. PODCASTS & AUDIO BRIEFINGS — Tactile Dark Ceramic Decks
         ═══════════════════════════════════════════════════════════════════ */}
      <section aria-label="Podcasts and Audio Briefings" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/8 pb-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F9D]">
              Exhibition Hall 03 · Listening Decks
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-[#F2F0EB] sm:text-3xl">
              Podcasts & Audio Briefings
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8A8F9D]">
            <Headphones className="h-3.5 w-3.5 text-[#D4A359]" />
            Play inline while exploring exhibits
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
          {PODCAST_EPISODES.map((ep) => {
            const isActive = activePodcastId === ep.id;
            const isPlaying = isActive && podcastPlaying;
            const teacher = teacherMap.get(ep.teacherId);
            const mineral = DOMAIN_MINERALS[ep.domain] ?? DOMAIN_MINERALS.systems;
            const progressRatio = isActive
              ? Math.min(1, podcastProgressSec / ep.durationSeconds)
              : 0;

            return (
              <div
                key={ep.id}
                onMouseEnter={() => onAmbientDomainChange(ep.domain)}
                className={`rounded-xl p-4 transition-all ${
                  isActive ? 'ceramic-elevated' : 'ceramic-card hover:bg-[#171A21]'
                }`}
                style={{
                  borderColor: isActive ? mineral.softBorder : undefined,
                }}
              >
                <div className="flex items-start gap-4">
                  {/* Tactile Hardware Play/Pause Switch */}
                  <button
                    type="button"
                    onClick={() => onTogglePodcast(ep)}
                    aria-label={isPlaying ? `Pause ${ep.title}` : `Play ${ep.title}`}
                    className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all ${
                      isPlaying
                        ? 'border-[#D4A359]/60 bg-[#D4A359]/18 text-[#D4A359]'
                        : 'border-white/14 bg-[#0D0F13] text-[#F2F0EB] hover:border-white/28'
                    }`}
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="h-4 w-4 translate-x-0.5 fill-current" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                      <span>
                        {ep.episodeCode} · {teacher?.name ?? 'Fellowship Audio'}
                      </span>
                      <span className="tabular-nums text-[#F2F0EB]">
                        {isActive
                          ? `${formatTimer(podcastProgressSec)} / ${ep.durationLabel}`
                          : ep.durationLabel}
                      </span>
                    </div>

                    <h3 className="mt-1 font-display text-lg font-medium leading-snug text-[#F2F0EB]">
                      {ep.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-[#8A8F9D]">
                      {ep.subtitle}
                    </p>

                    {/* Live Animated Waveform Bar */}
                    <div className="mt-3 flex h-7 items-center gap-[3px]">
                      {ep.waveform.map((heightPct, i) => {
                        const barRatio = i / ep.waveform.length;
                        const filled = isActive && barRatio <= progressRatio;
                        return (
                          <span
                            key={i}
                            className={`flex-1 rounded-full transition-colors ${
                              isPlaying ? 'waveform-bar-active' : ''
                            }`}
                            style={{
                              height: `${Math.max(22, heightPct)}%`,
                              backgroundColor: filled
                                ? '#D4A359'
                                : isPlaying
                                  ? mineral.hex
                                  : 'rgba(255,255,255,0.16)',
                              animationDelay: `${(i % 6) * 110}ms`,
                            }}
                          />
                        );
                      })}
                    </div>

                    {isActive && (
                      <div className="mt-2.5 flex items-center gap-2 text-[11px] text-[#B6BAC5]">
                        <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#D4A359]" />
                        <p className="line-clamp-1 italic">“{ep.transcriptSnippet}”</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          5. DEEP VIDEO SERIES & COURSES — Editorial 16:9 Cinema Tiles
         ═══════════════════════════════════════════════════════════════════ */}
      <section aria-label="Deep Video Series and Courses" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/8 pb-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F9D]">
              Exhibition Hall 04 · Long-Form Cinema & Seminars
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-[#F2F0EB] sm:text-3xl">
              Deep Video Series & Courses
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[#8A8F9D]">
            Hover any frame for utility briefing
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {cinemaCourses.map((course) => {
            const status = getUnlockStatus(course);
            const mineral = DOMAIN_MINERALS[course.domains[0]] ?? DOMAIN_MINERALS.systems;
            const teacher = teacherMap.get(course.teacherId);
            const isCompleted = completedSet.has(course.id);

            return (
              <article
                key={course.id}
                onMouseEnter={() => onAmbientDomainChange(course.domains[0])}
                onClick={() => handleExhibitClick(course)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleExhibitClick(course);
                  }
                }}
                className={`group cursor-pointer overflow-hidden rounded-xl ${
                  status.unlocked
                    ? 'ceramic-interactive'
                    : 'ceramic-recessed hover:border-white/15'
                }`}
              >
                {/* 16:9 Cinema Frame with Smooth Hover Kinetic Utility Overlay */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#0A0B0E]">
                  {course.previewMediaUrl && course.previewMediaKind === 'video' ? (
                    <video
                      src={course.previewMediaUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className={`h-full w-full object-cover ${!status.unlocked ? 'opacity-35 grayscale' : ''}`}
                    />
                  ) : course.previewMediaUrl && course.previewMediaKind === 'gif' ? (
                    <img
                      src={course.previewMediaUrl}
                      alt={course.title}
                      className={`h-full w-full object-cover ${!status.unlocked ? 'opacity-35 grayscale' : ''}`}
                    />
                  ) : (
                    <ExhibitArtwork
                      variant={course.artworkVariant}
                      title={course.title}
                      className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                        !status.unlocked ? 'opacity-35 grayscale' : ''
                      }`}
                    />
                  )}

                  {/* Locked Sigil Overlay */}
                  {!status.unlocked ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0A0B0E]/68 px-4 text-center">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4A359]/40 bg-[#13151A] text-[#D4A359]">
                        <Lock className="h-4 w-4" />
                      </div>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4A359]">
                        Locked · {status.shortReason}
                      </p>
                    </div>
                  ) : (
                    /* Smooth Kinetic Preview & Utility Overlay on Hover */
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0A0B0E] via-[#0A0B0E]/75 to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#D4A359]">
                        What This Is For
                      </p>
                      <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-[#F2F0EB]">
                        {course.utilityStatement}
                      </p>
                    </div>
                  )}

                  {/* Corner Timecode */}
                  <div className="absolute right-2.5 top-2.5 rounded bg-[#0A0B0E]/85 px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-[#F2F0EB]">
                    {course.durationMinutes}m
                  </div>
                </div>

                {/* Metadata Footer */}
                <div className="space-y-2 p-4">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.13em] text-[#8A8F9D]">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: status.unlocked ? mineral.hex : '#5A6070' }}
                      />
                      {course.courseCode ?? 'SEMINAR'} · {course.credits ?? 3} CR
                    </span>
                    <span className="text-[#D4A359]">
                      {isCompleted ? 'Mastered' : `+${course.xpReward} XP`}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-xl font-medium leading-snug ${
                      status.unlocked ? 'text-[#F2F0EB]' : 'text-[#B6BAC5]'
                    }`}
                  >
                    {course.title}
                  </h3>

                  <div className="flex items-center justify-between pt-1 text-[11px] text-[#8A8F9D]">
                    <span className="truncate">
                      {teacher?.name ?? 'National Fellow'}
                      {teacher ? ` · ${teacher.masteryRate.toFixed(1)}%` : ''}
                    </span>
                    <span className="font-mono text-[10px] text-[#F2F0EB]/80">
                      {status.unlocked ? 'Open →' : 'Quest →'}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
