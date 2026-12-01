import { syncActiveContent, state, importMultipleFiles } from './files.js';
import { showToast, appendOutput } from './main.js';

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function initFileIOHandlers() {
  document.getElementById('import-btn').addEventListener('click', () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.py,text/x-python';
    input.multiple = true;
    input.onchange = async (e) => {
      const files = Array.from(e.target.files).map(f => ({ file: f, path: f.name }));
      const r = await importMultipleFiles(files);
      showToast(`📥 ${r.imported} importados · ${r.skipped} saltados`, 'info');
    };
    input.click();
  });

  document.getElementById('export-btn').addEventListener('click', () => {
    syncActiveContent();
    const f = state.files.find(x => x.id === state.activeId);
    if (!f) return;
    const blob = new Blob([f.content], { type: 'text/x-python;charset=utf-8' });
    downloadBlob(blob, f.name);
    showToast(`📤 "${f.name}" exportado`, 'info');
  });
}
