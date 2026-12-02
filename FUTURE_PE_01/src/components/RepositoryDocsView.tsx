import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, FileText, FolderArchive } from 'lucide-react';
import { buildRepoDeliverables } from '../data/deliverables';
import { downloadRepositoryZip, downloadTextFile } from '../utils/exportRepo';

interface RepositoryDocsViewProps {
  scope: 'prompts' | 'docs';
}

export const RepositoryDocsView: React.FC<RepositoryDocsViewProps> = ({ scope }) => {
  const allDocs = useMemo(() => buildRepoDeliverables(), []);

  const filteredDocs = useMemo(() => {
    if (scope === 'prompts') {
      return allDocs.filter((d) =>
        ['prompts', 'templates', 'outputs'].includes(d.folder)
      );
    }
    return allDocs.filter((d) => ['root', 'documentation', 'examples'].includes(d.folder));
  }, [allDocs, scope]);

  const [selectedPath, setSelectedPath] = useState<string>(filteredDocs[0]?.path || '');
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [isZipping, setIsZipping] = useState(false);

  const activeDoc =
    filteredDocs.find((d) => d.path === selectedPath) || filteredDocs[0];

  const handleCopy = async () => {
    if (!activeDoc) return;
    try {
      await navigator.clipboard.writeText(activeDoc.content);
      setCopiedPath(activeDoc.path);
      setTimeout(() => setCopiedPath(null), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleZipExport = async () => {
    setIsZipping(true);
    try {
      await downloadRepositoryZip();
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {scope === 'prompts'
              ? 'Prompt System & Input Templates (Deliverables 1–3)'
              : 'Project Documentation & Repository Blueprint (Deliverables 5–6)'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {scope === 'prompts'
              ? 'Reusable Master Prompt, section sub-prompts, 16-field intake questionnaire, and sample output.'
              : 'Workflow documentation, prompt engineering logic, cross-industry test findings, and full GitHub repository bundle.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleZipExport}
          disabled={isZipping}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
        >
          <FolderArchive className="w-4 h-4" aria-hidden="true" />
          {isZipping ? 'Packaging Zip...' : 'Download Full Repository (.zip)'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* File Tree Sidebar */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="px-2 pb-2 border-b border-slate-100">
            <h2 className="text-xs font-semibold text-slate-500">
              AI-Website-Copy-Generator /
            </h2>
          </div>

          <div className="space-y-1">
            {filteredDocs.map((doc) => {
              const isSelected = activeDoc?.path === doc.path;
              return (
                <button
                  key={doc.path}
                  type="button"
                  onClick={() => setSelectedPath(doc.path)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-start gap-2.5 ${
                    isSelected
                      ? 'bg-blue-50 text-blue-900 border border-blue-200'
                      : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <FileText
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isSelected ? 'text-blue-700' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">{doc.title}</div>
                    <div className="text-[11px] font-mono text-slate-500 truncate">
                      {doc.path}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Markdown Document Viewer */}
        {activeDoc && (
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-slate-200 bg-slate-50">
              <div className="min-w-0">
                <div className="font-mono text-xs text-slate-500 truncate">{activeDoc.path}</div>
                <h2 className="text-base font-semibold text-slate-900 mt-0.5">
                  {activeDoc.title}
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">{activeDoc.description}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap"
                >
                  {copiedPath === activeDoc.path ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {copiedPath === activeDoc.path ? 'Copied' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      activeDoc.path.split('/').pop() || 'document.md',
                      activeDoc.content
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Download
                </button>
              </div>
            </div>

            <div className="p-6 bg-slate-950 text-slate-100 overflow-x-auto max-h-[680px]">
              <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap">
                {activeDoc.content}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
