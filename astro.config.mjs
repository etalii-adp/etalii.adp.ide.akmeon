// @ts-check
// First: `--mode reference-versioning-test` points the reference at its versioning fixture (spec 002, quickstart 4).
import './scripts/reference/versioning-mode.ts';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import { redirects } from './src/data/redirects.ts';
import { docsSidebar } from './src/data/sidebar.ts';
import { readFileSync } from 'node:fs';

// The documentation sidebar, shared with the reference pages (src/data/sidebar.ts).
const sidebar = docsSidebar();

// The old addresses of renamed or withdrawn tools (src/content/catalogue/redirects.json): each is a page that leads on,
// which a search engine is not sent to.
const toolRedirects = new Set(
	JSON.parse(readFileSync(new URL('./src/content/catalogue/redirects.json', import.meta.url), 'utf8')).map(
		(/** @type {{ from: string }} */ redirect) => `https://akmeon.net/tools/${redirect.from}/`,
	),
);

export default defineConfig({
	site: 'https://akmeon.net',
	base: '/',
	trailingSlash: 'always',
	outDir: './dist',
	build: { format: 'directory' },
	redirects,
	integrations: [
		// The sitemap lists every page a search engine should find. The `latest` copies of the reference say their
		// versioned twin is the canonical page, so only the twin is listed, and a renamed tool's old address is left out;
		// scripts/assemble-root.mjs checks the rest.
		sitemap({ filter: page => !/^https:\/\/akmeon\.net\/[^/]+\/latest\//.test(page) && !toolRedirects.has(page) }),
		starlight({
			title: 'Akmeon',
			defaultLocale: 'root',
			locales: { root: { label: 'English', lang: 'en' } },
			favicon: '/favicon.svg',
			pagefind: false,
			pagination: false,
			// One sharing card for every page, so a link posted anywhere shows the mark and the tagline.
			head: [
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://akmeon.net/og-image.png' } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{ tag: 'meta', attrs: { property: 'og:image:alt', content: 'Akmeon, the documentation of ADP: specialized diagrams, designers and editors' } },
				{ tag: 'meta', attrs: { name: 'twitter:image', content: 'https://akmeon.net/og-image.png' } },
			],
			customCss: ['./src/styles/theme.css', './src/styles/reference.css', './src/styles/article.css'],
			sidebar,
			components: {
				Header: './src/components/Header.astro',
				PageTitle: './src/components/PageTitle.astro',
				Footer: './src/components/Footer.astro',
				SiteTitle: './src/components/Logo.astro',
				ThemeSelect: './src/components/Empty.astro',
			},
		}),
	],
});
