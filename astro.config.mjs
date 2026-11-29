// @ts-check
import { defineConfig } from 'astro/config';

// Set SITE_URL env var (or update fallback below) to your live production domain before deploying.
/** @type {{ env?: Record<string, string | undefined> } | undefined} */
const nodeProcess = /** @type {any} */ (globalThis).process;
const site = nodeProcess?.env?.SITE_URL || 'https://dnesabo.id';

// https://astro.build/config
export default defineConfig({
	site,
	build: {
		inlineStylesheets: 'always',
	},
});
