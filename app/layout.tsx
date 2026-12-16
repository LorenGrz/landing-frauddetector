import type { Metadata, Viewport } from 'next';
import { basePath, readContent } from '../lib/site';

const asset = (path: string) => `${basePath}/assets/${path}`;

export const metadata: Metadata = {
  metadataBase: new URL('https://lorengrz.github.io'),
  title: 'Fraud Detector: detección de fraude bancario sin datos etiquetados',
  description:
    'Tres modelos de ML no supervisado revisan cada cliente y lo marcan sospechoso solo cuando dos coinciden. Dashboard con Plotly y API en FastAPI.',
  openGraph: {
    title: 'Fraud Detector: detección de fraude bancario sin datos etiquetados',
    description: 'Tres modelos de ML no supervisado revisan cada cliente y lo marcan sospechoso solo cuando dos coinciden.',
    type: 'website',
    images: ['/landing-frauddetector/share.jpg'],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: { url: `${basePath}/favicon.svg`, type: 'image/svg+xml' } },
  other: { 'site-kind': 'software', 'page-type': 'software' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f1f5f9',
};

// The :root block exactly as `start.mjs brand` printed it for the client's colours (pairing geist).
const ROOT_TOKENS = `:root {
  --p-bg: #f1f5f9; --p-surface: #ffffff; --p-ink: #0f172a; --p-muted: #5c6c83;
  --p-accent: #ef4444; --p-accent-ink: #111111; --p-action: #ef4444; --p-action-ink: #111111;
  --p-inv-bg: #0f172a; --p-inv-surface: #1b2437; --p-inv-ink: #f1f5f9; --p-inv-muted: #9298a4;
  --p-inv-accent: #ef4444; --p-inv-accent-ink: #111111; --p-inv-action: #ef4444; --p-inv-action-ink: #111111;
  --font-display: "Geist", system-ui, sans-serif;
  --font-text: "Geist", system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.045em;
}`;

// The hero's words wait for motion.js instead of flashing (the 700ms mark shows them if it is late);
// the moments' guard does the same for the dealt moment.
const ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const MOMENTS =
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

const STYLESHEETS = [
  'system.css',
  'ui/cards.css',
  'motion/motion.css',
  'backgrounds/backgrounds.css',
  'layout/layout.css',
  'icons/icon.css',
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-type="software"
      data-radius="sharp"
      data-ground="sand"
      data-buttons="pill"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        {/* The kit adds a pause button to every looping card and diagram; Loren asked for none. */}
        <style>{'.loop-pause{display:none!important}'}</style>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400..500&display=swap"
          rel="stylesheet"
        />
        {STYLESHEETS.map((file) => (
          <link key={file} rel="stylesheet" href={asset(file)} />
        ))}
        <style dangerouslySetInnerHTML={{ __html: ROOT_TOKENS }} />
        <link rel="stylesheet" href={asset('ui/base.css')} />
        <link rel="stylesheet" href={asset('ui/window/fragment.css')} />
        <link rel="stylesheet" href={asset('diagrams/diagram.css')} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <script src={asset('backgrounds/backgrounds.js')} />
        <script dangerouslySetInnerHTML={{ __html: MOMENTS }} />
        <link rel="modulepreload" href={asset('moments/moments.js')} />
        <link rel="modulepreload" href={asset('moments/lib.js')} />
        <link rel="modulepreload" href={asset('moments/word-highlight/moment.js')} />
        <style dangerouslySetInnerHTML={{ __html: readContent('page.css') }} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <script type="module" src={asset('system.js')} />
        <script type="module" src={asset('motion/motion.js')} />
        <script type="module" src={asset('layout/layout.js')} />
        <script type="module" src={asset('diagrams/mount.js')} />
      </body>
    </html>
  );
}
