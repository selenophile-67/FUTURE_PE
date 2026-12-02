import React, { useEffect, useState } from 'react';
import { AlertCircle, Check, Copy, Download, FolderArchive } from 'lucide-react';
import { BusinessIntakeForm, EMPTY_BUSINESS_INPUT } from './components/BusinessIntakeForm';
import { LiveSitePreview } from './components/LiveSitePreview';
import { RepositoryDocsView } from './components/RepositoryDocsView';
import { StructuredCopyView } from './components/StructuredCopyView';
import { TestCasesView } from './components/TestCasesView';
import { INDUSTRY_TEST_CASES } from './data/testCases';
import type { BusinessInput, GeneratedWebsiteCopy } from './types/copy';
import { downloadRepositoryZip, downloadTextFile } from './utils/exportRepo';
import { formatWebsiteCopyToMarkdown } from './utils/markdownFormatter';

type NavTab = 'generator' | 'test-cases' | 'prompts' | 'docs';
type OutputTab = 'structured' | 'preview' | 'markdown';

const STORAGE_INPUT_KEY = 'localcopy_studio_input_v1';
const STORAGE_OUTPUT_KEY = 'localcopy_studio_output_v1';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavTab>('generator');
  const [outputTab, setOutputTab] = useState<OutputTab>('structured');

  const [input, setInput] = useState<BusinessInput>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_INPUT_KEY);
      if (saved) return JSON.parse(saved) as BusinessInput;
    } catch {
      // Ignore storage read errors
    }
    return INDUSTRY_TEST_CASES[0].input;
  });

  const [generatedCopy, setGeneratedCopy] = useState<GeneratedWebsiteCopy | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_OUTPUT_KEY);
      if (saved) return JSON.parse(saved) as GeneratedWebsiteCopy;
    } catch {
      // Ignore storage read errors
    }
    return INDUSTRY_TEST_CASES[0].output;
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedMd, setCopiedMd] = useState(false);
  const [isZipping, setIsZipping] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_INPUT_KEY, JSON.stringify(input));
    } catch {
      // Ignore storage write errors
    }
  }, [input]);

  useEffect(() => {
    try {
      if (generatedCopy) {
        localStorage.setItem(STORAGE_OUTPUT_KEY, JSON.stringify(generatedCopy));
      } else {
        localStorage.removeItem(STORAGE_OUTPUT_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
  }, [generatedCopy]);

  const handleGenerate = async () => {
    setErrorMsg(null);
    setIsGenerating(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      const payload = (await response.json()) as {
        copy?: GeneratedWebsiteCopy;
        error?: string;
      };

      if (!response.ok || !payload.copy) {
        throw new Error(
          payload.error || 'Unable to generate website copy right now. Please try again.'
        );
      }

      setGeneratedCopy(payload.copy);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Network error while contacting the copy generator.';
      setErrorMsg(message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleResetForm = () => {
    setInput(EMPTY_BUSINESS_INPUT);
    setGeneratedCopy(null);
    setErrorMsg(null);
  };

  const handleLoadTestCaseIntoGenerator = (nextInput: BusinessInput) => {
    const matched = INDUSTRY_TEST_CASES.find(
      (tc) => tc.input.businessName === nextInput.businessName
    );
    setInput(nextInput);
    if (matched) {
      setGeneratedCopy(matched.output);
    }
    setErrorMsg(null);
    setActiveNav('generator');
  };

  const handleExportZip = async () => {
    setIsZipping(true);
    try {
      await downloadRepositoryZip();
    } finally {
      setIsZipping(false);
    }
  };

  const markdownOutput = generatedCopy ? formatWebsiteCopyToMarkdown(generatedCopy) : '';

  const handleCopyMarkdown = async () => {
    if (!markdownOutput) return;
    try {
      await navigator.clipboard.writeText(markdownOutput);
      setCopiedMd(true);
      setTimeout(() => setCopiedMd(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const matchedShowcase = generatedCopy
    ? INDUSTRY_TEST_CASES.find(
        (tc) =>
          tc.input.businessName.toLowerCase() ===
          generatedCopy.businessProfile.businessName.toLowerCase()
      )
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveNav('generator')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            LocalCopy Studio
          </button>

          <nav aria-label="Primary navigation" className="flex items-center gap-6 overflow-x-auto">
            {(
              [
                { id: 'generator', label: 'Generator' },
                { id: 'test-cases', label: 'Test Cases' },
                { id: 'prompts', label: 'Prompts' },
                { id: 'docs', label: 'Docs' },
              ] as const
            ).map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  className={`py-5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'border-blue-700 text-slate-900'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0 hidden sm:flex items-center">
            <button
              type="button"
              onClick={handleExportZip}
              disabled={isZipping}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              <FolderArchive className="w-3.5 h-3.5" aria-hidden="true" />
              {isZipping ? 'Packaging...' : 'Export Repo (.zip)'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-8">
        {activeNav === 'generator' && (
          <div className="space-y-6">
            {/* Editorial Intro Strip */}
            <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200">
              <div className="max-w-3xl space-y-1">
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
                  AI Website Copy Generator for Local Businesses
                </h1>
                <p className="text-sm text-slate-600">
                  Capture 16 business details and generate conversion-focused homepage copy,
                  dedicated service pages, CTA variations, FAQs, and local SEO metadata.
                </p>
              </div>
              <div className="text-xs text-slate-500">
                7-step workflow · Zero-fabrication guardrails · Local SEO ready
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              {/* Left Column: 16-Field Intake */}
              <div className="xl:col-span-5">
                <BusinessIntakeForm
                  value={input}
                  onChange={setInput}
                  onGenerate={handleGenerate}
                  onReset={handleResetForm}
                  isGenerating={isGenerating}
                />
              </div>

              {/* Right Column: Generated Output Canvas */}
              <div className="xl:col-span-7 space-y-5">
                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-900"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Generation Failed</p>
                      <p className="mt-0.5 text-xs text-red-800">{errorMsg}</p>
                    </div>
                  </div>
                )}

                {/* Output Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-3">
                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                    {(
                      [
                        { id: 'structured', label: 'Structured Copy' },
                        { id: 'preview', label: 'Live Site Preview' },
                        { id: 'markdown', label: 'Raw Markdown' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setOutputTab(tab.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          outputTab === tab.id
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={!generatedCopy}
                      onClick={handleCopyMarkdown}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap disabled:opacity-50"
                    >
                      {copiedMd ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {copiedMd ? 'Copied' : 'Copy Markdown'}
                    </button>

                    <button
                      type="button"
                      disabled={!generatedCopy}
                      onClick={() => {
                        const slug =
                          generatedCopy?.businessProfile.businessName
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, '_')
                            .replace(/^_|_$/g, '') || 'website_copy';
                        downloadTextFile(`${slug}_copy.md`, markdownOutput);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap disabled:opacity-50"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      Download .md
                    </button>
                  </div>
                </div>

                {/* Loading Skeleton */}
                {isGenerating && (
                  <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6 animate-pulse">
                    <div className="space-y-2">
                      <div className="h-4 w-40 bg-slate-200 rounded" />
                      <div className="h-7 w-3/4 bg-slate-200 rounded" />
                      <div className="h-4 w-full bg-slate-100 rounded" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="h-32 bg-slate-100 rounded-lg" />
                      <div className="h-32 bg-slate-100 rounded-lg" />
                      <div className="h-32 bg-slate-100 rounded-lg" />
                    </div>
                    <div className="h-40 bg-slate-100 rounded-lg" />
                  </div>
                )}

                {/* Empty State */}
                {!isGenerating && !generatedCopy && (
                  <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
                    <h2 className="text-lg font-semibold text-slate-900">
                      Ready to Draft Your Website Copy
                    </h2>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Fill in your business details on the left or pick an industry preset, then
                      click <strong>Generate Website Copy</strong> to build your complete homepage,
                      service pages, CTAs, FAQs, and SEO package.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                      {INDUSTRY_TEST_CASES.map((tc) => (
                        <button
                          key={tc.id}
                          type="button"
                          onClick={() => handleLoadTestCaseIntoGenerator(tc.input)}
                          className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                        >
                          Load {tc.category} Example
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Populated Output */}
                {!isGenerating && generatedCopy && (
                  <>
                    {outputTab === 'structured' && <StructuredCopyView copy={generatedCopy} />}
                    {outputTab === 'preview' && (
                      <LiveSitePreview
                        copy={generatedCopy}
                        imagePath={matchedShowcase?.imagePath}
                        imageAlt={matchedShowcase?.imageAlt}
                      />
                    )}
                    {outputTab === 'markdown' && (
                      <div className="bg-slate-950 text-slate-100 border border-slate-800 rounded-xl p-6 overflow-x-auto">
                        <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap">
                          {markdownOutput}
                        </pre>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {activeNav === 'test-cases' && (
          <TestCasesView onLoadIntoGenerator={handleLoadTestCaseIntoGenerator} />
        )}

        {activeNav === 'prompts' && <RepositoryDocsView scope="prompts" />}

        {activeNav === 'docs' && <RepositoryDocsView scope="docs" />}
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>LocalCopy Studio · AI Website Copy Generator for Local Businesses</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveNav('prompts')}
              className="hover:text-slate-900 transition-colors"
            >
              Prompt System
            </button>
            <button
              type="button"
              onClick={() => setActiveNav('test-cases')}
              className="hover:text-slate-900 transition-colors"
            >
              4 Industry Tests
            </button>
            <button
              type="button"
              onClick={handleExportZip}
              className="hover:text-slate-900 transition-colors"
            >
              Download Repo ZIP
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
