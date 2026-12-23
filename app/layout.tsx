import type { Metadata, Viewport } from 'next';
import { KitMotion } from '@/components/KitMotion';
import { BASE, SITE_URL } from '@/lib/base';
import './globals.css';

// The app's own type is the system stack ('Segoe UI', system-ui), so there is no web font to load:
// tailwind.config.ts sets it as the sans family.

const title = 'Fraud Detector: detección de fraude bancario';
const description =
  'Tres modelos revisan a cada cliente de un banco y lo marcan sospechoso cuando al menos dos coinciden. Dashboard y reporte de sospechosos en el navegador.';
const shareImage = `${SITE_URL}share.jpg`;

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' } },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'es_AR',
    url: SITE_URL,
    images: [{ url: shareImage, width: 1200, height: 630, alt: 'El dashboard de Fraud Detector.' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  other: { 'page-type': 'software', 'site-kind': 'software' },
};

export const viewport: Viewport = {
  themeColor: '#f1f5f9',
};

// The hero's words wait for motion.js instead of flashing (taste motion layer, hero entrance).
const ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-type="software"
      data-motion=""
      // the head script and motion.js add classes to <html> before React hydrates
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href={`${BASE}/assets/motion/motion.css`} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
      </head>
      <body className="bg-fondo font-sans text-texto antialiased">
        {children}
        <KitMotion />
      </body>
    </html>
  );
}
