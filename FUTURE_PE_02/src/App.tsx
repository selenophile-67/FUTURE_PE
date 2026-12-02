import { useEffect, useMemo, useState } from 'react';
import { TopBar, type StudioTab } from './components/TopBar';
import { PackViewer } from './components/PackViewer';
import { IntakeGenerator } from './components/IntakeGenerator';
import { TestCasesOverview } from './components/TestCasesOverview';
import { RepoExplorer } from './components/RepoExplorer';
import { BUILT_IN_TEST_CASES } from './data/testCases';
import type { HookItem, ProductIntakeForm, UgcContentPack } from './types/ugc';

const STORAGE_KEY = 'ugc_ad_studio_custom_packs_v1';

export default function App() {
  const [customPacks, setCustomPacks] = useState<UgcContentPack[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore malformed storage
    }
    return [];
  });

  const [activeTab, setActiveTab] = useState<StudioTab>('viewer');
  const [activePackId, setActivePackId] = useState<string>(BUILT_IN_TEST_CASES[0].id);
  const [generatorInitialForm, setGeneratorInitialForm] = useState<
    ProductIntakeForm | undefined
  >(undefined);
  const [generatorKey, setGeneratorKey] = useState<number>(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customPacks));
    } catch {
      // Ignore storage quota errors
    }
  }, [customPacks]);

  const allPacks = useMemo(
    () => [...customPacks, ...BUILT_IN_TEST_CASES],
    [customPacks]
  );

  const activePack = useMemo(
    () => allPacks.find((p) => p.id === activePackId) ?? BUILT_IN_TEST_CASES[0],
    [allPacks, activePackId]
  );

  const handlePackGenerated = (newPack: UgcContentPack) => {
    setCustomPacks((prev) => [newPack, ...prev]);
    setActivePackId(newPack.id);
    setActiveTab('viewer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAppendHooks = (packId: string, newHooks: HookItem[]) => {
    const customExists = customPacks.some((p) => p.id === packId);
    if (customExists) {
      setCustomPacks((prev) =>
        prev.map((p) =>
          p.id === packId ? { ...p, hooks: [...p.hooks, ...newHooks] } : p
        )
      );
      return;
    }

    // Clone built-in pack as a custom workspace copy if user expands hooks on a preset
    const basePack = BUILT_IN_TEST_CASES.find((p) => p.id === packId);
    if (basePack) {
      const forkedPack: UgcContentPack = {
        ...basePack,
        id: `pack-${Date.now()}`,
        isBuiltIn: false,
        brief: {
          ...basePack.brief,
          productName: `${basePack.brief.productName} (Expanded)`,
        },
        hooks: [...basePack.hooks, ...newHooks],
      };
      setCustomPacks((prev) => [forkedPack, ...prev]);
      setActivePackId(forkedPack.id);
    }
  };

  const handleDeleteCustomPack = (packId: string) => {
    setCustomPacks((prev) => prev.filter((p) => p.id !== packId));
    if (activePackId === packId) {
      setActivePackId(BUILT_IN_TEST_CASES[0].id);
    }
  };

  const handleCloneToGenerator = (pack: UgcContentPack) => {
    setGeneratorInitialForm({ ...pack.intake });
    setGeneratorKey((k) => k + 1);
    setActiveTab('generator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateNew = () => {
    setGeneratorInitialForm(undefined);
    setGeneratorKey((k) => k + 1);
    setActiveTab('generator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onCreateNew={handleCreateNew}
      />

      <div className="flex-1">
        {activeTab === 'viewer' && (
          <PackViewer
            packs={allPacks}
            activePack={activePack}
            onSelectPack={setActivePackId}
            onAppendHooks={handleAppendHooks}
            onDeleteCustomPack={handleDeleteCustomPack}
            onCloneToGenerator={handleCloneToGenerator}
          />
        )}

        {activeTab === 'generator' && (
          <IntakeGenerator
            key={generatorKey}
            initialForm={generatorInitialForm}
            presets={BUILT_IN_TEST_CASES}
            onPackGenerated={handlePackGenerated}
          />
        )}

        {activeTab === 'cases' && (
          <TestCasesOverview
            packs={allPacks}
            onOpenPack={(id) => {
              setActivePackId(id);
              setActiveTab('viewer');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onCloneToGenerator={handleCloneToGenerator}
          />
        )}

        {activeTab === 'prompts' && (
          <RepoExplorer activePack={activePack} mode="prompts" />
        )}

        {activeTab === 'repo' && (
          <RepoExplorer activePack={activePack} mode="repo" />
        )}
      </div>

      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>UGC Ad Studio — AI Content Marketing & Script Workbench</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('cases')}
              className="hover:text-slate-900 cursor-pointer"
            >
              4 Industry Test Cases
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('prompts')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Master Prompt System
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('repo')}
              className="hover:text-slate-900 cursor-pointer"
            >
              GitHub Repository Bundle
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
