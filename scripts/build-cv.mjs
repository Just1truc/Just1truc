/**
 * Prints the /cv/ page to public/cv.pdf (and Justin_Duc_CV.pdf at the repo
 * root, which the GitHub profile links to) with headless Chrome.
 * Run `npm run cv`; it builds the site first. Set CHROME to pick a browser.
 */
import { execFile, execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { preview } from 'astro';
import config from '../astro.config.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = `${root}public/cv.pdf`;
const port = 4398;

const findChrome = () => {
  if (process.env.CHROME) return process.env.CHROME;
  for (const bin of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
    try {
      return execFileSync('which', [bin], { encoding: 'utf8' }).trim();
    } catch {
      // try the next one
    }
  }
  throw new Error('No Chrome/Chromium found; set CHROME=/path/to/chrome.');
};

// A throwaway profile, so Chrome never hands the job to an already-open window.
const profile = mkdtempSync(`${tmpdir()}/cv-chrome-`);
const server = await preview({ root, server: { host: '127.0.0.1', port }, logLevel: 'warn' });
try {
  // Async: the preview server runs in this process and must keep serving.
  const started = Date.now();
  await promisify(execFile)(
    findChrome(),
    [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      // Lets web fonts finish loading before printing.
      '--virtual-time-budget=5000',
      `--user-data-dir=${profile}`,
      `--print-to-pdf=${out}`,
      `http://127.0.0.1:${port}${config.base}cv/`,
    ],
  );
  if (!(statSync(out, { throwIfNoEntry: false })?.mtimeMs >= started)) throw new Error('Chrome did not write the PDF.');
} finally {
  await server.stop();
  rmSync(profile, { recursive: true, force: true });
}
copyFileSync(out, `${root}Justin_Duc_CV.pdf`);
console.log(`wrote ${out} and Justin_Duc_CV.pdf`);
