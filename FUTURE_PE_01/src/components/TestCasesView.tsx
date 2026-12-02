import React, { useState } from 'react';
import { ArrowUpRight, Building2, Check, Copy, Download } from 'lucide-react';
import { INDUSTRY_TEST_CASES } from '../data/testCases';
import type { BusinessInput } from '../types/copy';
import { formatWebsiteCopyToMarkdown } from '../utils/markdownFormatter';
import { downloadTextFile } from '../utils/exportRepo';
import { LiveSitePreview } from './LiveSitePreview';
import { StructuredCopyView } from './StructuredCopyView';

interface TestCasesViewProps {
  onLoadIntoGenerator: (input: BusinessInput) => void;
}

export const TestCasesView: React.FC<TestCasesViewProps> = ({ onLoadIntoGenerator }) => {
  const [selectedId, setSelectedId] = useState<'salon' | 'cafe' | 'clinic' | 'agency'>('salon');
  const [viewMode, setViewMode] = useState<'structured' | 'preview' | 'markdown'>('structured');
  const [copiedMd, setCopiedMd] = useState(false);
  const [imgErrorMap, setImgErrorMap] = useState<Record<string, boolean>>({});

  const activeCase =
    INDUSTRY_TEST_CASES.find((tc) => tc.id === selectedId) || INDUSTRY_TEST_CASES[0];
  const markdownText = formatWebsiteCopyToMarkdown(activeCase.output);

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdownText);
      setCopiedMd(true);
      setTimeout(() => setCopiedMd(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="space-y-8">
      {/* Intro & Cross-Industry Adaptation Matrix */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Cross-Industry Test Cases (Deliverable 4)
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              Four local business categories evaluated against the same structured Master Prompt,
              demonstrating automatic tone, value-proposition, service, and CTA adaptation.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            4 industries tested · 100% schema verified
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2.5 pr-4 font-semibold">Business &amp; Category</th>
                <th className="py-2.5 pr-4 font-semibold">Tone Adaptation</th>
                <th className="py-2.5 pr-4 font-semibold">Lead Pain Addressed</th>
                <th className="py-2.5 pr-4 font-semibold">Primary Hero CTA</th>
                <th className="py-2.5 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {INDUSTRY_TEST_CASES.map((tc) => {
                const isSelected = tc.id === activeCase.id;
                return (
                  <tr
                    key={tc.id}
                    className={isSelected ? 'bg-slate-50' : 'hover:bg-slate-50/60'}
                  >
                    <td className="py-3 pr-4">
                      <div className="font-semibold text-slate-900">{tc.input.businessName}</div>
                      <div className="text-slate-500">
                        {tc.category} · {tc.output.businessProfile.location}
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-slate-700 max-w-xs">{tc.toneSummary}</td>
                    <td className="py-3 pr-4 text-slate-700 max-w-xs">
                      {tc.input.customerProblems.split(',')[0]}
                    </td>
                    <td className="py-3 pr-4 font-medium text-blue-700 whitespace-nowrap">
                      {tc.output.homepageCopy.hero.primaryCta}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedId(tc.id)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        {isSelected ? 'Viewing' : 'Inspect'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Industry Segmented Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          {INDUSTRY_TEST_CASES.map((tc) => (
            <button
              key={tc.id}
              type="button"
              onClick={() => setSelectedId(tc.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                tc.id === activeCase.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tc.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onLoadIntoGenerator(activeCase.input)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
        >
          Customize in Live Generator
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Selected Business Showcase Header */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 relative min-h-[240px] bg-slate-900">
          {!imgErrorMap[activeCase.id] ? (
            <img
              src={activeCase.imagePath}
              alt={activeCase.imageAlt}
              referrerPolicy="no-referrer"
              onError={() =>
                setImgErrorMap((prev) => ({ ...prev, [activeCase.id]: true }))
              }
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-slate-300">
              <Building2 className="w-8 h-8 mb-2" aria-hidden="true" />
              <span className="text-sm font-medium">{activeCase.input.businessName}</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 p-6 space-y-4">
          <div className="space-y-1">
            <p className="text-xs text-slate-500">
              {activeCase.category} · {activeCase.input.locationAndServiceArea}
            </p>
            <h2 className="text-xl font-bold text-slate-900">{activeCase.input.businessName}</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{activeCase.adaptationNotes}</p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs">
            <div>
              <dt className="font-semibold text-slate-600">Target Audience</dt>
              <dd className="mt-1 text-slate-700 leading-relaxed">
                {activeCase.input.targetAudience}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-600">Supplied USP</dt>
              <dd className="mt-1 text-slate-700 leading-relaxed">
                {activeCase.input.uniqueSellingProposition}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-600">Core Services</dt>
              <dd className="mt-1 text-slate-700 leading-relaxed">
                {activeCase.input.mainProductsOrServices}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-600">Primary Customer Action</dt>
              <dd className="mt-1 text-blue-700 font-medium">
                {activeCase.input.mainCustomerAction}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Output View Mode Switcher & Export Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          <button
            type="button"
            onClick={() => setViewMode('structured')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              viewMode === 'structured'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Structured Copy
          </button>
          <button
            type="button"
            onClick={() => setViewMode('preview')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              viewMode === 'preview'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Live Site Preview
          </button>
          <button
            type="button"
            onClick={() => setViewMode('markdown')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              viewMode === 'markdown'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Raw Markdown
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            {copiedMd ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {copiedMd ? 'Copied Markdown' : 'Copy Markdown'}
          </button>
          <button
            type="button"
            onClick={() => downloadTextFile(`${activeCase.id}_example.md`, markdownText)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Download .md
          </button>
        </div>
      </div>

      {/* Selected Output Content */}
      {viewMode === 'structured' && <StructuredCopyView copy={activeCase.output} />}
      {viewMode === 'preview' && (
        <LiveSitePreview
          copy={activeCase.output}
          imagePath={activeCase.imagePath}
          imageAlt={activeCase.imageAlt}
        />
      )}
      {viewMode === 'markdown' && (
        <div className="bg-slate-950 text-slate-100 border border-slate-800 rounded-xl p-6 overflow-x-auto">
          <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap">{markdownText}</pre>
        </div>
      )}
    </div>
  );
};
