import '../styles/slide-green-swipe.css';
import AppStoreBadge from './AppStoreBadge';

/**
 * "Green Swipe" template - rounded white cards with lime-green accents.
 *
 * Cover slide (opening):  slide.layout === "cover", not last
 * Closing slide (last):   slide.layout === "cover", index === total - 1
 * Content card:           default
 *
 * Config fields: logoUrl, appName, appStoreUrl, accentColor
 * Slide fields:  layout, number, title, subtitle, body, source, cta
 *
 * body may end with "Source: ..." - it will be auto-split and styled
 * separately. Alternatively supply a dedicated slide.source field.
 */

/** Split trailing "Source: …" citation out of body text */
function parseBody(body) {
  if (!body) return { text: '', source: '' };
  const idx = body.search(/\s+Source:\s/);
  if (idx === -1) return { text: body, source: '' };
  return {
    text: body.slice(0, idx).trim(),
    source: body.slice(idx).trim(),
  };
}

/** Header shown on every slide: brand left, compact App Store badge right */
function Header({ config, isCover }) {
  const initial = config.appName?.[0]?.toUpperCase() ?? '?';
  return (
    <header className={`sgs__header ${isCover ? 'sgs__header--cover' : ''}`}>
      {/* Left: logo + name */}
      <div className="sgs__header-brand">
        {config.logoUrl ? (
          <img
            src={config.logoUrl}
            alt={config.appName || 'logo'}
            className="sgs__logo"
            crossOrigin="anonymous"
          />
        ) : (
          <div className="sgs__logo-placeholder">{initial}</div>
        )}
        {config.appName && (
          <span className="sgs__app-name">{config.appName}</span>
        )}
      </div>

      {/* Right: compact App Store badge */}
      {config.appStoreUrl && <AppStoreBadge size={150} imageUrl={config.badgeUrl} />}
    </header>
  );
}

/** Footer: only the swipe / end-marker row */
function Footer({ isCover, index, total }) {
  const isLast = index === total - 1;
  return (
    <footer className={`sgs__footer ${isCover ? 'sgs__footer--cover' : ''}`}>
      <div className="sgs__swipe-row">
        <div className="sgs__swipe-line" />
        {isLast ? (
          <span className="sgs__end-marker" aria-label="End of carousel">■</span>
        ) : (
          <div className="sgs__swipe-content">
            <span className="sgs__swipe-arrows" aria-hidden="true">»</span>
            <span className="sgs__swipe-text"> Swipe</span>
            <span className="sgs__swipe-arrows" aria-hidden="true">»</span>
          </div>
        )}
        <div className="sgs__swipe-line" />
      </div>
    </footer>
  );
}

export default function SlideGreenSwipe({ slide, config, index, total, slideRef }) {
  const isPortrait = config.aspectRatio === '4:5';
  const isCover = slide.layout === 'cover';
  const isLast = index === total - 1;
  const baseClass = `sgs ${isPortrait ? 'sgs--portrait' : ''}`;
  const style = config.accentColor ? { '--sgs-green': config.accentColor } : {};

  // Ghost number counts content slides only - cover at index 0 is excluded,
  // so the first content slide (index 1) correctly shows 001.
  const rawNum = slide.number ?? `#${String(index).padStart(3, '0')}`;
  const ghostNum = rawNum.replace(/\D/g, '');

  const { text: bodyText, source: autoSource } = parseBody(slide.body);
  const sourceText = slide.source || autoSource;

  /* ── Closing slide (last cover) - centred brand + badge ── */
  if (isCover && isLast) {
    const initial = config.appName?.[0]?.toUpperCase() ?? '?';
    return (
      <div ref={slideRef} className={`${baseClass} sgs--cover sgs--closing`} style={style}>
        <main className="sgs__closing-body">
          {/* Big centred logo */}
          {config.logoUrl ? (
            <img
              src={config.logoUrl}
              alt={config.appName || 'logo'}
              className="sgs__closing-logo"
              crossOrigin="anonymous"
            />
          ) : (
            <div className="sgs__closing-logo-placeholder">{initial}</div>
          )}

          {/* App name */}
          {config.appName && (
            <span className="sgs__closing-name">{config.appName}</span>
          )}

          {/* Headline */}
          <h1 className="sgs__closing-title">
            {slide.title || 'Start your journey today'}
          </h1>

          {/* Call-to-action sentence */}
          <p className="sgs__closing-cta">
            {slide.cta || 'Get this app on the App Store'}
          </p>

          {/* App Store badge */}
          {config.appStoreUrl && <AppStoreBadge size={300} imageUrl={config.badgeUrl} />}
        </main>

        <Footer isCover index={index} total={total} />
      </div>
    );
  }

  /* ── Opening cover slide ── */
  if (isCover) {
    return (
      <div ref={slideRef} className={`${baseClass} sgs--cover`} style={style}>
        <Header config={config} isCover />

        <main className="sgs__cover-body">
          <h1 className="sgs__cover-title">
            {slide.title || config.coverTitle || 'Your Title Here'}
          </h1>
          {slide.cta && (
            <div className="sgs__cta-pill">{slide.cta}</div>
          )}
        </main>

        <Footer isCover index={index} total={total} />
      </div>
    );
  }

  /* ── Content card ── */
  return (
    <div ref={slideRef} className={`${baseClass} sgs--card`} style={style}>
      <Header config={config} isCover={false} />

      <div className="sgs__ghost-num" aria-hidden="true">{ghostNum}</div>

      <main className="sgs__card-body">
        {slide.title && <h2 className="sgs__title">{slide.title}</h2>}
        <div className="sgs__title-line" />
        {slide.subtitle && <p className="sgs__subtitle">{slide.subtitle}</p>}
        {bodyText && <p className="sgs__text">{bodyText}</p>}
        {sourceText && <p className="sgs__source">{sourceText}</p>}
      </main>

      <div className="sgs__semi-circle" aria-hidden="true" />

      <Footer isCover={false} index={index} total={total} />
    </div>
  );
}
