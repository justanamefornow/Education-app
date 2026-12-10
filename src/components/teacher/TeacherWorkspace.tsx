import React, { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Film,
  Lock,
  Plus,
  Send,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  Upload,
  X,
} from 'lucide-react';
import { DOMAINS, MISSIONS } from '../../data/seedData';
import { DOMAIN_MINERALS } from '../../data/storefrontMedia';
import { calculateTeacherImpactScore, validateModuleDraft } from '../../lib/progression';
import type {
  ContentType,
  DiagnosticCase,
  DomainId,
  LessonModule,
  MediaFormat,
  MissionId,
  NewModuleDraft,
  SimulationKind,
  SpotTestRecord,
  TeacherProfile,
  TeacherTab,
} from '../../types';

interface TeacherWorkspaceProps {
  teacher: TeacherProfile;
  lessons: LessonModule[];
  diagnosticCases: DiagnosticCase[];
  spotTestHistory: SpotTestRecord[];
  onPublishModule: (draft: NewModuleDraft) => void;
  onUpdateDiagnosticCase: (
    caseId: string,
    status: DiagnosticCase['status'],
    note?: string
  ) => void;
  onTriggerSampleSpotTest: (lesson: LessonModule) => void;
}

const INITIAL_DRAFT: NewModuleDraft = {
  title: '',
  subtitle: '',
  contentType: 'Interactive Simulation',
  mediaFormat: 'Playable Lab',
  missionId: 'urban-pollution',
  domains: ['systems', 'economics'],
  durationMinutes: 14,
  utilityStatement: '',
  simulationKind: 'pollution',
  spotQuestionPrompt: '',
  spotOptions: ['', '', '', ''],
  spotCorrectIndex: 0,
  spotExplanation: '',
  prerequisiteLessonId: '',
  requiredXp: undefined,
  previewMediaUrl: undefined,
  previewMediaKind: undefined,
};

const FORMAT_OPTIONS: { format: MediaFormat; contentType: ContentType; desc: string }[] = [
  { format: 'Playable Lab', contentType: 'Interactive Simulation', desc: 'Interactive simulation on The Floor' },
  { format: 'Cinema Video', contentType: 'Video Lesson', desc: '16:9 editorial cinema course' },
  { format: '60s Spark', contentType: 'Video Lesson', desc: '9:16 vertical rapid concept' },
  { format: 'Podcast', contentType: 'Video Lesson', desc: 'Tactile audio briefing deck' },
];

export const TeacherWorkspace: React.FC<TeacherWorkspaceProps> = ({
  teacher,
  lessons,
  diagnosticCases,
  spotTestHistory,
  onPublishModule,
  onUpdateDiagnosticCase,
  onTriggerSampleSpotTest,
}) => {
  const [activeTab, setActiveTab] = useState<TeacherTab>('studio');
  const [draft, setDraft] = useState<NewModuleDraft>(INITIAL_DRAFT);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [publishNotice, setPublishNotice] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const myLessons = useMemo(
    () => lessons.filter((l) => l.teacherId === teacher.id),
    [lessons, teacher.id]
  );

  const impactScore = calculateTeacherImpactScore(teacher);

  const toggleDomain = (domainId: DomainId) => {
    setDraft((prev) => {
      const exists = prev.domains.includes(domainId);
      const next = exists
        ? prev.domains.filter((d) => d !== domainId)
        : [...prev.domains, domainId];
      return { ...prev, domains: next };
    });
  };

  const handleSelectFormat = (opt: (typeof FORMAT_OPTIONS)[number]) => {
    setDraft((prev) => ({
      ...prev,
      mediaFormat: opt.format,
      contentType: opt.contentType,
    }));
  };

  const handlePreviewFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    let kind: 'gif' | 'video' | 'audio' = 'video';
    if (file.type.startsWith('image/')) kind = 'gif';
    else if (file.type.startsWith('audio/')) kind = 'audio';
    setUploadedFileName(file.name);
    setDraft((prev) => ({
      ...prev,
      previewMediaUrl: objectUrl,
      previewMediaKind: kind,
    }));
  };

  const handleClearPreview = () => {
    setUploadedFileName(null);
    setDraft((prev) => ({
      ...prev,
      previewMediaUrl: undefined,
      previewMediaKind: undefined,
    }));
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateModuleDraft(draft);
    if (!result.valid) {
      setValidationErrors(result.errors);
      setPublishNotice(null);
      return;
    }
    setValidationErrors({});
    onPublishModule(draft);
    setPublishNotice(
      `Published "${draft.title}" (${draft.mediaFormat ?? draft.contentType}) live to the national Student Exhibits storefront.`
    );
    setDraft(INITIAL_DRAFT);
    setUploadedFileName(null);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Studio Header */}
      <section className="ceramic-elevated rounded-2xl p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4A359]/45 bg-[#0D0F13] font-mono text-sm font-semibold text-[#D4A359]">
              {teacher.avatarInitials}
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4A359]">
                Creator Studio & Learning Guardian Hub
              </p>
              <h1 className="mt-0.5 font-display text-3xl font-medium text-[#F2F0EB]">
                {teacher.name}
              </h1>
              <p className="mt-0.5 text-xs text-[#8A8F9D]">
                {teacher.credentials} · {teacher.city} · National Impact Score{' '}
                <span className="font-mono text-[#F2F0EB]">{impactScore}/100</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 lg:w-[340px]">
            <div className="ceramic-recessed rounded-xl p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                Mastery Rate
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#D4A359]">
                {teacher.masteryRate.toFixed(1)}%
              </p>
            </div>
            <div className="ceramic-recessed rounded-xl p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                Audits
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#F2F0EB]">
                {teacher.spotTestSamples}
              </p>
            </div>
            <div className="ceramic-recessed rounded-xl p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                Reach
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#F2F0EB]">
                {(teacher.studentViews / 1000).toFixed(1)}k
              </p>
            </div>
          </div>
        </div>

        {/* Compact Studio Mode Switcher */}
        <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-white/8 pt-4">
          {(
            [
              { id: 'studio', label: 'Creator Studio', icon: Plus },
              { id: 'analytics', label: 'Mastery Telemetry', icon: BarChart3 },
              {
                id: 'guardian',
                label: `Learning Guardian (${diagnosticCases.filter((c) => c.status !== 'Resolved').length})`,
                icon: Stethoscope,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'btn-institutional'
                    : 'btn-ceramic text-[#8A8F9D] hover:text-[#F2F0EB]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 1: CREATOR STUDIO (Motion Preview Uploader + Format + Gate)
         ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'studio' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <form
            onSubmit={handlePublish}
            className="ceramic-card space-y-5 rounded-2xl p-6 lg:col-span-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4A359]">
                  Exhibit Publishing Bench
                </p>
                <h2 className="mt-0.5 font-display text-2xl font-medium text-[#F2F0EB]">
                  Compose National Exhibit
                </h2>
              </div>
              <span className="font-mono text-[10px] text-[#8A8F9D]">
                Utility Gate & Spot-Test Bank Enforced
              </span>
            </div>

            {publishNotice && (
              <div className="flex items-center gap-2 rounded-xl border border-[#2E8B7A]/45 bg-[#2E8B7A]/12 px-4 py-3 text-xs text-[#F2F0EB]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2E8B7A]" />
                {publishNotice}
              </div>
            )}

            {/* Format Type Selector */}
            <div className="space-y-2">
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
                01 · Storefront Format Type
              </label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {FORMAT_OPTIONS.map((opt) => {
                  const selected = draft.mediaFormat === opt.format;
                  return (
                    <button
                      key={opt.format}
                      type="button"
                      onClick={() => handleSelectFormat(opt)}
                      className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${
                        selected
                          ? 'border-[#D4A359] bg-[#D4A359]/12 text-[#F2F0EB]'
                          : 'border-white/10 bg-[#0D0F13] text-[#8A8F9D] hover:border-white/22 hover:text-[#F2F0EB]'
                      }`}
                    >
                      <p className="text-xs font-semibold">{opt.format}</p>
                      <p className="mt-0.5 text-[10px] opacity-75">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Title & Subtitle */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                  Exhibit Title
                </label>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  placeholder="e.g., Coastal Desalination Energy Trade-Offs"
                  className="w-full rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB] focus:border-[#D4A359] focus:outline-none"
                />
                {validationErrors.title && (
                  <p className="mt-1 text-[11px] text-[#C4633E]">{validationErrors.title}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                  Subtitle / Hook
                </label>
                <input
                  type="text"
                  value={draft.subtitle}
                  onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                  placeholder="One crisp sentence framing the core inquiry"
                  className="w-full rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB] focus:border-[#D4A359] focus:outline-none"
                />
              </div>
            </div>

            {/* Motion Preview Uploader (GIF, WebM/MP4, or Audio Clip) */}
            <div className="ceramic-recessed space-y-3 rounded-xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Film className="h-4 w-4 text-[#D4A359]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F2F0EB]">
                      02 · Motion Preview Uploader
                    </p>
                    <p className="text-[11px] text-[#8A8F9D]">
                      Attach a looping GIF, WebM/MP4 hover reel, or Audio Podcast clip for live storefront playback.
                    </p>
                  </div>
                </div>
                <label className="btn-ceramic inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-[#F2F0EB]">
                  <Upload className="h-3.5 w-3.5 text-[#D4A359]" />
                  Choose Media File
                  <input
                    type="file"
                    accept="image/gif,video/webm,video/mp4,audio/*"
                    onChange={handlePreviewFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {draft.previewMediaUrl && (
                <div className="relative overflow-hidden rounded-lg border border-white/12 bg-[#0A0B0E] p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[10px] text-[#D4A359]">
                      Live Preview · {uploadedFileName} ({draft.previewMediaKind?.toUpperCase()})
                    </span>
                    <button
                      type="button"
                      onClick={handleClearPreview}
                      className="inline-flex items-center gap-1 text-[11px] text-[#8A8F9D] hover:text-[#F2F0EB]"
                    >
                      <X className="h-3 w-3" />
                      Remove
                    </button>
                  </div>
                  {draft.previewMediaKind === 'video' && (
                    <video
                      src={draft.previewMediaUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="max-h-48 w-full rounded object-cover"
                    />
                  )}
                  {draft.previewMediaKind === 'gif' && (
                    <img
                      src={draft.previewMediaUrl}
                      alt="Uploaded motion preview"
                      className="max-h-48 w-full rounded object-cover"
                    />
                  )}
                  {draft.previewMediaKind === 'audio' && (
                    <audio
                      src={draft.previewMediaUrl}
                      controls
                      className="w-full"
                    />
                  )}
                </div>
              )}
            </div>

            {/* Mission, Simulation Engine & Domains */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                  Real-World Mission
                </label>
                <select
                  value={draft.missionId}
                  onChange={(e) =>
                    setDraft({ ...draft, missionId: e.target.value as MissionId })
                  }
                  className="w-full rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB]"
                >
                  {MISSIONS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                  Simulation Engine
                </label>
                <select
                  value={draft.simulationKind}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      simulationKind: e.target.value as SimulationKind,
                    })
                  }
                  className="w-full rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB]"
                >
                  <option value="pollution">Watershed & Carbon Basin</option>
                  <option value="mars-rover">Mars Entry & Kinematics</option>
                  <option value="public-budget">National Budget Equilibrium</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                  Duration (min)
                </label>
                <input
                  type="number"
                  min={3}
                  max={60}
                  value={draft.durationMinutes}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      durationMinutes: Number(e.target.value) || 10,
                    })
                  }
                  className="w-full rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 font-mono text-xs text-[#F2F0EB]"
                />
              </div>
            </div>

            {/* Domain Mineral Tags */}
            <div>
              <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                Linked Domains
              </label>
              <div className="flex flex-wrap gap-2">
                {Object.values(DOMAINS).map((domain) => {
                  const selected = draft.domains.includes(domain.id);
                  const mineral = DOMAIN_MINERALS[domain.id];
                  return (
                    <button
                      key={domain.id}
                      type="button"
                      onClick={() => toggleDomain(domain.id)}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition-colors ${
                        selected
                          ? 'border-white/25 bg-[#1B1E26] text-[#F2F0EB]'
                          : 'border-white/8 bg-[#0D0F13] text-[#8A8F9D] hover:text-[#F2F0EB]'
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
            </div>

            {/* Optional Prerequisite Lock & XP Threshold */}
            <div className="ceramic-recessed grid grid-cols-1 gap-3.5 rounded-xl p-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4A359]">
                  <Lock className="h-3 w-3" />
                  Optional Prerequisite Lock
                </label>
                <select
                  value={draft.prerequisiteLessonId ?? ''}
                  onChange={(e) =>
                    setDraft({ ...draft, prerequisiteLessonId: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/12 bg-[#13151A] px-3 py-2 text-xs text-[#F2F0EB]"
                >
                  <option value="">Open Access (No Lock)</option>
                  {lessons.map((l) => (
                    <option key={l.id} value={l.id}>
                      Require: {l.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                  Optional XP Gate (e.g. 2400)
                </label>
                <input
                  type="number"
                  min={0}
                  step={50}
                  value={draft.requiredXp ?? ''}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      requiredXp: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  placeholder="Leave blank for none"
                  className="w-full rounded-lg border border-white/12 bg-[#13151A] px-3 py-2 font-mono text-xs text-[#F2F0EB]"
                />
              </div>
            </div>

            {/* Mandatory Real-World Utility Gate */}
            <div className="rounded-xl border border-[#D4A359]/35 bg-[#0D0F13] p-4">
              <div className="flex items-center justify-between">
                <label className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4A359]">
                  03 · Mandatory “What Is This For?” Utility Gate
                </label>
                <span className="font-mono text-[10px] text-[#8A8F9D]">
                  Min 25 chars
                </span>
              </div>
              <textarea
                rows={3}
                value={draft.utilityStatement}
                onChange={(e) =>
                  setDraft({ ...draft, utilityStatement: e.target.value })
                }
                placeholder="Explain concretely how this helps a learner see, decide, or build something meaningful in real life..."
                className="mt-2 w-full rounded-lg border border-white/12 bg-[#13151A] px-3 py-2 text-xs leading-relaxed text-[#F2F0EB] focus:border-[#D4A359] focus:outline-none"
              />
              {validationErrors.utilityStatement && (
                <p className="mt-1.5 flex items-center gap-1 text-[11px] text-[#C4633E]">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  {validationErrors.utilityStatement}
                </p>
              )}
            </div>

            {/* Spot-Test Question Bank Gate */}
            <div className="space-y-3 rounded-xl border border-white/10 bg-[#0D0F13] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
                04 · Spot-Test Verification Question
              </p>
              <input
                type="text"
                value={draft.spotQuestionPrompt}
                onChange={(e) =>
                  setDraft({ ...draft, spotQuestionPrompt: e.target.value })
                }
                placeholder="Write a conceptual application question (not rote trivia)..."
                className="w-full rounded-lg border border-white/12 bg-[#13151A] px-3 py-2 text-xs text-[#F2F0EB]"
              />
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {draft.spotOptions.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="spotCorrect"
                      checked={draft.spotCorrectIndex === idx}
                      onChange={() => setDraft({ ...draft, spotCorrectIndex: idx })}
                      aria-label={`Mark option ${idx + 1} as correct`}
                      className="accent-[#D4A359]"
                    />
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const next = [...draft.spotOptions] as [
                          string,
                          string,
                          string,
                          string,
                        ];
                        next[idx] = e.target.value;
                        setDraft({ ...draft, spotOptions: next });
                      }}
                      placeholder={`Option ${idx + 1}`}
                      className="w-full rounded-md border border-white/10 bg-[#13151A] px-2.5 py-1.5 text-xs text-[#F2F0EB]"
                    />
                  </div>
                ))}
              </div>
              <input
                type="text"
                value={draft.spotExplanation}
                onChange={(e) =>
                  setDraft({ ...draft, spotExplanation: e.target.value })
                }
                placeholder="Brief conceptual explanation shown after verification..."
                className="w-full rounded-lg border border-white/12 bg-[#13151A] px-3 py-2 text-xs text-[#F2F0EB]"
              />
              {validationErrors.spotQuestion && (
                <p className="text-[11px] text-[#C4633E]">{validationErrors.spotQuestion}</p>
              )}
            </div>

            <button
              type="submit"
              className="btn-institutional inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold"
            >
              <Send className="h-3.5 w-3.5" />
              Publish Exhibit to National Storefront
            </button>
          </form>

          {/* Right Rail: Published Catalog & Spot-Test Audit Trigger */}
          <aside className="space-y-4 lg:col-span-4">
            <div className="ceramic-card space-y-3 rounded-2xl p-5">
              <div className="flex items-center justify-between border-b border-white/8 pb-3">
                <h3 className="font-display text-xl font-medium text-[#F2F0EB]">
                  Your Published Exhibits ({myLessons.length})
                </h3>
                <Sparkles className="h-4 w-4 text-[#D4A359]" />
              </div>

              <div className="space-y-2.5">
                {myLessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="ceramic-recessed space-y-2 rounded-xl p-3.5"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] text-[#8A8F9D]">
                      <span>{lesson.mediaFormat ?? lesson.contentType}</span>
                      <span>{(lesson.views / 1000).toFixed(1)}k views</span>
                    </div>
                    <p className="text-sm font-medium text-[#F2F0EB]">
                      {lesson.title}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-mono text-[10px] text-[#D4A359]">
                        {lesson.gatedByPrerequisites ? 'Gated Quest' : 'Open Floor'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onTriggerSampleSpotTest(lesson)}
                        className="btn-ceramic rounded-md px-2.5 py-1 text-[11px] font-medium text-[#F2F0EB]"
                      >
                        Run Spot Audit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 2: MASTERY ANALYTICS & SPOT-TEST TELEMETRY
         ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'analytics' && (
        <section className="ceramic-card space-y-4 rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-white/8 pb-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4A359]">
                Randomised Verification Log
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-medium text-[#F2F0EB]">
                Live Spot-Test Impact Telemetry
              </h2>
            </div>
            <Activity className="h-4 w-4 text-[#2E8B7A]" />
          </div>

          {spotTestHistory.length === 0 ? (
            <p className="text-xs text-[#8A8F9D]">
              No live spot-test audits triggered in this session yet. Click “Run Spot Audit” on any exhibit in Creator Studio to simulate a randomised student verification check.
            </p>
          ) : (
            <div className="space-y-2.5">
              {spotTestHistory.map((rec) => (
                <div
                  key={rec.id}
                  className="ceramic-recessed flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3 text-xs"
                >
                  <div>
                    <p className="font-medium text-[#F2F0EB]">{rec.lessonTitle}</p>
                    <p className="font-mono text-[10px] text-[#8A8F9D]">
                      {rec.timestamp} · Sample Score: {rec.score}/{rec.total} ({rec.percent}%)
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#D4A359]">
                    Mastery {rec.previousMastery.toFixed(1)}% → {rec.newMastery.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 3: LEARNING GUARDIAN DIAGNOSTIC HUB
         ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'guardian' && (
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {diagnosticCases.map((c) => {
            const mineral = DOMAIN_MINERALS[c.domain];
            return (
              <div key={c.id} className="ceramic-card space-y-3 rounded-xl p-5">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                  <span style={{ color: mineral.hex }}>
                    {c.source} · {c.scorePercent}%
                  </span>
                  <span
                    className={
                      c.status === 'Resolved'
                        ? 'text-[#2E8B7A]'
                        : 'text-[#D4A359]'
                    }
                  >
                    {c.status}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium text-[#F2F0EB]">
                    {c.studentName} — {c.lessonTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#B6BAC5]">
                    Concept Gap: {c.conceptGap}
                  </p>
                </div>
                <input
                  type="text"
                  value={noteDrafts[c.id] ?? c.teacherNote ?? ''}
                  onChange={(e) =>
                    setNoteDrafts((prev) => ({ ...prev, [c.id]: e.target.value }))
                  }
                  placeholder="Add hands-on bench intervention note..."
                  className="w-full rounded-lg border border-white/10 bg-[#0D0F13] px-3 py-1.5 text-xs text-[#F2F0EB]"
                />
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateDiagnosticCase(
                        c.id,
                        'Lab Scheduled',
                        noteDrafts[c.id] ?? c.teacherNote
                      )
                    }
                    className="btn-ceramic rounded-md px-3 py-1.5 text-xs font-medium text-[#F2F0EB]"
                  >
                    Schedule 1:1 Bench Lab
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateDiagnosticCase(
                        c.id,
                        'Resolved',
                        noteDrafts[c.id] ?? c.teacherNote
                      )
                    }
                    className="btn-brass rounded-md px-3 py-1.5 text-xs font-semibold"
                  >
                    Mark Resolved
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
};
