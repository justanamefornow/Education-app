import React, { useState } from 'react';
import {
  Award,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Edit3,
  FileText,
  FlaskConical,
  FolderKanban,
  Printer,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { DOMAINS, FOUNDATIONAL_EXAMS, MISSIONS, type FoundationalExam } from '../../data/seedData';
import { DOMAIN_MINERALS } from '../../data/storefrontMedia';
import { getLevelInfo, getTotalXp } from '../../lib/progression';
import type {
  DomainId,
  LabChallenge,
  LessonModule,
  MissionId,
  PeerSubmission,
  PortfolioItem,
  StudentProfile,
} from '../../types';

interface DigitalLanyardProps {
  student: StudentProfile;
  lessons: LessonModule[];
  labs: LabChallenge[];
  portfolio: PortfolioItem[];
  peerSubmissions: PeerSubmission[];
  onUpdateBio: (headline: string, biography: string) => void;
  onPassExam: (exam: FoundationalExam, scorePercent: number) => void;
  onToggleLabJoin: (labId: string) => void;
  onToggleLabMilestone: (labId: string, milestoneId: string) => void;
  onAddPortfolioItem: (
    item: Omit<PortfolioItem, 'id' | 'createdAt' | 'peerEndorsements'>
  ) => void;
  onSubmitPeerReview: (
    submissionId: string,
    scores: { utility: number; synthesis: number; craft: number },
    feedback: string
  ) => void;
}

type DossierTab = 'dossier' | 'cv' | 'exams' | 'labs' | 'portfolio' | 'peer';

export const DigitalLanyard: React.FC<DigitalLanyardProps> = ({
  student,
  lessons,
  labs,
  portfolio,
  peerSubmissions,
  onUpdateBio,
  onPassExam,
  onToggleLabJoin,
  onToggleLabMilestone,
  onAddPortfolioItem,
  onSubmitPeerReview,
}) => {
  const [subTab, setSubTab] = useState<DossierTab>('dossier');

  // Editable Personal Learning Biography & Headline
  const [editingBio, setEditingBio] = useState(false);
  const [draftHeadline, setDraftHeadline] = useState(
    student.headline ?? 'Interdisciplinary Systems & Civic Engineering Scholar'
  );
  const [draftBiography, setDraftBiography] = useState(
    student.biography ??
      'Building physical prototypes, testing environmental models, and mastering cross-disciplinary exhibits at Bayview Science Commons.'
  );

  // Foundational Exam state
  const [activeExam, setActiveExam] = useState<FoundationalExam | null>(null);
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [examResult, setExamResult] = useState<{
    score: number;
    passed: boolean;
  } | null>(null);

  // Portfolio upload form
  const [newTitle, setNewTitle] = useState('');
  const [newKind, setNewKind] = useState<PortfolioItem['kind']>('Physical Build');
  const [newMission, setNewMission] = useState<MissionId>('urban-pollution');
  const [newSummary, setNewSummary] = useState('');
  const [newUtility, setNewUtility] = useState('');

  // Peer review state
  const [reviewDrafts, setReviewDrafts] = useState<
    Record<string, { utility: number; synthesis: number; craft: number; feedback: string }>
  >({});

  const totalXp = getTotalXp(student.domainXp);
  const levelInfo = getLevelInfo(totalXp);
  const completedLessons = lessons.filter((l) =>
    student.completedLessonIds.includes(l.id)
  );
  const totalCredits = completedLessons.reduce((acc, l) => acc + (l.credits ?? 3), 0);

  const handleSaveBio = () => {
    onUpdateBio(draftHeadline.trim(), draftBiography.trim());
    setEditingBio(false);
  };

  const handleSubmitExam = () => {
    if (!activeExam) return;
    let correct = 0;
    activeExam.questions.forEach((q) => {
      if (examAnswers[q.id] === q.correctIndex) correct += 1;
    });
    const percent = Math.round((correct / activeExam.questions.length) * 100);
    const passed = percent >= activeExam.passingPercent;
    setExamResult({ score: percent, passed });
    if (passed) {
      onPassExam(activeExam, percent);
    }
  };

  const handleCreatePortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim() || !newUtility.trim()) return;
    onAddPortfolioItem({
      title: newTitle.trim(),
      kind: newKind,
      missionId: newMission,
      summary: newSummary.trim(),
      utilityReflection: newUtility.trim(),
    });
    setNewTitle('');
    setNewSummary('');
    setNewUtility('');
  };

  const getReviewDraft = (id: string) =>
    reviewDrafts[id] ?? { utility: 5, synthesis: 4, craft: 5, feedback: '' };

  return (
    <div className="space-y-6 pb-16">
      {/* ═══════════════════════════════════════════════════════════════════
          DOSSIER HEADER & EDITABLE BIOGRAPHY
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="ceramic-elevated rounded-2xl p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            {/* Sculpted Brass Level Medallion Avatar */}
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#D4A359]/55 bg-[#0D0F13] font-display text-2xl font-semibold text-[#F2F0EB] shadow-inner">
              {student.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
              <span className="absolute -bottom-2 -right-2 rounded-md border border-[#D4A359]/60 bg-[#13151A] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#D4A359]">
                LV {levelInfo.level}
              </span>
            </div>

            <div className="max-w-2xl space-y-2">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
                <span className="text-[#D4A359]">Verified Learner Dossier</span>
                <span>·</span>
                <span>{student.callsign}</span>
                <span>·</span>
                <span>{student.schoolHub}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <h1 className="font-display text-3xl font-medium text-[#F2F0EB]">
                  {student.name}
                </h1>
                {!editingBio && (
                  <button
                    type="button"
                    onClick={() => setEditingBio(true)}
                    className="btn-ceramic no-print inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium text-[#B6BAC5] hover:text-[#F2F0EB]"
                  >
                    <Edit3 className="h-3 w-3 text-[#D4A359]" />
                    Edit Bio
                  </button>
                )}
              </div>

              {editingBio ? (
                <div className="space-y-2.5 pt-1">
                  <input
                    type="text"
                    value={draftHeadline}
                    onChange={(e) => setDraftHeadline(e.target.value)}
                    placeholder="Academic headline"
                    className="w-full rounded-lg border border-white/14 bg-[#0D0F13] px-3 py-1.5 text-xs font-medium text-[#F2F0EB] focus:border-[#D4A359] focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    value={draftBiography}
                    onChange={(e) => setDraftBiography(e.target.value)}
                    placeholder="Personal learning biography and research focus..."
                    className="w-full rounded-lg border border-white/14 bg-[#0D0F13] px-3 py-2 text-xs leading-relaxed text-[#F2F0EB] focus:border-[#D4A359] focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSaveBio}
                      className="btn-institutional inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Save to Dossier
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingBio(false)}
                      className="btn-ceramic rounded-md px-3 py-1.5 text-xs text-[#8A8F9D]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-sm font-medium text-[#D4A359]">
                    {student.headline ?? draftHeadline}
                  </p>
                  <p className="text-xs leading-relaxed text-[#B6BAC5]">
                    {student.biography ?? draftBiography}
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Right Mastery Stats Block */}
          <div className="grid grid-cols-3 gap-2.5 lg:w-[330px] lg:shrink-0">
            <div className="ceramic-recessed rounded-xl p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                Mastery XP
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#D4A359]">
                {totalXp.toLocaleString()}
              </p>
              <p className="font-mono text-[10px] text-[#8A8F9D]">
                {levelInfo.progressPercent}% to Lv {levelInfo.level + 1}
              </p>
            </div>
            <div className="ceramic-recessed rounded-xl p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                Spot Test
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#F2F0EB]">
                {student.spotTestAverage}%
              </p>
              <p className="font-mono text-[10px] text-[#2E8B7A]">
                Top 6% Natl
              </p>
            </div>
            <div className="ceramic-recessed rounded-xl p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8A8F9D]">
                Credits
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#F2F0EB]">
                {totalCredits}
              </p>
              <p className="font-mono text-[10px] text-[#8A8F9D]">
                {student.passedExamIds.length} Exam(s)
              </p>
            </div>
          </div>
        </div>

        {/* Sub-Navigation Bar */}
        <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'dossier', label: 'Dossier & Badges', icon: Award },
                { id: 'cv', label: 'Academic CV View', icon: FileText },
                { id: 'exams', label: `Foundational Exams (${student.passedExamIds.length}/${FOUNDATIONAL_EXAMS.length})`, icon: BookOpenCheck },
                { id: 'labs', label: 'Science Labs', icon: FlaskConical },
                { id: 'portfolio', label: `Portfolio (${portfolio.length})`, icon: FolderKanban },
                { id: 'peer', label: 'Peer Critique', icon: Users },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = subTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubTab(tab.id)}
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

          {subTab === 'cv' && (
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-brass inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 1: CERAMIC MASTERY BADGES & VERIFIED TRANSCRIPT
         ═══════════════════════════════════════════════════════════════════ */}
      {subTab === 'dossier' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Ceramic Mastery Badges */}
          <section className="ceramic-card space-y-4 rounded-2xl p-5 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/8 pb-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4A359]">
                  Sculpted Ceramic Medallions
                </p>
                <h2 className="mt-0.5 font-display text-2xl font-medium text-[#F2F0EB]">
                  Verified Mastery Badges
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[#8A8F9D]">
                {student.badges.length} Earned
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {student.badges.map((badge) => {
                const mineral =
                  DOMAIN_MINERALS[badge.domain] ?? DOMAIN_MINERALS.systems;
                return (
                  <div
                    key={badge.id}
                    className="ceramic-elevated rounded-xl p-4"
                    style={{
                      backgroundImage: `radial-gradient(80% 60% at 100% 0%, rgba(${mineral.rgb}, 0.14), transparent 70%)`,
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A359]/55 bg-[#0D0F13] text-[#D4A359] shadow-inner">
                        <ShieldCheck className="h-4.5 w-4.5" />
                      </div>
                      <span className="font-mono text-[10px] text-[#8A8F9D]">
                        {badge.earnedAt}
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-[#F2F0EB]">
                      {badge.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#8A8F9D]">
                      {badge.description}
                    </p>
                    <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4A359]">
                      Verified · {mineral.domainLabel}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Verified Mastery Transcript */}
          <section className="ceramic-card space-y-4 rounded-2xl p-5 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/8 pb-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
                  Domain Telemetry
                </p>
                <h2 className="mt-0.5 font-display text-2xl font-medium text-[#F2F0EB]">
                  Mastery Transcript
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[#D4A359]">
                {student.spotTestsCompleted} Audits
              </span>
            </div>

            <div className="space-y-3.5">
              {Object.values(DOMAINS).map((domain) => {
                const xp = student.domainXp[domain.id];
                const dLevel = Math.floor(xp / 250) + 1;
                const dPct = Math.round(((xp % 250) / 250) * 100);
                const mineral = DOMAIN_MINERALS[domain.id];
                return (
                  <div key={domain.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#F2F0EB]">
                        {domain.name}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-[#B6BAC5]">
                        Lv {dLevel} · {xp} XP
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/8">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.max(8, dPct)}%`,
                          backgroundColor: mineral.hex,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2 border-t border-white/8 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
                Completed Exhibits ({completedLessons.length})
              </p>
              {completedLessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="flex items-center justify-between rounded-lg border border-white/8 bg-[#0D0F13] px-3 py-2 text-xs"
                >
                  <span className="truncate text-[#F2F0EB]">{lesson.title}</span>
                  <span className="shrink-0 font-mono text-[10px] text-[#D4A359]">
                    {lesson.courseCode ?? 'EXPD'} · {lesson.credits ?? 3} CR
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 2: PRINTABLE ACADEMIC CV MONOGRAPH VIEW
         ═══════════════════════════════════════════════════════════════════ */}
      {subTab === 'cv' && (
        <article className="ceramic-elevated mx-auto max-w-4xl space-y-6 rounded-2xl p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/12 pb-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4A359]">
                Expedition National Academic Curriculum Vitae
              </p>
              <h2 className="mt-1 font-display text-4xl font-medium text-[#F2F0EB]">
                {student.name}
              </h2>
              <p className="mt-1 text-sm text-[#B6BAC5]">
                {student.headline ?? draftHeadline}
              </p>
            </div>
            <div className="text-right font-mono text-[11px] text-[#8A8F9D]">
              <p>{student.schoolHub}</p>
              <p>ID: {student.callsign}</p>
              <p className="text-[#D4A359]">
                Verified Spot-Test Mean: {student.spotTestAverage}%
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F9D]">
              I · Scholar Statement
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#F2F0EB]/90">
              {student.biography ?? draftBiography}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F9D]">
                II · Accredited Coursework & Exhibits
              </h3>
              <ul className="mt-3 space-y-2">
                {completedLessons.map((l) => (
                  <li
                    key={l.id}
                    className="flex items-center justify-between border-b border-white/8 pb-2 text-xs"
                  >
                    <span className="text-[#F2F0EB]">{l.title}</span>
                    <span className="font-mono text-[10px] text-[#D4A359]">
                      {l.courseCode ?? 'EXPD'} ({l.credits ?? 3} cr)
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F9D]">
                III · Foundational Exam Credentials
              </h3>
              <ul className="mt-3 space-y-2">
                {FOUNDATIONAL_EXAMS.filter((ex) =>
                  student.passedExamIds.includes(ex.id)
                ).map((ex) => (
                  <li
                    key={ex.id}
                    className="flex items-center justify-between border-b border-white/8 pb-2 text-xs"
                  >
                    <span className="text-[#F2F0EB]">{ex.title}</span>
                    <span className="font-mono text-[10px] text-[#2E8B7A]">
                      VERIFIED PASS
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F9D]">
              IV · Verified Portfolio Artifacts & Field Prototypes
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {portfolio.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-white/10 bg-[#0D0F13] p-3.5"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#D4A359]">
                    <span>{item.kind}</span>
                    <span>{item.createdAt}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#F2F0EB]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#8A8F9D]">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </article>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 3: SELF-PACED FOUNDATIONAL EXAMS
         ═══════════════════════════════════════════════════════════════════ */}
      {subTab === 'exams' && (
        <div className="space-y-4">
          {!activeExam ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {FOUNDATIONAL_EXAMS.map((exam) => {
                const passed = student.passedExamIds.includes(exam.id);
                const mineral = DOMAIN_MINERALS[exam.domain];
                return (
                  <div
                    key={exam.id}
                    className="ceramic-card flex flex-col justify-between rounded-xl p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                        <span style={{ color: mineral.hex }}>
                          {mineral.domainLabel}
                        </span>
                        <span className="text-[#D4A359]">+{exam.xpReward} XP</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-medium text-[#F2F0EB]">
                        {exam.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#8A8F9D]">
                        {exam.description}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-3">
                      <span className="font-mono text-[10px] text-[#8A8F9D]">
                        Pass: {exam.passingPercent}% · {exam.questions.length} Qs
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveExam(exam);
                          setExamAnswers({});
                          setExamResult(null);
                        }}
                        className={
                          passed
                            ? 'btn-ceramic rounded-md px-3 py-1.5 text-xs font-medium text-[#2E8B7A]'
                            : 'btn-institutional rounded-md px-3 py-1.5 text-xs font-semibold'
                        }
                      >
                        {passed ? 'Verified · Retake' : 'Sit Exam'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="ceramic-elevated space-y-5 rounded-2xl p-6">
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4A359]">
                    Self-Paced Credential Assessment
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-medium text-[#F2F0EB]">
                    {activeExam.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveExam(null)}
                  className="btn-ceramic rounded-md px-3 py-1.5 text-xs text-[#B6BAC5]"
                >
                  Back to Exams
                </button>
              </div>

              <div className="space-y-4">
                {activeExam.questions.map((q, idx) => (
                  <div key={q.id} className="ceramic-recessed rounded-xl p-4">
                    <p className="text-sm font-medium text-[#F2F0EB]">
                      {idx + 1}. {q.prompt}
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = examAnswers[q.id] === optIdx;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setExamAnswers((prev) => ({
                                ...prev,
                                [q.id]: optIdx,
                              }))
                            }
                            className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                              selected
                                ? 'border-[#D4A359] bg-[#D4A359]/14 text-[#F2F0EB]'
                                : 'border-white/8 bg-[#13151A] text-[#B6BAC5] hover:border-white/20'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {examResult ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D4A359]/35 bg-[#0D0F13] p-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D4A359]">
                      {examResult.passed
                        ? `Credential Verified · ${examResult.score}%`
                        : `Score ${examResult.score}% — Review & Retry Anytime`}
                    </p>
                    <p className="mt-1 text-xs text-[#8A8F9D]">
                      {examResult.passed
                        ? `+${activeExam.xpReward} XP and permanent exam credential added to your Academic CV.`
                        : `Requires ${activeExam.passingPercent}% to verify. Zero penalties for retrying.`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveExam(null)}
                    className="btn-institutional rounded-md px-3.5 py-1.5 text-xs font-semibold"
                  >
                    Return to Dossier
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={
                    Object.keys(examAnswers).length < activeExam.questions.length
                  }
                  onClick={handleSubmitExam}
                  className="btn-institutional rounded-md px-4 py-2 text-xs font-semibold disabled:opacity-40"
                >
                  Submit Exam for Verification
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 4: SCIENCE CENTRE LAB CHALLENGES
         ═══════════════════════════════════════════════════════════════════ */}
      {subTab === 'labs' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {labs.map((lab) => {
            const doneCount = lab.milestones.filter((m) => m.done).length;
            return (
              <div
                key={lab.id}
                className="ceramic-card flex flex-col justify-between rounded-xl p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#8A8F9D]">
                    <span>{lab.duration}</span>
                    <span className="text-[#D4A359]">
                      {doneCount}/{lab.milestones.length} steps
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#F2F0EB]">
                    {lab.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#8A8F9D]">
                    {lab.brief}
                  </p>
                  <div className="space-y-1.5 pt-1">
                    {lab.milestones.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onToggleLabMilestone(lab.id, m.id)}
                        className="flex w-full items-start gap-2 rounded-lg border border-white/8 bg-[#0D0F13] px-3 py-2 text-left text-xs text-[#B6BAC5] hover:border-white/20"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            m.done ? 'text-[#D4A359]' : 'text-white/20'
                          }`}
                        />
                        <span className={m.done ? 'line-through opacity-60' : ''}>
                          {m.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleLabJoin(lab.id)}
                  className={`mt-4 w-full rounded-md px-3 py-1.5 text-xs font-semibold ${
                    lab.joined ? 'btn-ceramic text-[#2E8B7A]' : 'btn-institutional'
                  }`}
                >
                  {lab.joined ? 'Joined Studio Bench' : 'Reserve Studio Bench'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 5: PORTFOLIO ARTIFACTS
         ═══════════════════════════════════════════════════════════════════ */}
      {subTab === 'portfolio' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {portfolio.map((item) => (
              <article key={item.id} className="ceramic-card rounded-xl p-5">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4A359]">
                  <span>{item.kind}</span>
                  <span>
                    {item.createdAt} · {item.peerEndorsements} Endorsements
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-xl font-medium text-[#F2F0EB]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#B6BAC5]">
                  {item.summary}
                </p>
                <p className="mt-2.5 border-l border-[#D4A359]/45 pl-3 text-xs italic text-[#8A8F9D]">
                  Utility Reflection: {item.utilityReflection}
                </p>
              </article>
            ))}
          </div>

          <form
            onSubmit={handleCreatePortfolio}
            className="ceramic-elevated space-y-3.5 rounded-xl p-5 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4A359]">
                Log New Artifact
              </p>
              <h3 className="mt-0.5 font-display text-xl font-medium text-[#F2F0EB]">
                Add to Verified Portfolio
              </h3>
            </div>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Artifact title (e.g., Watershed Turbidity Rig)"
              className="w-full rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB] focus:border-[#D4A359] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newKind}
                onChange={(e) =>
                  setNewKind(e.target.value as PortfolioItem['kind'])
                }
                className="rounded-lg border border-white/12 bg-[#0D0F13] px-2.5 py-2 text-xs text-[#F2F0EB]"
              >
                <option value="Physical Build">Physical Build</option>
                <option value="Simulation Report">Simulation Report</option>
                <option value="Field Experiment">Field Experiment</option>
                <option value="Essay">Essay</option>
              </select>
              <select
                value={newMission}
                onChange={(e) => setNewMission(e.target.value as MissionId)}
                className="rounded-lg border border-white/12 bg-[#0D0F13] px-2.5 py-2 text-xs text-[#F2F0EB]"
              >
                {MISSIONS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={3}
              required
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              placeholder="What did you construct, test, or measure?"
              className="w-full rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB] focus:border-[#D4A359] focus:outline-none"
            />
            <textarea
              rows={2}
              required
              value={newUtility}
              onChange={(e) => setNewUtility(e.target.value)}
              placeholder="Real-world utility reflection..."
              className="w-full rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB] focus:border-[#D4A359] focus:outline-none"
            />
            <button
              type="submit"
              className="btn-institutional inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Publish Artifact (+65 XP)
            </button>
          </form>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          TAB 6: PEER CRITIQUE
         ═══════════════════════════════════════════════════════════════════ */}
      {subTab === 'peer' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {peerSubmissions.map((sub) => {
            const draft = getReviewDraft(sub.id);
            return (
              <div key={sub.id} className="ceramic-card space-y-3 rounded-xl p-5">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#8A8F9D]">
                  <span>Fellow: {sub.studentName}</span>
                  <span className={sub.reviewed ? 'text-[#2E8B7A]' : 'text-[#D4A359]'}>
                    {sub.reviewed ? 'Critique Logged' : 'Awaiting Review'}
                  </span>
                </div>
                <h3 className="font-display text-xl font-medium text-[#F2F0EB]">
                  {sub.projectTitle}
                </h3>
                <p className="text-xs leading-relaxed text-[#B6BAC5]">
                  {sub.summary}
                </p>
                <p className="rounded-lg border border-white/8 bg-[#0D0F13] p-2.5 text-[11px] text-[#8A8F9D]">
                  Evidence: {sub.evidenceNote}
                </p>
                {!sub.reviewed ? (
                  <div className="space-y-2 pt-1">
                    <textarea
                      rows={2}
                      value={draft.feedback}
                      onChange={(e) =>
                        setReviewDrafts((prev) => ({
                          ...prev,
                          [sub.id]: { ...draft, feedback: e.target.value },
                        }))
                      }
                      placeholder="Write constructive evidence-based feedback..."
                      className="w-full rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB]"
                    />
                    <button
                      type="button"
                      disabled={!draft.feedback.trim()}
                      onClick={() =>
                        onSubmitPeerReview(
                          sub.id,
                          {
                            utility: draft.utility,
                            synthesis: draft.synthesis,
                            craft: draft.craft,
                          },
                          draft.feedback.trim()
                        )
                      }
                      className="btn-institutional rounded-md px-3 py-1.5 text-xs font-semibold disabled:opacity-40"
                    >
                      Submit Critique (+50 XP)
                    </button>
                  </div>
                ) : (
                  <p className="text-xs italic text-[#2E8B7A]">
                    Your note: “{sub.myFeedback}”
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
