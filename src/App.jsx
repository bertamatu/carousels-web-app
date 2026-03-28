import { useRef, useState } from 'react';
import './styles/theme.css';
import './styles/app.css';
import FileInput from './components/FileInput';
import InfoPanel from './components/InfoPanel';
import Slide from './components/Slide';
import { parseCarouselJSON } from './utils/parseInput';
import { exportAllSlides } from './utils/exportSlides';

// Preview scale: render at 1080px, display smaller
const PREVIEW_WIDTH = 280;

export default function App() {
  const [carousel, setCarousel] = useState(null); // { config, slides }
  const [ratio, setRatio] = useState('1:1');
  const [error, setError] = useState('');
  const [exporting, setExporting] = useState(false);
  const slideRefs = useRef([]);

  function handleLoad(raw, fileError) {
    setError('');
    if (fileError) { setError(fileError); return; }
    try {
      const data = parseCarouselJSON(raw);
      // UI ratio toggle overrides config default unless config specifies it
      setRatio(data.config.aspectRatio || '1:1');
      setCarousel(data);
    } catch (e) {
      setError(e.message);
    }
  }

  function handleRatioChange(r) {
    setRatio(r);
    if (carousel) {
      setCarousel((prev) => ({
        ...prev,
        config: { ...prev.config, aspectRatio: r },
      }));
    }
  }

  async function handleExport() {
    if (!carousel) return;
    setExporting(true);
    try {
      await exportAllSlides(
        slideRefs.current.filter(Boolean),
        carousel.config.appName
      );
    } catch (e) {
      setError('Export failed: ' + e.message);
    } finally {
      setExporting(false);
    }
  }

  // Compute preview dimensions
  const slideW = 1080;
  const slideH = ratio === '4:5' ? 1350 : 1080;
  const scale = PREVIEW_WIDTH / slideW;
  const previewHeight = slideH * scale;

  return (
    <>
      {/* Toolbar */}
      <div className="toolbar">
        <span className="toolbar__title">Carousels</span>

        <div className="ratio-toggle">
          <button
            className={`ratio-toggle__btn ${ratio === '1:1' ? 'ratio-toggle__btn--active' : ''}`}
            onClick={() => handleRatioChange('1:1')}
          >
            1:1
          </button>
          <button
            className={`ratio-toggle__btn ${ratio === '4:5' ? 'ratio-toggle__btn--active' : ''}`}
            onClick={() => handleRatioChange('4:5')}
          >
            4:5
          </button>
        </div>

        <div className="toolbar__spacer" />

        {carousel && (
          <span className="slide-count-badge">
            {carousel.slides.length} slide{carousel.slides.length !== 1 ? 's' : ''}
          </span>
        )}

        <button
          className="btn btn--primary"
          onClick={handleExport}
          disabled={!carousel || exporting}
        >
          {exporting ? 'Exporting…' : 'Download ZIP'}
        </button>
      </div>

      {/* Info panel */}
      <InfoPanel />

      {/* File input */}
      <FileInput onLoad={handleLoad} />

      {/* Error */}
      {error && <div className="input-error">{error}</div>}

      {/* Slide previews */}
      <div className={`preview-area ${!carousel ? 'preview-area--empty' : ''}`}>
        {!carousel ? (
          <>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.2">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <path d="M3 9h18M9 21V9"/>
            </svg>
            <span>Upload or paste a JSON file to preview your carousel</span>
          </>
        ) : (
          carousel.slides.map((slide, i) => {
            // Ensure refs array is sized correctly
            if (slideRefs.current.length !== carousel.slides.length) {
              slideRefs.current = Array(carousel.slides.length).fill(null);
            }
            return (
              <div key={i} className="preview-wrapper">
                <span className="preview-wrapper__label">Slide {i + 1}</span>
                <div
                  className="preview-box"
                  style={{ width: PREVIEW_WIDTH, height: previewHeight }}
                >
                  <div
                    className="preview-scale"
                    style={{
                      transform: `scale(${scale})`,
                      transformOrigin: 'top left',
                      width: slideW,
                      height: slideH,
                    }}
                  >
                    <Slide
                      slide={slide}
                      config={carousel.config}
                      index={i}
                      total={carousel.slides.length}
                      slideRef={(el) => { slideRefs.current[i] = el; }}
                    />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </>
  );
}
