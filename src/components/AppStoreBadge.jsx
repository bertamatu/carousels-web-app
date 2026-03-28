/**
 * AppStoreBadge — renders a pixel-accurate "Download on the App Store" badge.
 *
 * Props:
 *   size      - pixel width of the badge (height auto-scales).  Default: 280.
 *   imageUrl  - optional absolute URL to your own badge image. When provided
 *               the SVG drawing is skipped and your image is used instead.
 *               Must be CORS-accessible for PNG export to work.
 */
export default function AppStoreBadge({ size = 280, imageUrl }) {
  const shadow = 'drop-shadow(0 3px 10px rgba(0,0,0,0.32))';

  if (imageUrl) {
    const H = Math.round(size * 0.308);
    return (
      <img
        src={imageUrl}
        alt="Download on the App Store"
        width={size}
        height={H}
        crossOrigin="anonymous"
        style={{ display: 'block', flexShrink: 0, objectFit: 'contain', filter: shadow }}
      />
    );
  }

  // ── SVG viewBox is 260 × 80 ──────────────────────────────────────────────
  // Apple logo bounding box in path coords: x≈3.5–18, y≈-0.5–12.5
  // At scale(3.4) that's ≈49 × 44px.
  // translate(12, 18) centres it vertically in the 80px badge (y: 16–62).
  // Text x starts at 80 (≈12px gap after logo right edge ~68px).

  const VW = 230;
  const VH = 80;
  const RX = 13;
  const W  = size;
  const H  = Math.round(W * (VH / VW));

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${VW} ${VH}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', flexShrink: 0, filter: shadow }}
    >
      {/* Black pill background */}
      <rect width={VW} height={VH} rx={RX} fill="#000" />
      {/* Hairline inner border */}
      <rect
        x="0.75" y="0.75"
        width={VW - 1.5} height={VH - 1.5}
        rx={RX - 0.5}
        stroke="white" strokeOpacity="0.20" strokeWidth="1.5"
      />

      {/* ── Apple logo ─────────────────────────────────────────────────────
           viewBox cropped to the actual content area (y≈10-33 of 0-44).
           Displayed at 36×66px, vertically centred in the 80px badge.   */}
      <svg x="16" y="7" width="36" height="66" viewBox="0 10 14 23">
        <path
          d="m13.0729 17.6825a3.61 3.61 0 0 0 -1.7248 3.0365 3.5132 3.5132 0 0 0 2.1379 3.2223 8.394 8.394 0 0 1 -1.0948 2.2618c-.6816.9812-1.3943 1.9623-2.4787 1.9623s-1.3633-.63-2.613-.63c-1.2187 0-1.6525.6507-2.644.6507s-1.6834-.9089-2.4787-2.0243a9.7842 9.7842 0 0 1 -1.6628-5.2776c0-3.0984 2.014-4.7405 3.9969-4.7405 1.0535 0 1.9314.6919 2.5924.6919.63 0 1.6112-.7333 2.8092-.7333a3.7579 3.7579 0 0 1 3.1604 1.5802zm-3.7284-2.8918a3.5615 3.5615 0 0 0 .8469-2.22 1.5353 1.5353 0 0 0 -.031-.32 3.5686 3.5686 0 0 0 -2.3445 1.2084 3.4629 3.4629 0 0 0 -.8779 2.1585 1.419 1.419 0 0 0 .031.2892 1.19 1.19 0 0 0 .2169.0207 3.0935 3.0935 0 0 0 2.1586-1.1368z"
          fill="white"
        />
      </svg>

      {/* ── Text block ──────────────────────────────────────────────────────
           Both lines left-aligned at x=62 (logo right edge ~52 + 10px gap).
           "Download on the" baseline y=30  (cap-height ~11px → top ≈19)
           "App Store"        baseline y=62  (cap-height ~22px → top ≈40)
           Combined block spans y≈19–62 = 43px, centred in 80px ✓           */}

      {/* "Download on the" — small, lighter weight */}
      <text
        x="62" y="30"
        fontFamily="-apple-system, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif"
        fontSize="14"
        fontWeight="400"
        fill="white"
        letterSpacing="0.2"
      >
        Download on the
      </text>

      {/* "App Store" — large, semi-bold */}
      <text
        x="61" y="62"
        fontFamily="-apple-system, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif"
        fontSize="32"
        fontWeight="600"
        fill="white"
        letterSpacing="-0.5"
      >
        App Store
      </text>
    </svg>
  );
}
