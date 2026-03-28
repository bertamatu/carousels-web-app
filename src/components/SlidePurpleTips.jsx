import '../styles/slide-purple-tips.css';
import AppStoreBadge from './AppStoreBadge';

/**
 * "Purple Tips" template - deep purple carousel with cover + numbered step cards.
 *
 * Cover slide:  slide.layout === "cover"
 * Step card:    slide.number + slide.title + slide.body  (+ optional slide.imageUrl)
 */

function SlideFooter({ config, index, total }) {
  return (
    <footer className="spt__footer">
      {config.logoUrl && (
        <img
          src={config.logoUrl}
          alt={config.appName || 'logo'}
          className="spt__footer-logo"
          crossOrigin="anonymous"
        />
      )}
      <AppStoreBadge size={200} imageUrl={config.badgeUrl} />
      <span className="spt__slide-count">{index + 1} / {total}</span>
    </footer>
  );
}

export default function SlidePurpleTips({ slide, config, index, total, slideRef }) {
  const isPortrait = config.aspectRatio === '4:5';
  const isCover = slide.layout === 'cover';
  const baseClass = `spt ${isPortrait ? 'spt--portrait' : ''}`;

  if (isCover) {
    return (
      <div ref={slideRef} className={`${baseClass} spt--cover`}>
        {/* Decorative arrow */}
        <div className="spt__arrow-deco" />

        <div className="spt__cover-content">
          <h1 className="spt__cover-title">
            {config.coverTitle || 'YOU HAVE TO KNOW'}
          </h1>
          <div className="spt__cover-cta">
            {config.coverCta || 'START A BUSINESS'}
          </div>
          {slide.body && <p className="spt__cover-body">{slide.body}</p>}
        </div>

        <div className="spt__cover-image-wrap">
          {slide.imageUrl ? (
            <img
              src={slide.imageUrl}
              alt=""
              className="spt__cover-img"
              crossOrigin="anonymous"
            />
          ) : (
            <div className="spt__img-placeholder spt__img-placeholder--circle" />
          )}
        </div>

        <SlideFooter config={config} index={index} total={total} />
      </div>
    );
  }

  // Auto-number from index if not supplied (skip cover at index 0)
  const displayNumber = slide.number ?? String(index).padStart(2, '0');

  return (
    <div ref={slideRef} className={`${baseClass} spt--card`}>
      {/* Decorative arrow at top */}
      <div className="spt__arrow-deco" />

      {/* Step number badge */}
      <div className="spt__number-badge">{displayNumber}</div>

      {/* Text content */}
      <main className="spt__body">
        {slide.title && <h2 className="spt__title">{slide.title}</h2>}
        {slide.body  && <p  className="spt__text">{slide.body}</p>}
      </main>

      {/* Image area */}
      <div className="spt__image-area">
        {slide.imageUrl ? (
          <img
            src={slide.imageUrl}
            alt=""
            className="spt__card-img"
            crossOrigin="anonymous"
          />
        ) : (
          <div className="spt__img-placeholder" />
        )}
      </div>

      <SlideFooter config={config} index={index} total={total} />
    </div>
  );
}
