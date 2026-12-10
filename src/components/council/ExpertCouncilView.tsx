import React, { useState } from 'react';
import {
  CheckCircle2,
  MessageSquarePlus,
  Scale,
  ShieldCheck,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Wrench,
} from 'lucide-react';
import { DOMAINS, MISSIONS } from '../../data/seedData';
import { DOMAIN_MINERALS } from '../../data/storefrontMedia';
import { evaluateProposalConsensus } from '../../lib/progression';
import type {
  CouncilArgument,
  CouncilProposal,
  DomainId,
  LessonModule,
  MissionId,
} from '../../types';

interface ExpertCouncilViewProps {
  proposals: CouncilProposal[];
  lessons: LessonModule[];
  onVote: (proposalId: string, vote: 'approve' | 'revise' | 'oppose') => void;
  onAddArgument: (
    proposalId: string,
    stance: CouncilArgument['stance'],
    body: string
  ) => void;
  onCreateProposal: (proposal: {
    title: string;
    summary: string;
    utilityJustification: string;
    domains: DomainId[];
    missionIds: MissionId[];
  }) => void;
  onTriggerCouncilAudit: (lesson: LessonModule) => void;
}

export const ExpertCouncilView: React.FC<ExpertCouncilViewProps> = ({
  proposals,
  lessons,
  onVote,
  onAddArgument,
  onCreateProposal,
  onTriggerCouncilAudit,
}) => {
  const [selectedId, setSelectedId] = useState<string>(proposals[0]?.id ?? '');
  const [argStance, setArgStance] = useState<CouncilArgument['stance']>('Support');
  const [argBody, setArgBody] = useState('');
  const [showNewForm, setShowNewForm] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newUtility, setNewUtility] = useState('');
  const [newDomain, setNewDomain] = useState<DomainId>('systems');
  const [newMission, setNewMission] = useState<MissionId>('urban-pollution');

  const activeProposal =
    proposals.find((p) => p.id === selectedId) ?? proposals[0];

  const handleSubmitArgument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProposal || !argBody.trim()) return;
    onAddArgument(activeProposal.id, argStance, argBody.trim());
    setArgBody('');
  };

  const handleCreateProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim() || !newUtility.trim()) return;
    onCreateProposal({
      title: newTitle.trim(),
      summary: newSummary.trim(),
      utilityJustification: newUtility.trim(),
      domains: [newDomain],
      missionIds: [newMission],
    });
    setNewTitle('');
    setNewSummary('');
    setNewUtility('');
    setShowNewForm(false);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <section className="ceramic-elevated flex flex-wrap items-end justify-between gap-4 rounded-2xl p-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4A359]">
            Deliberative Curriculum Governance · National Expert Council
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-[#F2F0EB] sm:text-4xl">
            Mandate of Utility & Consensus Floor
          </h1>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#8A8F9D]">
            Credentialed scientists, educators, and civic stewards debate every national exhibit before adoption. Nothing enters the permanent curriculum without proving real-world human utility.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onTriggerCouncilAudit(lessons[0])}
            className="btn-ceramic inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-[#F2F0EB]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#D4A359]" />
            Trigger Randomised Spot Audit
          </button>
          <button
            type="button"
            onClick={() => setShowNewForm((prev) => !prev)}
            className="btn-institutional inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold"
          >
            <Scale className="h-3.5 w-3.5" />
            {showNewForm ? 'Close Draft' : 'Propose Standard'}
          </button>
        </div>
      </section>

      {showNewForm && (
        <form
          onSubmit={handleCreateProposal}
          className="ceramic-elevated space-y-3.5 rounded-2xl p-6"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4A359]">
            Draft National Curriculum Proposal
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Proposal title"
              className="rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB] sm:col-span-1"
            />
            <select
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value as DomainId)}
              className="rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB]"
            >
              {Object.values(DOMAINS).map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <select
              value={newMission}
              onChange={(e) => setNewMission(e.target.value as MissionId)}
              className="rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB]"
            >
              {MISSIONS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title}
                </option>
              ))}
            </select>
          </div>
          <textarea
            rows={2}
            required
            value={newSummary}
            onChange={(e) => setNewSummary(e.target.value)}
            placeholder="Curriculum scope and experiential lab summary..."
            className="w-full rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB]"
          />
          <textarea
            rows={2}
            required
            value={newUtility}
            onChange={(e) => setNewUtility(e.target.value)}
            placeholder="Mandate of Utility: How does this empower learners in daily civic or scientific life?"
            className="w-full rounded-lg border border-[#D4A359]/35 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB]"
          />
          <button
            type="submit"
            className="btn-institutional rounded-md px-4 py-2 text-xs font-semibold"
          >
            Submit to Council Floor
          </button>
        </form>
      )}

      {/* Deliberation Split */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Docket List */}
        <div className="space-y-3 lg:col-span-5">
          {proposals.map((prop) => {
            const consensus = evaluateProposalConsensus(prop);
            const active = activeProposal?.id === prop.id;
            const mineral =
              DOMAIN_MINERALS[prop.domains[0]] ?? DOMAIN_MINERALS.systems;
            return (
              <button
                key={prop.id}
                type="button"
                onClick={() => setSelectedId(prop.id)}
                className={`w-full rounded-xl p-4 text-left transition-all ${
                  active ? 'ceramic-elevated' : 'ceramic-card hover:bg-[#171A21]'
                }`}
                style={{
                  borderColor: active ? mineral.softBorder : undefined,
                }}
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                  <span style={{ color: mineral.hex }}>
                    {prop.stage}
                  </span>
                  <span className="tabular-nums text-[#D4A359]">
                    {consensus.approvalPercent}% Consensus
                  </span>
                </div>
                <h2 className="mt-1.5 font-display text-xl font-medium text-[#F2F0EB]">
                  {prop.title}
                </h2>
                <p className="mt-1 text-xs text-[#8A8F9D]">
                  {prop.authorName} · {prop.authorCredential}
                </p>
                <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/8">
                  <div
                    className="h-full rounded-full bg-[#D4A359]"
                    style={{ width: `${consensus.approvalPercent}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Active Deliberation Chamber */}
        {activeProposal && (
          <div className="ceramic-card space-y-5 rounded-2xl p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/8 pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4A359]">
                  {activeProposal.stage} · {activeProposal.authorName}
                </p>
                <h2 className="mt-1 font-display text-2xl font-medium text-[#F2F0EB]">
                  {activeProposal.title}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#2E8B7A]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {evaluateProposalConsensus(activeProposal).approvalPercent}% Approval
              </span>
            </div>

            <p className="text-xs leading-relaxed text-[#B6BAC5]">
              {activeProposal.summary}
            </p>

            <div className="rounded-xl border border-[#D4A359]/30 bg-[#0D0F13] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4A359]">
                Mandate of Utility Justification
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F2F0EB]">
                {activeProposal.utilityJustification}
              </p>
            </div>

            {/* Compact Ballot Controls */}
            <div className="flex flex-wrap items-center gap-2 border-y border-white/8 py-3.5">
              <button
                type="button"
                onClick={() => onVote(activeProposal.id, 'approve')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
                  activeProposal.userVote === 'approve'
                    ? 'btn-institutional'
                    : 'btn-ceramic text-[#F2F0EB]'
                }`}
              >
                <ThumbsUp className="h-3.5 w-3.5" />
                Approve ({activeProposal.approvals})
              </button>
              <button
                type="button"
                onClick={() => onVote(activeProposal.id, 'revise')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
                  activeProposal.userVote === 'revise'
                    ? 'btn-brass'
                    : 'btn-ceramic text-[#B6BAC5]'
                }`}
              >
                <Wrench className="h-3.5 w-3.5" />
                Refine ({activeProposal.revisions})
              </button>
              <button
                type="button"
                onClick={() => onVote(activeProposal.id, 'oppose')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
                  activeProposal.userVote === 'oppose'
                    ? 'border border-[#C4633E] bg-[#C4633E]/20 text-[#F2F0EB]'
                    : 'btn-ceramic text-[#8A8F9D]'
                }`}
              >
                <ThumbsDown className="h-3.5 w-3.5" />
                Oppose ({activeProposal.oppositions})
              </button>
            </div>

            {/* Deliberation Record */}
            <div className="space-y-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9D]">
                Public Deliberation Record ({activeProposal.arguments.length})
              </p>
              {activeProposal.arguments.map((arg) => (
                <div key={arg.id} className="ceramic-recessed rounded-xl p-3.5">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#F2F0EB]">
                      {arg.authorName}{' '}
                      <span className="text-[#8A8F9D]">· {arg.credential}</span>
                    </span>
                    <span className="text-[#D4A359]">{arg.stance}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B6BAC5]">
                    {arg.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Add Deliberation Argument */}
            <form onSubmit={handleSubmitArgument} className="space-y-2.5 pt-2">
              <div className="flex items-center gap-2">
                {(['Support', 'Refinement', 'Concern'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setArgStance(s)}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium ${
                      argStance === s
                        ? 'btn-brass'
                        : 'btn-ceramic text-[#8A8F9D]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={argBody}
                  onChange={(e) => setArgBody(e.target.value)}
                  placeholder="Enter a structured evidence-based argument for the public record..."
                  className="flex-1 rounded-lg border border-white/12 bg-[#0D0F13] px-3 py-2 text-xs text-[#F2F0EB] focus:border-[#D4A359] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!argBody.trim()}
                  className="btn-institutional inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold disabled:opacity-40"
                >
                  <MessageSquarePlus className="h-3.5 w-3.5" />
                  Log
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
