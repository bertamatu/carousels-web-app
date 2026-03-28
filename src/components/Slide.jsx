import '../styles/slide.css';
import SlidePurpleTips from './SlidePurpleTips';
import SlideGreenSwipe from './SlideGreenSwipe';

/**
 * Renders a single carousel slide at full resolution (1080px wide).
 * Scaled down visually via CSS transform in the preview.
 *
 * Routes to a template component based on config.template:
 *   "purple-tips"  → SlidePurpleTips
 *   "green-swipe"  → SlideGreenSwipe
 *   (default)      → built-in dark layout
 */
export default function Slide({ slide, config, index, total, slideRef }) {
  if (config.template === 'purple-tips') {
    return (
      <SlidePurpleTips
        slide={slide}
        config={config}
        index={index}
        total={total}
        slideRef={slideRef}
      />
    );
  }

  if (config.template === 'green-swipe') {
    return (
      <SlideGreenSwipe
        slide={slide}
        config={config}
        index={index}
        total={total}
        slideRef={slideRef}
      />
    );
  }

  const isPortrait = config.aspectRatio === '4:5';
  const initial = config.appName ? config.appName[0].toUpperCase() : '?';
  const hasBg = Boolean(slide.backgroundImage);

  // overlayOpacity on the slide overrides the CSS gradient (0 = none, 1 = full black)
  const overlayStyle = slide.overlayOpacity !== undefined
    ? { background: `rgba(0,0,0,${slide.overlayOpacity})` }
    : {};

  return (
    <div
      ref={slideRef}
      className={`slide ${isPortrait ? 'slide--portrait' : ''} ${hasBg ? 'slide--has-bg' : ''}`}
    >
      {hasBg && (
        <>
          <img
            src={slide.backgroundImage}
            alt=""
            className="slide__bg-image"
            crossOrigin="anonymous"
          />
          <div className="slide__bg-overlay" style={overlayStyle} />
        </>
      )}
      <div className="slide__accent-bar" />

      {/* Header */}
      <header className="slide__header">
        {config.logoUrl ? (
          <img
            src={config.logoUrl}
            alt={config.appName}
            className="slide__logo"
            crossOrigin="anonymous"
          />
        ) : (
          <div className="slide__logo-placeholder">{initial}</div>
        )}
        <span className="slide__app-name">{config.appName || 'App Name'}</span>
        <span className="slide__slide-count">{index + 1} / {total}</span>
      </header>

      {/* Content */}
      <main className="slide__body">
        {slide.title && <h1 className="slide__title">{slide.title}</h1>}
        {slide.body  && <p  className="slide__text">{slide.body}</p>}
      </main>

      {/* Footer */}
      <footer className="slide__footer">
        <span className="slide__url">
          {config.appStoreUrl || 'apps.apple.com/your-app'}
        </span>
      </footer>
    </div>
  );
}
