/**
 * Parses a JSON string into a validated carousel data structure.
 * Expected shape:
 *   { config: { appName, appStoreUrl, logoUrl, aspectRatio }, slides: [...] }
 * OR just an array of slides (config will be empty defaults).
 */
export function parseCarouselJSON(raw) {
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error('Invalid JSON - check your syntax and try again.');
  }

  // Accept bare array (slides only, no config)
  if (Array.isArray(parsed)) {
    parsed = { slides: parsed };
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Expected a JSON object or array.');
  }

  const slides = parsed.slides;
  if (!Array.isArray(slides) || slides.length === 0) {
    throw new Error('JSON must have a "slides" array with at least one item.');
  }

  // Validate each slide has at least a title, body, or a recognised layout type
  slides.forEach((slide, i) => {
    if (!slide.title && !slide.body && !slide.layout) {
      throw new Error(`Slide ${i + 1} must have a "title", "body", or "layout" field.`);
    }
  });

  const config = {
    appName: '',
    appStoreUrl: '',
    logoUrl: '',
    aspectRatio: '1:1',
    template: '',       // e.g. "purple-tips"
    coverTitle: '',     // used by purple-tips cover slide
    coverCta: '',       // CTA badge text on cover
    badgeUrl: '',       // absolute URL to your App Store badge image (optional)
    ...(parsed.config || {}),
  };

  return { config, slides };
}
