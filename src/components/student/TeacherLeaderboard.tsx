import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Award, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { DOMAINS } from '../../data/seedData';
import { DOMAIN_MINERALS } from '../../data/storefrontMedia';
import { calculateTeacherImpactScore, rankTeachersByDomain } from '../../lib/progression';
import type {
  DomainId,
  LessonModule,
  SpotTestRecord,
  TeacherProfile,
} from '../../types';

interface TeacherLeaderboardProps {
  teachers: TeacherProfile[];
  lessons: LessonModule[];
  recentSpotTests: SpotTestRecord[];
  onFilterByTeacher: (teacherId: string) => void;
  onOpenLesson: (lesson: LessonModule) => void;
  onAmbientDomainChange?: (domain: DomainId) => void;
}

export const TeacherLeaderboard: React.FC<TeacherLeaderboardProps> = ({
  teachers,
  lessons,
  recentSpotTests,
  onOpenLesson,
  onAmbientDomainChange,
}) => {
  const [selectedDomain, setSelectedDomain] = useState<DomainId | 'all'>('all');

  const rankedTeachers = useMemo(
    () => rankTeachersByDomain(teachers, selectedDomain),
    [teachers, selectedDomain]
  );

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/8 pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4A359]">
            National Educator Fellows · Verified by Randomised Spot-Tests
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-[#F2F0EB] sm:text-4xl">
            Creators & Mastery Rankings
          </h1>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#8A8F9D]">
            Educators rise by verified student comprehension—never clickbait watch-time. Randomised spot-test retention audits continuously calibrate every fellow’s mastery score.
          </p>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#B6BAC5]">
          <ShieldCheck className="h-4 w-4 text-[#D4A359]" />
          <span>{teachers.length} National Fellows Active</span>
        </div>
      </div>

      {/* Domain Filter Strip */}
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSelectedDomain('all')}
          className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium ${
            selectedDomain === 'all'
              ? 'btn-institutional'
              : 'btn-ceramic text-[#8A8F9D] hover:text-[#F2F0EB]'
          }`}
        >
          All Domains
        </button>
        {Object.values(DOMAINS).map((domain) => {
          const mineral = DOMAIN_MINERALS[domain.id];
          const active = selectedDomain === domain.id;
          return (
            <button
              key={domain.id}
              type="button"
              onClick={() => {
                setSelectedDomain(domain.id);
                onAmbientDomainChange?.(domain.id);
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
                active
                  ? 'btn-institutional'
                  : 'btn-ceramic text-[#8A8F9D] hover:text-[#F2F0EB]'
              }`}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: mineral.hex }}
              />
              {domain.shortName}
            </button>
          );
        })}
      </div>

      {/* Ranked Fellows Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {rankedTeachers.map((teacher, idx) => {
          const mineral =
            DOMAIN_MINERALS[teacher.primaryDomain] ?? DOMAIN_MINERALS.systems;
          const impact = calculateTeacherImpactScore(teacher);
          const teacherLessons = lessons.filter((l) => l.teacherId === teacher.id);

          return (
            <article
              key={teacher.id}
              onMouseEnter={() => onAmbientDomainChange?.(teacher.primaryDomain)}
              className="ceramic-interactive rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4A359]/45 bg-[#0D0F13] font-mono text-sm font-semibold text-[#D4A359]">
                    {teacher.avatarInitials}
                    <span className="absolute -left-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-[#13151A] font-mono text-[10px] text-[#F2F0EB]">
                      {idx + 1}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                      <span style={{ color: mineral.hex }}>{mineral.domainLabel}</span>
                      <span>·</span>
                      <span>{teacher.city}</span>
                    </div>
                    <h2 className="mt-0.5 font-display text-2xl font-medium text-[#F2F0EB]">
                      {teacher.name}
                    </h2>
                    <p className="text-xs text-[#8A8F9D]">{teacher.credentials}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-mono text-xl font-semibold tabular-nums text-[#D4A359]">
                    {teacher.masteryRate.toFixed(1)}%
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A8F9D]">
                    Verified Mastery
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#B6BAC5]">
                {teacher.bio}
              </p>

              {/* Compact Telemetry Row */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="ceramic-recessed rounded-lg p-2.5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8A8F9D]">
                    Spot Audits
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-[#F2F0EB]">
                    {teacher.spotTestSamples}
                  </p>
                </div>
                <div className="ceramic-recessed rounded-lg p-2.5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8A8F9D]">
                    Impact Score
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-[#F2F0EB]">
                    {impact}/100
                  </p>
                </div>
                <div className="ceramic-recessed rounded-lg p-2.5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8A8F9D]">
                    Guardian Rating
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-[#D4A359]">
                    {teacher.guardianHelpfulness.toFixed(1)} / 5.0
                  </p>
                </div>
              </div>

              {/* Signature Exhibits */}
              {teacherLessons.length > 0 && (
                <div className="mt-4 space-y-1.5 border-t border-white/8 pt-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                    Signature Exhibits ({teacherLessons.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {teacherLessons.slice(0, 2).map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => onOpenLesson(l)}
                        className="btn-ceramic inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] text-[#F2F0EB]"
                      >
                        <span className="max-w-[200px] truncate">{l.title}</span>
                        <ArrowUpRight className="h-3 w-3 text-[#D4A359]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Live Spot-Test Ledger */}
      {recentSpotTests.length > 0 && (
        <section className="ceramic-card space-y-3 rounded-2xl p-5">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4A359]">
            <TrendingUp className="h-3.5 w-3.5" />
            Recent Live Spot-Test Recalibrations
          </div>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {recentSpotTests.map((rec) => (
              <div
                key={rec.id}
                className="ceramic-recessed flex items-center justify-between rounded-lg px-3.5 py-2.5 text-xs"
              >
                <span className="truncate text-[#F2F0EB]">{rec.lessonTitle}</span>
                <span className="shrink-0 font-mono text-[11px] text-[#D4A359]">
                  {rec.previousMastery.toFixed(1)}% → {rec.newMastery.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
