import React from 'react';
import { Clock, Headphones, Pause, Play, Sparkles } from 'lucide-react';
import { ExhibitArtwork } from '../ExhibitArtwork';
import {
  DOMAIN_MINERALS,
  PODCAST_EPISODES,
  SPARK_ITEMS,
} from '../../data/storefrontMedia';
import type { DomainId, PodcastEpisode, TeacherProfile } from '../../types';

interface SparksViewProps {
  teachers: TeacherProfile[];
  onOpenSpark: (index: number) => void;
  onAmbientDomainChange: (domain: DomainId) => void;
  activePodcastId: string | null;
  podcastPlaying: boolean;
  onTogglePodcast: (episode: PodcastEpisode) => void;
}

/**
 * Dedicated top-nav "Sparks" destination: 9:16 visual concept monoliths,
 * 60-second pulse checks, and tactile audio bites.
 */
export const SparksView: React.FC<SparksViewProps> = ({
  teachers,
  onOpenSpark,
  onAmbientDomainChange,
  activePodcastId,
  podcastPlaying,
  onTogglePodcast,
}) => {
  return (
    <div className="space-y-10 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/8 pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4A359]">
            Quick-Hit Inquiry · 60-Second Concepts & Audio Bites
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-[#F2F0EB] sm:text-4xl">
            Sparks & Field Briefings
          </h1>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#8A8F9D]">
            One resonant question per minute. Select any vertical monolith to enter the keyboard-navigable Spark Player and test your intuition for +15 XP.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenSpark(0)}
          className="btn-institutional inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Launch Vertical Feed
        </button>
      </div>

      {/* 9:16 Vertical Monolith Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {SPARK_ITEMS.map((spark, idx) => {
          const mineral = DOMAIN_MINERALS[spark.domain] ?? DOMAIN_MINERALS.systems;
          const teacher = teachers.find((t) => t.id === spark.teacherId);
          return (
            <button
              key={spark.id}
              type="button"
              onMouseEnter={() => onAmbientDomainChange(spark.domain)}
              onClick={() => onOpenSpark(idx)}
              className="ceramic-interactive group relative aspect-[9/16] w-full overflow-hidden rounded-xl text-left"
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
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#D4A359]">
                  {teacher?.name ?? mineral.mineralName}
                </p>
                <h2 className="font-display text-lg font-medium leading-tight text-[#F2F0EB]">
                  {spark.title}
                </h2>
                <p className="line-clamp-2 text-[11px] leading-relaxed text-[#B6BAC5]">
                  {spark.hook}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Audio Bites Shelf */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/8 pb-3">
          <div className="flex items-center gap-2">
            <Headphones className="h-4 w-4 text-[#D4A359]" />
            <h2 className="font-display text-2xl font-medium text-[#F2F0EB]">
              Audio Field Briefings
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
            {PODCAST_EPISODES.length} Recordings
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {PODCAST_EPISODES.map((ep) => {
            const isPlaying = activePodcastId === ep.id && podcastPlaying;
            const teacher = teachers.find((t) => t.id === ep.teacherId);
            const mineral = DOMAIN_MINERALS[ep.domain] ?? DOMAIN_MINERALS.systems;
            return (
              <div
                key={ep.id}
                onMouseEnter={() => onAmbientDomainChange(ep.domain)}
                className="ceramic-card flex items-center gap-4 rounded-xl p-4"
              >
                <button
                  type="button"
                  onClick={() => onTogglePodcast(ep)}
                  aria-label={isPlaying ? `Pause ${ep.title}` : `Play ${ep.title}`}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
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
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#8A8F9D]">
                    <span>
                      {ep.episodeCode} · {teacher?.name ?? 'Fellow'}
                    </span>
                    <span>{ep.durationLabel}</span>
                  </div>
                  <h3 className="mt-0.5 truncate text-sm font-medium text-[#F2F0EB]">
                    {ep.title}
                  </h3>
                  <div className="mt-2 flex h-4 items-center gap-[2px]">
                    {ep.waveform.slice(0, 20).map((h, i) => (
                      <span
                        key={i}
                        className={`flex-1 rounded-full ${isPlaying ? 'waveform-bar-active' : ''}`}
                        style={{
                          height: `${Math.max(25, h)}%`,
                          backgroundColor: isPlaying ? mineral.hex : 'rgba(255,255,255,0.16)',
                          animationDelay: `${(i % 5) * 110}ms`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
