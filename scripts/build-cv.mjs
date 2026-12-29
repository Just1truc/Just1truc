/**
 * Prints the résumé pages to PDF with headless Chrome: /cv/ (styled) to
 * public/cv.pdf and /cv-ats/ (plain, for applicant tracking systems) to
 * public/cv-ats.pdf, each copied to the repo root for the GitHub profile.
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
const pages = [
  { path: 'cv/', pdf: 'cv.pdf', copy: 'Justin_Duc_CV.pdf' },
  { path: 'cv-ats/', pdf: 'cv-ats.pdf', copy: 'Justin_Duc_CV_ATS.pdf' },
];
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
  const chrome = findChrome();
  for (const page of pages) {
    const out = `${root}public/${page.pdf}`;
    // Async: the preview server runs in this process and must keep serving.
    const started = Date.now();
    await promisify(execFile)(chrome, [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      // Lets web fonts finish loading before printing.
      '--virtual-time-budget=5000',
      `--user-data-dir=${profile}`,
      `--print-to-pdf=${out}`,
      `http://127.0.0.1:${port}${config.base}${page.path}`,
    ]);
    if (!(statSync(out, { throwIfNoEntry: false })?.mtimeMs >= started)) throw new Error(`Chrome did not write ${page.pdf}.`);
    copyFileSync(out, `${root}${page.copy}`);
    console.log(`wrote public/${page.pdf} and ${page.copy}`);
  }
} finally {
  await server.stop();
  rmSync(profile, { recursive: true, force: true });
}
