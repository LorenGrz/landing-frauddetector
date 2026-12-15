import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// GitHub Pages serves the site under /landing-frauddetector; a local build serves it from the root.
export const basePath = process.env.GITHUB_ACTIONS ? '/landing-frauddetector' : '';

// The page's markup lives in content/*.html (the taste kit's starter markup and classes). React renders
// each part as one opaque block, so the kit's scripts can rework the DOM (the nav sheet, the hero's
// entrance, the moment's word spans) without React's hydration ever comparing or replacing it.
export function readContent(file: string): string {
  return readFileSync(join(process.cwd(), 'content', file), 'utf8').replaceAll('{{base}}', basePath);
}
