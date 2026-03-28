import { toPng } from 'html-to-image';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

/**
 * Captures all slide DOM nodes as PNGs and zips them for download.
 * @param {HTMLElement[]} nodes  - array of slide DOM refs
 * @param {string} appName      - used for the zip filename
 */
export async function exportAllSlides(nodes, appName = 'carousel') {
  const zip = new JSZip();
  const folder = zip.folder('slides');
  const name = appName.toLowerCase().replace(/\s+/g, '-');

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    if (!node) continue;

    const dataUrl = await toPng(node, {
      cacheBust: true,
      pixelRatio: 1, // nodes are already 1080px, no need to upscale
    });

    const base64 = dataUrl.split(',')[1];
    folder.file(`${name}-slide-${String(i + 1).padStart(2, '0')}.png`, base64, {
      base64: true,
    });
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, `${name}-carousel.zip`);
}
