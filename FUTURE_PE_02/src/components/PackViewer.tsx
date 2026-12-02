import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Layers,
  Loader2,
  Plus,
  Trash2,
} from 'lucide-react';
import type { HookItem, UgcContentPack, UgcScript } from '../types/ugc';
import { packToMarkdown } from '../utils/markdownExport';

interface PackViewerProps {
  packs: UgcContentPack[];
  activePack: UgcContentPack;
  onSelectPack: (packId: string) => void;
  onAppendHooks: (packId: string, newHooks: HookItem[]) => void;
  onDeleteCustomPack: (packId: string) => void;
  onCloneToGenerator: (pack: UgcContentPack) => void;
}

const OUTLINE_SECTIONS = [
  { id: 'sec-1', label: '01. Product & Brand Brief' },
  { id: 'sec-2', label: '02. Creative Strategy' },
  { id: 'sec-3', label: '03. Hook Library' },
  { id: 'sec-4', label: '04. UGC Video Scripts' },
  { id: 'sec-5', label: '05. Problem-Solution Ads' },
  { id: 'sec-6', label: '06. Platform Adaptations' },
  { id: 'sec-7', label: '07. CTA Library' },
  { id: 'sec-8', label: '08. Caption Library' },
  { id: 'sec-9', label: '09. Content Repurposing' },
  { id: 'sec-10', label: '10. A/B Testing Plan' },
  { id: 'sec-11', label: '11. Quality Assurance' },
  { id: 'sec-12', label: '12. Top 3 Recommended Ads' },
];

const HOOK_CATEGORIES = [
  'All',
  'Problem-Based',
  'Curiosity',
  'Personal Discovery',
  'Relatable',
  'Contrarian',
  'Demonstration',
  'Social Proof',
] as const;

export const PackViewer: React.FC<PackViewerProps> = ({
  packs,
  activePack,
  onSelectPack,
  onAppendHooks,
  onDeleteCustomPack,
  onCloneToGenerator,
}) => {
  const [hookCategory, setHookCategory] = useState<string>('All');
  const [activeScriptIdx, setActiveScriptIdx] = useState<number>(0);
  const [scriptSubTab, setScriptSubTab] = useState<
    'scenes' | 'hooks' | 'filming' | 'retention' | 'qa'
  >('scenes');
  const [activePlatform, setActivePlatform] = useState<
    'Instagram Reels' | 'TikTok' | 'Facebook Reels' | 'YouTube Shorts'
  >('Instagram Reels');
  const [ctaFilter, setCtaFilter] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [generatingHooks, setGeneratingHooks] = useState(false);
  const [hookError, setHookError] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const filteredHooks = useMemo(() => {
    if (hookCategory === 'All') return activePack.hooks;
    return activePack.hooks.filter((h) => h.category === hookCategory);
  }, [activePack.hooks, hookCategory]);

  const currentScript: UgcScript =
    activePack.scripts[activeScriptIdx] ?? activePack.scripts[0];

  const currentPlatformData =
    activePack.platformAdaptations.find((p) => p.platform === activePlatform) ??
    activePack.platformAdaptations[0];

  const filteredCtas = useMemo(() => {
    if (ctaFilter === 'All') return activePack.ctas;
    return activePack.ctas.filter((c) => c.objectiveGroup === ctaFilter);
  }, [activePack.ctas, ctaFilter]);

  const copyText = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleDownloadPackMd = () => {
    const md = packToMarkdown(activePack);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const slug = activePack.brief.productName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    a.download = `${slug}-ugc-content-pack.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleGenerateMoreHooks = async () => {
    setHookError(null);
    setGeneratingHooks(true);
    try {
      const res = await fetch('/api/generate-hooks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: activePack.brief.productName,
          productDescription: activePack.intake.productDescription,
          targetAudience: activePack.brief.targetAudienceSummary,
          businessType: activePack.intake.businessType,
          existingHooks: activePack.hooks.map((h) => h.hookText),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not generate more hooks.');
      }
      if (Array.isArray(data.hooks) && data.hooks.length > 0) {
        onAppendHooks(activePack.id, data.hooks);
      }
    } catch (err: unknown) {
      setHookError(err instanceof Error ? err.message : 'Hook generation failed.');
    } finally {
      setGeneratingHooks(false);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
        {/* Left Workspace Sidebar */}
        <aside className="lg:sticky lg:top-20 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <h2 className="text-xs font-semibold text-slate-500 px-1">
              Content Packs
            </h2>
            <ul className="space-y-1">
              {packs.map((pack) => {
                const isSelected = pack.id === activePack.id;
                return (
                  <li key={pack.id} className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectPack(pack.id);
                        setActiveScriptIdx(0);
                        setHookCategory('All');
                        setImgFailed(false);
                      }}
                      className={`flex-1 text-left px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer min-w-0 ${
                        isSelected
                          ? 'bg-blue-50 text-blue-800 font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="truncate">{pack.brief.productName}</div>
                      <div className="text-[11px] text-slate-500 font-normal truncate">
                        {pack.intake.businessType}
                      </div>
                    </button>
                    {!pack.isBuiltIn && (
                      <button
                        type="button"
                        onClick={() => onDeleteCustomPack(pack.id)}
                        title="Delete custom pack"
                        aria-label={`Delete ${pack.brief.productName}`}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <nav
            aria-label="Pack Section Outline"
            className="hidden lg:block bg-white border border-slate-200 rounded-xl p-4 space-y-2"
          >
            <h2 className="text-xs font-semibold text-slate-500 px-1">
              Pack Sections
            </h2>
            <ul className="space-y-0.5">
              {OUTLINE_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="block px-2.5 py-1.5 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-md transition-colors truncate"
                  >
                    {sec.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Viewport */}
        <main className="min-w-0 space-y-10">
          {/* Hero / Pack Header */}
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] items-stretch">
              <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-slate-500 tabular-nums">
                    {activePack.intake.businessType} · {activePack.brief.productCategory} ·{' '}
                    {activePack.intake.price || 'Custom Pricing'} · Avg QA{' '}
                    {activePack.qualityAssuranceSummary.averageScore.toFixed(1)}/10
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                    {activePack.brief.productName}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    {activePack.strategy.coreMessage}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      copyText('full-pack', packToMarkdown(activePack))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedId === 'full-pack' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Copied Full Markdown</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Full Pack (.md)</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadPackMd}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Export .md</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onCloneToGenerator(activePack)}
                    className="px-3.5 py-2 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Customize in Generator
                  </button>
                </div>
              </div>

              <div className="bg-slate-100 border-t md:border-t-0 md:border-l border-slate-200 min-h-[180px]">
                {activePack.imageUrl && !imgFailed ? (
                  <img
                    src={activePack.imageUrl}
                    alt={`${activePack.brief.productName} reference visual`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 to-slate-200">
                    <Layers className="w-7 h-7 text-slate-400 mb-2" aria-hidden="true" />
                    <span className="text-xs font-semibold text-slate-700">
                      {activePack.brief.brand}
                    </span>
                    <span className="text-[11px] text-slate-500 mt-0.5">
                      {activePack.intake.businessType}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* 4-column summary strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-t border-slate-200 bg-slate-50/70">
              <div className="p-4">
                <div className="text-xs text-slate-500">Scroll Hooks</div>
                <div className="text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                  {activePack.hooks.length} Hooks
                </div>
              </div>
              <div className="p-4">
                <div className="text-xs text-slate-500">Production Scripts</div>
                <div className="text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                  {activePack.scripts.length} Angles
                </div>
              </div>
              <div className="p-4">
                <div className="text-xs text-slate-500">Platform Channels</div>
                <div className="text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                  {activePack.platformAdaptations.length} Adapted
                </div>
              </div>
              <div className="p-4">
                <div className="text-xs text-slate-500">QA Portfolio Mean</div>
                <div className="text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                  {activePack.qualityAssuranceSummary.averageScore.toFixed(1)} / 10
                </div>
              </div>
            </div>
          </section>

          {/* 01. Product & Brand Brief */}
          <section id="sec-1" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1 border-b border-slate-200 pb-4">
              <h2 className="text-xl font-bold text-slate-900">
                01. Product & Brand Brief
              </h2>
              <p className="text-sm text-slate-600">
                Factual positioning foundation, audience pains, desired outcomes, and truthfulness guardrails.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-500">Unique Selling Proposition</div>
                <p className="text-slate-900 font-medium leading-relaxed">
                  {activePack.brief.uniqueSellingProposition}
                </p>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-500">Target Audience & Brand Voice</div>
                <p className="text-slate-700 leading-relaxed">
                  {activePack.brief.targetAudienceSummary}
                </p>
                <p className="text-xs text-slate-500 pt-1">
                  Voice: {activePack.brief.brandVoice}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-200">
              <div className="space-y-2.5">
                <h3 className="text-sm font-semibold text-slate-900">
                  Customer Pain Points ({activePack.brief.mainPainPoints.length})
                </h3>
                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-4">
                  {activePack.brief.mainPainPoints.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2.5">
                <h3 className="text-sm font-semibold text-slate-900">
                  Customer Desires ({activePack.brief.customerDesires.length})
                </h3>
                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-4">
                  {activePack.brief.customerDesires.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>

            {activePack.brief.truthfulnessGuardrails.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-2">
                <h3 className="text-xs font-semibold text-slate-500">
                  Truthfulness & Claims Compliance Guardrails
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                  {activePack.brief.truthfulnessGuardrails.map((g, i) => (
                    <li key={i}>{g}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* 02. Creative Strategy */}
          <section id="sec-2" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1 border-b border-slate-200 pb-4">
              <h2 className="text-xl font-bold text-slate-900">
                02. Creative Strategy & Consumer Psychology
              </h2>
              <p className="text-sm text-slate-600">
                Primary Angle: <span className="font-semibold text-slate-900">{activePack.strategy.creativePositioningAngle}</span> · Goal: {activePack.strategy.primaryConversionGoal}
              </p>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              {activePack.strategy.positioningRationale}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 pt-4 border-t border-slate-200 text-sm">
              <div>
                <span className="font-semibold text-slate-900">Ideal Customer: </span>
                <span className="text-slate-600">{activePack.strategy.audiencePsychology.idealCustomer}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-900">Experiencing Problem: </span>
                <span className="text-slate-600">{activePack.strategy.audiencePsychology.experiencingProblem}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-900">Current Alternatives: </span>
                <span className="text-slate-600">{activePack.strategy.audiencePsychology.currentAlternatives}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-900">Why They Hesitate: </span>
                <span className="text-slate-600">{activePack.strategy.audiencePsychology.hesitationReasons}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-900">Purchase Motivations: </span>
                <span className="text-slate-600">{activePack.strategy.audiencePsychology.purchaseMotivations}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-900">Desired Emotional Outcome: </span>
                <span className="text-slate-600">{activePack.strategy.audiencePsychology.desiredEmotionalOutcome}</span>
              </div>
            </div>
          </section>

          {/* 03. Hook Library */}
          <section id="sec-3" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-900">
                  03. Scroll-Stopping Hook Library ({activePack.hooks.length})
                </h2>
                <p className="text-sm text-slate-600">
                  Categorized 0–3 second thumbstops engineered across 7 psychological angles.
                </p>
              </div>
              <button
                type="button"
                onClick={handleGenerateMoreHooks}
                disabled={generatingHooks}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                {generatingHooks ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    <span>Generating 7 Hooks...</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Generate 7 More Hooks</span>
                  </>
                )}
              </button>
            </div>

            {hookError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {hookError}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl">
              {HOOK_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setHookCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    hookCategory === cat
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="divide-y divide-slate-200 border-t border-slate-200">
              {filteredHooks.map((hook, i) => (
                <div
                  key={hook.id || i}
                  className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <p className="text-xs text-slate-500 font-medium tabular-nums">
                      #{String(i + 1).padStart(2, '0')} · {hook.category} · {hook.psychologicalTrigger}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-slate-900">
                      "{hook.hookText}"
                    </p>
                    <p className="text-xs text-slate-600">
                      Visual cue: {hook.visualCue}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => copyText(`hook-${hook.id}`, hook.hookText)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedId === `hook-${hook.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* 04. UGC Video Scripts + Hook Variations + Filming + Retention + QA */}
          <section id="sec-4" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1 border-b border-slate-200 pb-4">
              <h2 className="text-xl font-bold text-slate-900">
                04. Complete UGC Video Scripts ({activePack.scripts.length})
              </h2>
              <p className="text-sm text-slate-600">
                Select a script angle to inspect its 6-scene timecoded table, 3 alternative hooks, smartphone filming guide, retention strategy, and QA rubric.
              </p>
            </div>

            {/* Script Selector Tabs */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl">
              {activePack.scripts.map((sc, idx) => (
                <button
                  key={sc.scriptNumber}
                  type="button"
                  onClick={() => setActiveScriptIdx(idx)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeScriptIdx === idx
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Script {sc.scriptNumber}
                </button>
              ))}
            </div>

            {currentScript && (
              <div className="space-y-6">
                <div className="space-y-2 pb-4 border-b border-slate-200">
                  <p className="text-xs font-medium text-slate-500">
                    Script {currentScript.scriptNumber} · {currentScript.adObjective} · {currentScript.duration}
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    {currentScript.creativeAngle}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {currentScript.creativeConcept}
                  </p>
                  <p className="text-xs text-slate-500">
                    Target Audience: {currentScript.targetAudience}
                  </p>
                </div>

                {/* Script Sub-view Tabs */}
                <div className="flex flex-wrap items-center gap-4 border-b border-slate-200 text-xs font-semibold">
                  {(
                    [
                      { id: 'scenes', label: 'Scene Table' },
                      { id: 'hooks', label: `Alternative Hooks (${currentScript.alternativeHooks.length})` },
                      { id: 'filming', label: 'Smartphone Filming Guide' },
                      { id: 'retention', label: 'Retention Strategy' },
                      { id: 'qa', label: 'QA Rubric' },
                    ] as const
                  ).map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setScriptSubTab(sub.id)}
                      className={`pb-3 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        scriptSubTab === sub.id
                          ? 'border-blue-700 text-blue-700'
                          : 'border-transparent text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>

                {scriptSubTab === 'scenes' && (
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                          <th className="py-3 px-4 whitespace-nowrap">Time</th>
                          <th className="py-3 px-4">Visual Direction</th>
                          <th className="py-3 px-4">Dialogue / Voiceover</th>
                          <th className="py-3 px-4">On-Screen Text</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-sm">
                        {currentScript.scenes.map((scene, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/60 align-top">
                            <td className="py-3.5 px-4 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap tabular-nums">
                              {scene.time}
                            </td>
                            <td className="py-3.5 px-4 text-slate-700">
                              {scene.visualDirection}
                            </td>
                            <td className="py-3.5 px-4 text-slate-900 font-medium">
                              "{scene.dialogue}"
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-slate-700">
                              {scene.onScreenText}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {scriptSubTab === 'hooks' && (
                  <div className="divide-y divide-slate-200 border-t border-slate-200">
                    {currentScript.alternativeHooks.map((alt, i) => (
                      <div key={i} className="py-4 space-y-1.5">
                        <p className="text-xs font-medium text-slate-500">
                          Variation {i + 1} · {alt.psychologicalAngle} · Audience: {alt.targetAudience}
                        </p>
                        <p className="text-sm sm:text-base font-semibold text-slate-900">
                          "{alt.hookText}"
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Why it performs: {alt.whyItPerformsWell}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {scriptSubTab === 'filming' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                    <div>
                      <span className="font-semibold text-slate-900">Camera Angle: </span>
                      <span className="text-slate-700">{currentScript.filmingDirection.cameraAngle}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Lighting: </span>
                      <span className="text-slate-700">{currentScript.filmingDirection.lighting}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Background: </span>
                      <span className="text-slate-700">{currentScript.filmingDirection.background}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Creator Styling: </span>
                      <span className="text-slate-700">{currentScript.filmingDirection.creatorStyling}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Product Placement: </span>
                      <span className="text-slate-700">{currentScript.filmingDirection.productPlacement}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Camera Movement: </span>
                      <span className="text-slate-700">{currentScript.filmingDirection.cameraMovement}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Editing & Transitions: </span>
                      <span className="text-slate-700">
                        {currentScript.filmingDirection.editingStyle} — {currentScript.filmingDirection.transitions}
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Sound & Voiceover: </span>
                      <span className="text-slate-700">{currentScript.filmingDirection.soundAndVoiceover}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Text Overlay Safe Zone: </span>
                      <span className="text-slate-700">{currentScript.filmingDirection.textOverlayPlacement}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Pacing: </span>
                      <span className="text-slate-700">{currentScript.filmingDirection.pacing}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">B-Roll Ideas: </span>
                      <span className="text-slate-700">{currentScript.filmingDirection.bRollIdeas.join(' · ')}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Close-Up Shots: </span>
                      <span className="text-slate-700">{currentScript.filmingDirection.closeUpShots.join(' · ')}</span>
                    </div>
                  </div>
                )}

                {scriptSubTab === 'retention' && (
                  <div className="divide-y divide-slate-200 border-t border-slate-200">
                    {currentScript.retentionTechniques.map((rt, i) => (
                      <div key={i} className="py-4 space-y-1">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                          <span className="text-slate-900">{rt.technique}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{rt.timestampOrScene}</span>
                        </div>
                        <p className="text-sm text-slate-700">{rt.executionNote}</p>
                      </div>
                    ))}
                  </div>
                )}

                {scriptSubTab === 'qa' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                      {[
                        ['Hook Strength', currentScript.qaScore.hookStrength],
                        ['Authenticity', currentScript.qaScore.authenticity],
                        ['Relatability', currentScript.qaScore.relatability],
                        ['Clarity', currentScript.qaScore.clarity],
                        ['Product Integration', currentScript.qaScore.productIntegration],
                        ['Demo Value', currentScript.qaScore.demonstrationValue],
                        ['Emotional Link', currentScript.qaScore.emotionalConnection],
                        ['CTA Effectiveness', currentScript.qaScore.ctaEffectiveness],
                        ['Platform Fit', currentScript.qaScore.platformSuitability],
                        ['Conversion Potential', currentScript.qaScore.conversionPotential],
                      ].map(([label, val]) => (
                        <div key={String(label)} className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                          <div className="text-xs text-slate-500">{label}</div>
                          <div className="text-base font-bold text-slate-900 tabular-nums mt-0.5">
                            {val}/10
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-slate-600">
                      <span className="font-semibold text-slate-900">QA Evaluator Note: </span>
                      {currentScript.qaScore.notes}
                    </p>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* 05. Problem-Solution Ads */}
          <section id="sec-5" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1 border-b border-slate-200 pb-4">
              <h2 className="text-xl font-bold text-slate-900">
                05. Problem-Solution Advertisements ({activePack.problemSolutionAds.length})
              </h2>
              <p className="text-sm text-slate-600">
                Structured 6-beat conversion narratives moving from real friction to calm demonstration.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {activePack.problemSolutionAds.map((ps, i) => (
                <article key={i} className="space-y-3 pt-2 md:pt-0">
                  <p className="text-xs font-medium text-slate-500">
                    Concept 0{i + 1}
                  </p>
                  <h3 className="text-base font-bold text-slate-900">{ps.title}</h3>
                  <dl className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <div>
                      <dt className="font-semibold text-slate-900 inline">Problem: </dt>
                      <dd className="inline">{ps.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-900 inline">Frustration: </dt>
                      <dd className="inline">{ps.frustration}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-900 inline">Solution: </dt>
                      <dd className="inline">{ps.productIntroduction}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-900 inline">Demo: </dt>
                      <dd className="inline">{ps.demonstration}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-900 inline">Benefit: </dt>
                      <dd className="inline">{ps.benefit}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-blue-700 inline">CTA: </dt>
                      <dd className="inline font-medium text-slate-900">{ps.cta}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>

          {/* 06. Platform-Specific Adaptations */}
          <section id="sec-6" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1 border-b border-slate-200 pb-4">
              <h2 className="text-xl font-bold text-slate-900">
                06. Platform-Specific Adaptations
              </h2>
              <p className="text-sm text-slate-600">
                Native pacing, text overlays, captions, and editing guidance for each short-form feed.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
              {(
                ['Instagram Reels', 'TikTok', 'Facebook Reels', 'YouTube Shorts'] as const
              ).map((plat) => (
                <button
                  key={plat}
                  type="button"
                  onClick={() => setActivePlatform(plat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activePlatform === plat
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {plat}
                </button>
              ))}
            </div>

            {currentPlatformData && (
              <div className="space-y-4 text-sm">
                <p className="text-xs font-medium text-slate-500">
                  Channel Focus: {currentPlatformData.focusSummary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Hook / Title Overlay</div>
                      <p className="font-semibold text-slate-900 mt-0.5">
                        {currentPlatformData.titleOrHookOverlay}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Adapted Script Cut</div>
                      <p className="text-slate-700 leading-relaxed mt-0.5">
                        {currentPlatformData.adaptedScript}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Editing Recommendations</div>
                      <p className="text-slate-700 leading-relaxed mt-0.5">
                        {currentPlatformData.editingRecommendations}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Platform Caption</div>
                      <p className="text-slate-800 leading-relaxed mt-0.5">
                        {currentPlatformData.caption}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500">CTA</div>
                      <p className="font-medium text-blue-700 mt-0.5">
                        {currentPlatformData.cta}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-500">On-Screen Text Cues</div>
                      <p className="font-mono text-xs text-slate-700 mt-0.5">
                        {currentPlatformData.onScreenTextList.join('  ·  ')}
                      </p>
                    </div>
                    {currentPlatformData.hashtags.length > 0 && (
                      <div className="text-xs text-slate-500">
                        {currentPlatformData.hashtags.join(' ')}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* 07. CTA Library & 08. Caption Library */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section id="sec-7" className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <h2 className="text-lg font-bold text-slate-900">
                  07. CTA Library ({activePack.ctas.length})
                </h2>
                <div className="flex flex-wrap gap-1 pt-2">
                  {['All', 'Purchase', 'Lead Generation', 'Engagement', 'App or SaaS'].map(
                    (grp) => (
                      <button
                        key={grp}
                        type="button"
                        onClick={() => setCtaFilter(grp)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                          ctaFilter === grp
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {grp}
                      </button>
                    )
                  )}
                </div>
              </div>

              <ul className="divide-y divide-slate-200">
                {filteredCtas.map((c, i) => (
                  <li key={i} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">"{c.ctaText}"</p>
                      <p className="text-xs text-slate-500">
                        {c.objectiveGroup} · {c.usageContext}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(`cta-${i}`, c.ctaText)}
                      className="text-xs text-slate-500 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedId === `cta-${i}` ? 'Copied' : 'Copy'}
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            <section id="sec-8" className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <h2 className="text-lg font-bold text-slate-900">
                  08. Caption Library ({activePack.captions.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Storytelling, Problem-Solution, Short & Punchy, Educational, and Curiosity styles.
                </p>
              </div>

              <div className="divide-y divide-slate-200">
                {activePack.captions.map((cap, i) => (
                  <div key={i} className="py-3.5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-500">
                        {cap.style}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            `cap-${i}`,
                            `${cap.captionText}\n\n${cap.cta}\n${cap.hashtags.join(' ')}`
                          )
                        }
                        className="text-xs text-slate-500 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedId === `cap-${i}` ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">{cap.captionText}</p>
                    <p className="text-xs font-medium text-blue-700">{cap.cta}</p>
                    {cap.hashtags.length > 0 && (
                      <p className="text-xs text-slate-500">{cap.hashtags.join(' ')}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* 09. Content Repurposing Matrix */}
          <section id="sec-9" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="space-y-1 border-b border-slate-200 pb-4">
              <h2 className="text-xl font-bold text-slate-900">
                09. 12-Format Content Repurposing Matrix
              </h2>
              <p className="text-sm text-slate-600">
                Core Concept: <span className="font-semibold text-slate-900">{activePack.repurposingMatrix.coreConceptTitle}</span>
              </p>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Format</th>
                    <th className="py-3 px-4">Core Adaptation</th>
                    <th className="py-3 px-4 whitespace-nowrap">Pacing / Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {activePack.repurposingMatrix.formats.map((f, i) => (
                    <tr key={i} className="hover:bg-slate-50/60">
                      <td className="py-3 px-4 font-semibold text-slate-900 whitespace-nowrap">
                        {f.format}
                      </td>
                      <td className="py-3 px-4 text-slate-700">{f.coreAdaptation}</td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums">
                        {f.pacingOrLength}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 10. A/B Testing Plan */}
          <section id="sec-10" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="space-y-1 border-b border-slate-200 pb-4">
              <h2 className="text-xl font-bold text-slate-900">
                10. Creative A/B Testing Plan
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activePack.abTestingPlan.prioritizationSummary}
              </p>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Test</th>
                    <th className="py-3 px-4">Variable</th>
                    <th className="py-3 px-4">Version A</th>
                    <th className="py-3 px-4">Version B</th>
                    <th className="py-3 px-4">Hypothesis</th>
                    <th className="py-3 px-4">Metric</th>
                    <th className="py-3 px-4 whitespace-nowrap">Priority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  {activePack.abTestingPlan.tests.map((t) => (
                    <tr key={t.testId} className="hover:bg-slate-50/60 align-top">
                      <td className="py-3.5 px-4 font-mono font-semibold text-slate-900 whitespace-nowrap tabular-nums">
                        {t.testId}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900 whitespace-nowrap">
                        {t.variable}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">{t.versionA}</td>
                      <td className="py-3.5 px-4 text-slate-700">{t.versionB}</td>
                      <td className="py-3.5 px-4 text-slate-600">{t.hypothesis}</td>
                      <td className="py-3.5 px-4 text-slate-700 font-medium">{t.primaryMetric}</td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-700 whitespace-nowrap">
                        {t.priority}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 11. Quality Assurance Summary & 12. Top 3 Recommended Ads */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section id="sec-11" className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <h2 className="text-lg font-bold text-slate-900">
                  11. Quality Assurance Audit
                </h2>
                <p className="text-xs text-slate-500 tabular-nums">
                  Portfolio Mean Score: {activePack.qualityAssuranceSummary.averageScore.toFixed(1)} / 10
                </p>
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-xs font-semibold text-slate-500">Weakest Area Identified</div>
                  <p className="text-slate-800 mt-0.5">
                    {activePack.qualityAssuranceSummary.weakestAreaIdentified}
                  </p>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500">Revision Applied</div>
                  <p className="text-slate-800 mt-0.5">
                    {activePack.qualityAssuranceSummary.improvementApplied}
                  </p>
                </div>
              </div>
            </section>

            <section id="sec-12" className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="space-y-1 border-b border-slate-200 pb-3">
                <h2 className="text-lg font-bold text-slate-900">
                  12. Top 3 Recommended Ads to Test First
                </h2>
                <p className="text-xs text-slate-500">
                  Highest-leverage concepts prioritized for initial creative spend.
                </p>
              </div>
              <ol className="divide-y divide-slate-200">
                {activePack.topRecommendedAds.map((rec) => (
                  <li key={rec.rank} className="py-3 space-y-1">
                    <p className="text-sm font-bold text-slate-900">
                      #{rec.rank} · {rec.scriptTitle}
                    </p>
                    <p className="text-xs text-slate-700">{rec.whyTestFirst}</p>
                    <p className="text-xs text-slate-500">
                      Start on: {rec.idealFirstPlatform} · Watch: {rec.keySuccessMetric}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};
