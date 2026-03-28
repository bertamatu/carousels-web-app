import { useState } from 'react';

/* ─────────────────────────────────────────────────────────────────────────────
   PER-TEMPLATE DATA
   ───────────────────────────────────────────────────────────────────────────── */

const TEMPLATES = {
  'green-swipe': {
    label: 'Green Swipe',
    jsonExample: `{
  "config": {
    "template": "green-swipe",
    "appName": "Your App Name",
    "appStoreUrl": "apps.apple.com/app/your-app",
    "logoUrl": "https://your-cdn.com/icon.png",
    "accentColor": "#AADF00",
    "aspectRatio": "1:1"
  },
  "slides": [
    {
      "layout": "cover",
      "title": "Your Cover Headline Here",
      "cta": "Swipe To Learn"
    },
    {
      "number": "#002",
      "title": "First Point Title",
      "subtitle": "Optional Bold Sub-line",
      "body": "2-3 sentences of supporting text. Keep it direct and benefit-focused."
    },
    {
      "number": "#003",
      "title": "Second Point Title",
      "body": "Body text for this slide. Short and punchy."
    },
    {
      "number": "#004",
      "title": "Third Point Title",
      "body": "Body text for this slide."
    },
    {
      "layout": "cover",
      "title": "Download Now & Get Started",
      "cta": "Download Free"
    }
  ]
}`,
    workedExample: `{
  "config": {
    "template": "green-swipe",
    "appName": "Fast to Habit",
    "appStoreUrl": "apps.apple.com/app/fast-to-habit",
    "logoUrl": "https://your-cdn.com/fast-icon.png",
    "accentColor": "#AADF00",
    "aspectRatio": "1:1"
  },
  "slides": [
    {
      "layout": "cover",
      "title": "5 Myths About Intermittent Fasting",
      "cta": "Swipe To Learn"
    },
    {
      "number": "#002",
      "title": "Skipping Breakfast Ruins Metabolism",
      "subtitle": "The Myth",
      "body": "You've heard it a thousand times. But is it actually true - or just outdated advice we never questioned?"
    },
    {
      "number": "#003",
      "title": "You Must Eat Every 3 Hours",
      "subtitle": "The Reality",
      "body": "Research shows meal timing matters far less than total intake. Fasting windows can actually improve insulin sensitivity."
    },
    {
      "number": "#004",
      "title": "Fasting Causes Muscle Loss",
      "body": "Short-term fasts preserve muscle when protein intake is adequate. Your body protects lean mass longer than you think."
    },
    {
      "layout": "cover",
      "title": "Build Better Habits Starting Today",
      "cta": "Download Free"
    }
  ]
}`,
    fieldGroups: [
      {
        label: 'config — applies to every slide',
        fields: [
          { key: 'template', affects: 'layout engine', desc: 'Must be "green-swipe". Tells the app which visual layout to render.' },
          { key: 'appName', affects: 'header', desc: 'Shown next to the logo on every slide.' },
          { key: 'logoUrl', affects: 'header', desc: 'Public URL to your app icon. Leave empty — first letter of appName is used as fallback.' },
          { key: 'appStoreUrl', affects: 'footer', desc: 'Your CTA link shown at the bottom of every slide.' },
          { key: 'accentColor', affects: 'brand colour', desc: 'Hex value for accent elements. Default #AADF00 (lime). Swap to match your brand.' },
          { key: 'aspectRatio', affects: 'canvas size', desc: '"1:1" → 1080×1080px square. "4:5" → 1080×1350px portrait.' },
        ],
      },
      {
        label: 'slides[ ] — per slide',
        fields: [
          { key: 'layout: "cover"', affects: 'full slide', desc: 'Renders as a full-colour cover (no number/body). Use for first and last slides.' },
          { key: 'cta', affects: 'cover button', desc: 'Pill label on cover slides. e.g. "Swipe To Learn", "Download Free".' },
          { key: 'number', affects: 'watermark', desc: 'Ghost number watermark. e.g. "#002". Auto-incremented if omitted.' },
          { key: 'title', affects: 'main heading', desc: 'Max 6 words for best visual fit.' },
          { key: 'subtitle', affects: 'secondary line', desc: 'Optional bold line below title. Good for labels or stats. Skip if not needed.' },
          { key: 'body', affects: 'body text', desc: '2–3 sentences. Conversational and benefit-focused.' },
        ],
      },
    ],
    prompt: `I need you to write content for an Instagram carousel post and format it as JSON using the "green-swipe" template.

App details:
- App name: [YOUR APP NAME]
- App Store URL: [YOUR APP STORE URL]
- Logo URL: [YOUR LOGO URL - leave empty string "" if none]
- Accent colour: [HEX - default "#AADF00" lime green, change to match your brand]
- Topic of this carousel: [WHAT THIS CAROUSEL IS ABOUT]
- Tone: [e.g. educational / bold / casual / professional]
- Number of content slides (not counting covers): [e.g. 4]

Return ONLY valid JSON in this exact format, no explanation:

{
  "config": {
    "template": "green-swipe",
    "appName": "[YOUR APP NAME]",
    "appStoreUrl": "[YOUR APP STORE URL]",
    "logoUrl": "[YOUR LOGO URL]",
    "accentColor": "#AADF00",
    "aspectRatio": "1:1"
  },
  "slides": [
    {
      "layout": "cover",
      "title": "Cover headline - punchy, 4-6 words",
      "cta": "Swipe To Learn"
    },
    {
      "number": "#002",
      "title": "First slide title",
      "subtitle": "Optional bold sub-line",
      "body": "2-3 sentences of engaging supporting text."
    },
    {
      "number": "#003",
      "title": "Second slide title",
      "body": "Supporting text."
    },
    {
      "layout": "cover",
      "title": "Call-to-action headline",
      "cta": "Download Free"
    }
  ]
}

Rules:
- First and last slides must use "layout": "cover" - full colour background
- All other slides are content cards and need a "number" field (#002, #003 …)
- "subtitle" is optional - use it for a bold secondary label or stat
- Titles max 6 words - short and punchy
- Body text 2-3 sentences, conversational and benefit-driven
- Last cover slide CTA should drive app downloads
- No hashtags, no emojis in JSON values`,
  },

  'purple-tips': {
    label: 'Purple Tips',
    jsonExample: `{
  "config": {
    "template": "purple-tips",
    "appName": "Your App Name",
    "appStoreUrl": "apps.apple.com/app/your-app",
    "logoUrl": "https://your-cdn.com/icon.png",
    "coverTitle": "YOU HAVE TO KNOW",
    "coverCta": "START A BUSINESS",
    "aspectRatio": "1:1"
  },
  "slides": [
    {
      "layout": "cover"
    },
    {
      "number": "01",
      "title": "FIRST POINT TITLE",
      "body": "Supporting text for this slide. Keep it concise."
    },
    {
      "number": "02",
      "title": "SECOND POINT TITLE",
      "body": "Supporting text here."
    },
    {
      "number": "03",
      "title": "THIRD POINT TITLE",
      "body": "Supporting text here."
    }
  ]
}`,
    workedExample: `{
  "config": {
    "template": "purple-tips",
    "appName": "BizLaunch",
    "appStoreUrl": "apps.apple.com/app/bizlaunch",
    "logoUrl": "https://your-cdn.com/icon.png",
    "coverTitle": "YOU HAVE TO KNOW",
    "coverCta": "BEFORE YOU LAUNCH",
    "aspectRatio": "1:1"
  },
  "slides": [
    { "layout": "cover" },
    {
      "number": "01",
      "title": "VALIDATE BEFORE YOU BUILD",
      "body": "Talk to 10 real customers before writing a single line of code. Their words become your marketing."
    },
    {
      "number": "02",
      "title": "PRICING IS YOUR FIRST PRODUCT",
      "body": "How you charge shapes how people perceive your value. Start premium - it's easier to go down than up."
    },
    {
      "number": "03",
      "title": "LAUNCH UGLY, SHIP FAST",
      "body": "A working product in market beats a perfect product in your head. Feedback only comes from real users."
    }
  ]
}`,
    fieldGroups: [
      {
        label: 'config — applies to every slide',
        fields: [
          { key: 'template', affects: 'layout engine', desc: 'Must be "purple-tips". Selects the deep purple numbered-steps layout.' },
          { key: 'appName', affects: 'header', desc: 'Shown in the header next to the logo on every slide.' },
          { key: 'logoUrl', affects: 'header + footer', desc: 'Public URL to your app icon. First letter of appName used as fallback.' },
          { key: 'appStoreUrl', affects: 'footer', desc: 'Your CTA link shown at the bottom of every slide.' },
          { key: 'coverTitle', affects: 'cover heading', desc: 'Large ALL CAPS heading on the cover slide. e.g. "YOU HAVE TO KNOW".' },
          { key: 'coverCta', affects: 'cover badge', desc: 'Bold badge label on the cover slide. e.g. "BEFORE YOU LAUNCH".' },
          { key: 'aspectRatio', affects: 'canvas size', desc: '"1:1" → 1080×1080px square. "4:5" → 1080×1350px portrait.' },
        ],
      },
      {
        label: 'slides[ ] — per slide',
        fields: [
          { key: 'layout: "cover"', affects: 'full slide', desc: 'Opening cover slide — no title or body needed here. Uses coverTitle and coverCta from config.' },
          { key: 'number', affects: 'step badge', desc: 'Step number shown as a badge: "01", "02", etc.' },
          { key: 'title', affects: 'main heading', desc: 'ALL CAPS heading for each step card. Max 5 words.' },
          { key: 'body', affects: 'body text', desc: '2–3 sentences of supporting text. Direct and useful.' },
        ],
      },
    ],
    prompt: `I need you to write content for an Instagram carousel post using the "purple-tips" template.

App / brand details:
- App name: [YOUR APP NAME]
- App Store URL: [YOUR APP STORE URL]
- Logo URL: [YOUR LOGO URL - leave empty string "" if none]
- Cover title (large, ALL CAPS): [e.g. "YOU HAVE TO KNOW"]
- Cover badge text: [e.g. "BEFORE YOU START"]
- Topic of this carousel: [WHAT THIS CAROUSEL IS ABOUT]
- Number of tip slides: [e.g. 4]

Return ONLY valid JSON in this exact format, no explanation:

{
  "config": {
    "template": "purple-tips",
    "appName": "[YOUR APP NAME]",
    "appStoreUrl": "[YOUR APP STORE URL]",
    "logoUrl": "[YOUR LOGO URL]",
    "coverTitle": "[COVER TITLE]",
    "coverCta": "[COVER BADGE TEXT]",
    "aspectRatio": "1:1"
  },
  "slides": [
    { "layout": "cover" },
    {
      "number": "01",
      "title": "FIRST TIP TITLE",
      "body": "2-3 sentences of supporting text."
    },
    {
      "number": "02",
      "title": "SECOND TIP TITLE",
      "body": "Supporting text."
    }
  ]
}

Rules:
- First slide must be { "layout": "cover" } with no title or body
- Step numbers are "01", "02", "03" - plain numbers, no # symbol
- Titles must be ALL CAPS, max 5 words
- Body text 2-3 sentences, direct and useful
- No hashtags, no emojis in JSON values`,
  },

  default: {
    label: 'Default (Dark)',
    jsonExample: `{
  "config": {
    "appName": "Your App Name",
    "appStoreUrl": "apps.apple.com/app/your-app",
    "logoUrl": "https://your-cdn.com/icon.png",
    "aspectRatio": "1:1"
  },
  "slides": [
    {
      "backgroundImage": "https://images.unsplash.com/photo-xxx?w=1080",
      "overlayOpacity": 0.55,
      "title": "Short punchy headline",
      "body": "Use a background image on any slide by adding a URL."
    },
    {
      "title": "Text-only slide",
      "body": "Just omit backgroundImage for a plain dark background."
    }
  ]
}`,
    workedExample: `{
  "config": {
    "appName": "Fast to Habit",
    "appStoreUrl": "apps.apple.com/app/fast-to-habit",
    "logoUrl": "https://your-cdn.com/icon.png",
    "aspectRatio": "1:1"
  },
  "slides": [
    {
      "backgroundImage": "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=1080",
      "overlayOpacity": 0.55,
      "title": "Build habits that actually stick",
      "body": "Most habit apps track what you do. Fast to Habit teaches you why you do it."
    },
    {
      "title": "Start with just 5 minutes",
      "body": "Science shows consistency beats intensity. Small daily actions compound into lasting change."
    },
    {
      "title": "Download free today",
      "body": "Join thousands building better routines. Available on the App Store now."
    }
  ]
}`,
    fieldGroups: [
      {
        label: 'config — applies to every slide',
        fields: [
          { key: 'appName', affects: 'header', desc: 'Your brand name shown in the top-left of every slide.' },
          { key: 'logoUrl', affects: 'header', desc: 'Public URL to your app icon. Leave empty — first letter of appName is used instead.' },
          { key: 'appStoreUrl', affects: 'footer', desc: 'The CTA link shown in the footer of every slide. e.g. "apps.apple.com/app/myapp".' },
          { key: 'aspectRatio', affects: 'canvas size', desc: '"1:1" → 1080×1080px square (standard feed). "4:5" → 1080×1350px portrait. Can also be toggled in the toolbar.' },
        ],
      },
      {
        label: 'slides[ ] — per slide',
        fields: [
          { key: 'title', affects: 'main heading', desc: 'Large serif heading. Max 6 words for best fit — shorter is stronger.' },
          { key: 'body', affects: 'body text', desc: '2–3 sentences of supporting text. Conversational and benefit-driven.' },
          { key: 'backgroundImage', affects: 'slide background', desc: 'Optional. Public image URL rendered as a full-bleed background. Use any slide independently — mix with text-only slides freely.' },
          { key: 'overlayOpacity', affects: 'image overlay', desc: 'Optional. Controls the dark overlay on top of backgroundImage. Range 0 (no overlay) to 1 (full black). Default is a gradient darker at top/bottom. 0.5–0.65 works for most photos.' },
        ],
      },
    ],
    prompt: `I need you to write content for an Instagram carousel post and format it as JSON.

App details:
- App name: [YOUR APP NAME]
- App Store URL: [YOUR APP STORE URL]
- Logo URL: [YOUR LOGO URL - leave empty string "" if none]
- Topic of this carousel: [WHAT THIS CAROUSEL IS ABOUT]
- Tone: [e.g. professional / casual / bold / educational]
- Number of slides: [e.g. 5]
- Background image on first slide: [YES - use this URL: <url> / NO - text only]

Return ONLY valid JSON in this exact format, no explanation:

{
  "config": {
    "appName": "[YOUR APP NAME]",
    "appStoreUrl": "[YOUR APP STORE URL]",
    "logoUrl": "[YOUR LOGO URL]",
    "aspectRatio": "1:1"
  },
  "slides": [
    {
      "backgroundImage": "[PUBLIC IMAGE URL]",
      "overlayOpacity": 0.55,
      "title": "Opening headline, max 6 words",
      "body": "Optional supporting text on the image slide."
    },
    {
      "title": "Second slide headline",
      "body": "2-3 sentences of engaging supporting text."
    },
    {
      "title": "Download [APP NAME] free",
      "body": "CTA slide - drive the download."
    }
  ]
}

Rules:
- Each title max 6 words - short and impactful
- Body text 2-3 sentences, conversational and benefit-driven
- Last slide should be a CTA to download the app
- Only include "backgroundImage" and "overlayOpacity" on slides that should have a photo background - omit these keys entirely on text-only slides
- overlayOpacity between 0.45 and 0.65 works for most photos
- No hashtags, no emojis in JSON values`,
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   COMPONENT
   ───────────────────────────────────────────────────────────────────────────── */

export default function InfoPanel() {
  const [open, setOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('green-swipe');
  const [showExample, setShowExample] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const tmpl = TEMPLATES[selectedTemplate];

  function copy(text, setCopied) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="info-panel">
      <button className="info-panel__toggle" onClick={() => setOpen((o) => !o)}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        How to prepare your JSON
        <svg
          className={`info-panel__chevron ${open ? 'info-panel__chevron--open' : ''}`}
          width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        >
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      {open && (
        <div className="info-panel__body">

          {/* Template selector */}
          <div className="info-panel__template-bar">
            <span className="info-panel__template-label">Template:</span>
            {Object.entries(TEMPLATES).map(([key, t]) => (
              <button
                key={key}
                className={`info-panel__tmpl-btn ${selectedTemplate === key ? 'info-panel__tmpl-btn--active' : ''}`}
                onClick={() => { setSelectedTemplate(key); setShowExample(false); }}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="info-panel__cols">

            {/* JSON format */}
            <div className="info-panel__col">
              <div className="info-panel__col-header">
                <span className="info-panel__col-title">JSON format</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className="btn info-panel__copy-btn"
                    onClick={() => setShowExample((e) => !e)}
                  >
                    {showExample ? 'Show template' : 'Show example'}
                  </button>
                  <button
                    className={`btn info-panel__copy-btn ${copiedJson ? 'info-panel__copy-btn--copied' : ''}`}
                    onClick={() => copy(showExample ? tmpl.workedExample : tmpl.jsonExample, setCopiedJson)}
                  >
                    {copiedJson ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
              <p className="info-panel__desc">
                {showExample
                  ? 'A real filled-in example - copy this, swap the content, and load it directly.'
                  : 'Paste a file in this shape. The ' + '`config`' + ' block applies to every slide; each object in `slides` becomes one image.'}
              </p>
              <pre className="info-panel__code">
                {showExample ? tmpl.workedExample : tmpl.jsonExample}
              </pre>

              {/* Field reference */}
              {tmpl.fieldGroups.map((group) => (
                <div key={group.label} className="info-panel__field-group">
                  <span className="info-panel__field-group-label">{group.label}</span>
                  <div className="info-panel__fields">
                    {group.fields.map(({ key, affects, desc }) => (
                      <div key={key} className="info-panel__field">
                        <div className="info-panel__field-key">
                          <code>{key}</code>
                          {affects && <span className="info-panel__field-affects">{affects}</span>}
                        </div>
                        <span className="info-panel__field-desc">{desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* AI prompt */}
            <div className="info-panel__col">
              <div className="info-panel__col-header">
                <span className="info-panel__col-title">AI prompt - {tmpl.label}</span>
                <button
                  className={`btn info-panel__copy-btn ${copiedPrompt ? 'info-panel__copy-btn--copied' : ''}`}
                  onClick={() => copy(tmpl.prompt, setCopiedPrompt)}
                >
                  {copiedPrompt ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <p className="info-panel__desc">
                Copy this prompt, fill in the <code>[BRACKETED]</code> fields, and paste it into ChatGPT or Claude.
                It returns JSON you can load directly into this tool.
              </p>
              <pre className="info-panel__code info-panel__code--prompt">{tmpl.prompt}</pre>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
