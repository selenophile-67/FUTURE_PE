import JSZip from 'jszip';
import { buildRepoDeliverables } from '../data/deliverables';

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export async function downloadRepositoryZip(): Promise<void> {
  try {
    const response = await fetch('/api/export-project');
    if (response.ok) {
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'FUTURE_PE_01.zip';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
      return;
    }
  } catch {
    // Fallback to client-side deliverables archive if server bundle endpoint is unreachable
  }

  const zip = new JSZip();
  const root = zip.folder('FUTURE_PE_01');
  if (!root) return;

  const docs = buildRepoDeliverables();
  for (const doc of docs) {
    root.file(doc.path, doc.content);
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'FUTURE_PE_01.zip';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
