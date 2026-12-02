import React, { useMemo, useState } from 'react';
import JSZip from 'jszip';
import { Check, Copy, Download, FileText, Folder } from 'lucide-react';
import { buildRepoFiles } from '../data/repoFiles';
import type { RepoFileNode, UgcContentPack } from '../types/ugc';

interface RepoExplorerProps {
  activePack: UgcContentPack;
  mode: 'prompts' | 'repo';
}

export const RepoExplorer: React.FC<RepoExplorerProps> = ({ activePack, mode }) => {
  const allFiles = useMemo(() => buildRepoFiles(activePack), [activePack]);

  const visibleFiles = useMemo(() => {
    if (mode === 'prompts') {
      return allFiles.filter(
        (f) =>
          f.folder === 'prompts' ||
          f.folder === 'templates' ||
          f.folder === 'documentation'
      );
    }
    return allFiles;
  }, [allFiles, mode]);

  const [selectedPath, setSelectedPath] = useState<string>(() =>
    mode === 'prompts'
      ? 'AI-UGC-Content-Marketing/prompts/master_prompt.md'
      : 'AI-UGC-Content-Marketing/README.md'
  );
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [downloadingZip, setDownloadingZip] = useState(false);

  const selectedFile: RepoFileNode =
    visibleFiles.find((f) => f.path === selectedPath) ?? visibleFiles[0];

  const groupedFolders = useMemo(() => {
    const groups: Record<string, RepoFileNode[]> = {};
    visibleFiles.forEach((file) => {
      const label = file.folder === 'root' ? 'Repository Root' : `${file.folder}/`;
      if (!groups[label]) groups[label] = [];
      groups[label].push(file);
    });
    return Object.entries(groups);
  }, [visibleFiles]);

  const handleCopyFile = async () => {
    await navigator.clipboard.writeText(selectedFile.content);
    setCopiedPath(selectedFile.path);
    setTimeout(() => setCopiedPath(null), 1800);
  };

  const handleDownloadSingleFile = () => {
    const blob = new Blob([selectedFile.content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = selectedFile.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadZip = async () => {
    setDownloadingZip(true);
    try {
      const zip = new JSZip();
      allFiles.forEach((file) => {
        zip.file(file.path, file.content);
      });
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'AI-UGC-Content-Marketing.zip';
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setDownloadingZip(false);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500">
            {mode === 'prompts'
              ? 'Modular Prompt Engineering Architecture · Templates & Methodology'
              : `GitHub-Ready Repository Bundle · Active Output Synced to ${activePack.brief.productName}`}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {mode === 'prompts'
              ? 'Prompt System & Reusable Templates'
              : 'AI-UGC-Content-Marketing Repository'}
          </h1>
        </div>

        <button
          type="button"
          onClick={handleDownloadZip}
          disabled={downloadingZip}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {downloadingZip
              ? 'Packaging ZIP...'
              : 'Download Complete Repo (.zip)'}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-start">
        {/* File Tree Sidebar */}
        <aside className="bg-white border border-slate-200 rounded-xl p-4 space-y-5">
          {groupedFolders.map(([folderName, files]) => (
            <div key={folderName} className="space-y-1.5">
              <div className="flex items-center gap-1.5 px-2 text-xs font-semibold text-slate-500">
                <Folder className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span>{folderName}</span>
              </div>
              <ul className="space-y-0.5">
                {files.map((file) => {
                  const isActive = file.path === selectedFile.path;
                  return (
                    <li key={file.path}>
                      <button
                        type="button"
                        onClick={() => setSelectedPath(file.path)}
                        className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-blue-50 text-blue-800 font-semibold'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <FileText className="w-3.5 h-3.5 shrink-0 opacity-70" aria-hidden="true" />
                        <span className="truncate font-mono">{file.filename}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </aside>

        {/* File Preview Pane */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden min-w-0">
          <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-mono font-semibold text-slate-900 truncate">
                {selectedFile.path}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{selectedFile.description}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyFile}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedPath === selectedFile.path ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Markdown</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadSingleFile}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download .md</span>
              </button>
            </div>
          </div>

          <pre className="p-6 text-xs sm:text-[13px] leading-relaxed font-mono text-slate-800 overflow-x-auto whitespace-pre-wrap break-words bg-white max-h-[760px] overflow-y-auto">
            {selectedFile.content}
          </pre>
        </section>
      </div>
    </div>
  );
};
