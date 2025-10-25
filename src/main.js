import * as monaco from 'monaco-editor';
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import JsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker';
import CssWorker from 'monaco-editor/esm/vs/language/css/css.worker?worker';
import HtmlWorker from 'monaco-editor/esm/vs/language/html/html.worker?worker';
import TsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';

self.MonacoEnvironment = {
  getWorker(_, label) {
    switch (label) {
      case 'json': return new JsonWorker();
      case 'css':
      case 'scss':
      case 'less': return new CssWorker();
      case 'html':
      case 'handlebars':
      case 'razor': return new HtmlWorker();
      case 'typescript':
      case 'javascript': return new TsWorker();
      default: return new EditorWorker();
    }
  }
};

const originalText = `{
  "age": 1,
  "name": "demo",
  "version": "1.0.0",
  "list": [1,2,3]
}`;
const modifiedText = `{
  "name": "demo-app",
  "version": "1.1.0",
  "list": [1,2,3,4]
}`;

const originalModel = monaco.editor.createModel(originalText, 'json');
const modifiedModel = monaco.editor.createModel(modifiedText, 'json');

const diffContainer = document.getElementById('diff');
const diffEditor = monaco.editor.createDiffEditor(diffContainer, {
  theme: 'vs-dark',
  readOnly: true,
  renderSideBySide: true,
  automaticLayout: true,
  originalEditable: true,
  diffAlgorithm: 'advanced',
  ignoreTrimWhitespace: true,
});

// 当 diff 计算完成时更新报告

diffEditor.setModel({ original: originalModel, modified: modifiedModel });

// UI controls
const left = document.getElementById('left');
const right = document.getElementById('right');
const btnCompare = document.getElementById('btnCompare');
const btnSwap = document.getElementById('btnSwap');
const optIgnoreTrim = document.getElementById('optIgnoreTrim');
const themeSel = document.getElementById('theme');
const langSel = document.getElementById('language');
const btnReport = null;
const reportArea = null;
const btnCopyReport = null;

// Prefill sample
left.value = originalText;
right.value = modifiedText;

function applyDiff() {
  const lang = langSel.value;
  const orig = left.value;
  const mod = right.value;

  const current = diffEditor.getModel();
  if (current?.original) current.original.dispose();
  if (current?.modified) current.modified.dispose();

  const o = monaco.editor.createModel(orig, lang);
  const m = monaco.editor.createModel(mod, lang);
  diffEditor.setModel({ original: o, modified: m });
  diffEditor.updateOptions({ ignoreTrimWhitespace: optIgnoreTrim.checked });
}

btnCompare.addEventListener('click', applyDiff);
btnSwap.addEventListener('click', () => {
  const l = left.value;
  left.value = right.value;
  right.value = l;
  applyDiff();
});

themeSel.addEventListener('change', () => {
  monaco.editor.setTheme(themeSel.value);
});

window.addEventListener('resize', () => diffEditor.layout());

// First render based on textareas
applyDiff();
