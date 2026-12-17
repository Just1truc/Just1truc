// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/**
 * Deployed as a project site at https://just1truc.github.io/Just1truc/.
 * The GitHub Actions workflow passes SITE_URL and BASE_PATH from
 * `actions/configure-pages`; the defaults match it so local builds (and the
 * PDF résumé, which prints the site URL) agree with production.
 */
const SITE_URL = process.env.SITE_URL ?? 'https://just1truc.github.io';
// Pages reports "/Just1truc" without a trailing slash; templates append paths
// directly to BASE_URL, so it must end with one.
const BASE_PATH = (process.env.BASE_PATH ?? '/Just1truc').replace(/\/?$/, '/');

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  vite: {
    plugins: [tailwindcss()],
  },
});
