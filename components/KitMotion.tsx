'use client';

import { useEffect } from 'react';
import { BASE } from '@/lib/base';

// The taste kit's motion layer (hero entrance, hover and press) changes the DOM (word masks in the
// h1). It loads only after React hydrated the page, so the server HTML and React's tree still match
// when hydration runs.
const SCRIPTS = ['/assets/motion/motion.js'];

export function KitMotion() {
  useEffect(() => {
    for (const path of SCRIPTS) {
      const src = `${BASE}${path}`;
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = document.createElement('script');
      script.type = 'module';
      script.src = src;
      document.body.append(script);
    }
  }, []);
  return null;
}
