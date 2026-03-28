import { useRef, useState } from 'react';

/**
 * Handles file upload (drag & drop or click) and paste textarea.
 * Calls onLoad(rawJsonString) when input is ready.
 */
export default function FileInput({ onLoad, error }) {
  const fileInputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [pasteValue, setPasteValue] = useState('');

  function readFile(file) {
    if (!file || !file.name.endsWith('.json')) {
      onLoad(null, 'Please upload a .json file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => onLoad(e.target.result);
    reader.readAsText(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    readFile(file);
  }

  function handleFileChange(e) {
    readFile(e.target.files[0]);
    e.target.value = '';
  }

  function handlePasteLoad() {
    if (pasteValue.trim()) onLoad(pasteValue.trim());
  }

  return (
    <div className="input-panel">
      {/* Drop zone */}
      <div
        className={`input-panel__drop-zone ${dragging ? 'input-panel__drop-zone--active' : ''}`}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleFileChange}
        />
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="17 8 12 3 7 8"/>
          <line x1="12" y1="3" x2="12" y2="15"/>
        </svg>
        <span>Drop .json file here or <strong>click to upload</strong></span>
      </div>

      <div className="input-panel__divider">or</div>

      {/* Paste area */}
      <div className="input-panel__paste">
        <span className="input-panel__label">Paste JSON</span>
        <textarea
          className="input-panel__textarea"
          placeholder={'{\n  "config": { "appName": "MyApp", ... },\n  "slides": [\n    { "title": "...", "body": "..." }\n  ]\n}'}
          value={pasteValue}
          onChange={(e) => setPasteValue(e.target.value)}
          spellCheck={false}
          rows={6}
        />
        <button
          className="btn"
          onClick={handlePasteLoad}
          disabled={!pasteValue.trim()}
        >
          Load JSON
        </button>
      </div>
    </div>
  );
}
