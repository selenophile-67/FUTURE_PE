import React, { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import type { UgcContentPack } from '../types/ugc';

interface TestCasesOverviewProps {
  packs: UgcContentPack[];
  onOpenPack: (packId: string) => void;
  onCloneToGenerator: (pack: UgcContentPack) => void;
}

const VOICE_MATRIX = [
  {
    type: 'D2C Product Brand',
    tone: 'Conversational, relatable, modern, benefit-focused, authentic',
    focus: 'Tactile product experience, daily lifestyle fit, objection removal',
  },
  {
    type: 'Local Business',
    tone: 'Friendly, community-oriented, trustworthy, approachable',
    focus: 'Street-level relevance, sensory craft, skip-the-line convenience',
  },
  {
    type: 'SaaS Brand',
    tone: 'Helpful, intelligent, clear, problem-solving, modern',
    focus: 'Workflow clarity, zero-bloat UI proof, concrete time/friction relief',
  },
  {
    type: 'Premium Brand',
    tone: 'Sophisticated, minimal, aspirational, confident',
    focus: 'Craftsmanship, material quality, quiet confidence without exaggeration',
  },
  {
    type: 'Creator Brand',
    tone: 'Personal, casual, story-driven, authentic',
    focus: 'Candid behind-the-scenes workflow, anti-hype honesty, peer connection',
  },
];

export const TestCasesOverview: React.FC<TestCasesOverviewProps> = ({
  packs,
  onOpenPack,
  onCloneToGenerator,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const builtInPacks = packs.filter((p) => p.isBuiltIn);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-12">
      <section className="space-y-3 border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-slate-500">
          Multi-Vertical Validation · 4 Business Models
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 max-w-2xl text-balance">
          Cross-Category UGC Ad Test Cases
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Each test case demonstrates how creative strategy, hook psychology, smartphone filming
          direction, brand voice, and platform adaptations shift across D2C hardware, local
          neighborhood retail, B2B SaaS, and independent creator education.
        </p>
      </section>

      {/* 4 Test Case Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {builtInPacks.map((pack, index) => {
          const imgFailed = failedImages[pack.id];
          return (
            <article
              key={pack.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-200">
                  {pack.imageUrl && !imgFailed ? (
                    <img
                      src={pack.imageUrl}
                      alt={`${pack.brief.productName} editorial visual`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [pack.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-slate-500 bg-gradient-to-br from-slate-100 to-slate-200">
                      <Layers className="w-8 h-8 mb-2 text-slate-400" aria-hidden="true" />
                      <span className="text-sm font-semibold text-slate-700">
                        {pack.brief.productName}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-xs text-slate-500 font-medium">
                      Test Case 0{index + 1} · {pack.intake.businessType} · {pack.intake.price}
                    </p>
                    <h2 className="text-xl font-bold text-slate-900">
                      {pack.brief.productName}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pack.intake.productDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2 text-sm">
                    <div>
                      <span className="font-semibold text-slate-800">Positioning Angle: </span>
                      <span className="text-slate-600">
                        {pack.strategy.creativePositioningAngle}
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800">Primary Goal: </span>
                      <span className="text-slate-600">
                        {pack.strategy.primaryConversionGoal}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 pt-1 tabular-nums">
                      <span>{pack.hooks.length} Hooks</span>
                      <span aria-hidden="true">·</span>
                      <span>{pack.scripts.length} Full Scripts</span>
                      <span aria-hidden="true">·</span>
                      <span>4 Platforms</span>
                      <span aria-hidden="true">·</span>
                      <span>Avg QA {pack.qualityAssuranceSummary.averageScore.toFixed(1)}/10</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onCloneToGenerator(pack)}
                  className="text-xs font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Load in Generator
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPack(pack.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Open Content Pack</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Brand Voice Adaptation Comparison Matrix */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">
            How Copy & Strategy Adapt by Business Type
          </h2>
          <p className="text-sm text-slate-600">
            Voice calibration rules applied automatically across all 5 brand archetypes.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Business Archetype</th>
                <th className="py-3 px-4">Required Brand Tone</th>
                <th className="py-3 px-4">Primary Creative Focus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {VOICE_MATRIX.map((row) => (
                <tr key={row.type} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 font-semibold text-slate-900 whitespace-nowrap">
                    {row.type}
                  </td>
                  <td className="py-3.5 px-4 text-slate-700">{row.tone}</td>
                  <td className="py-3.5 px-4 text-slate-600">{row.focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
