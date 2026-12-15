// After `astro build` has written the site to dist/, put the domain-root files beside it: every file in root/
// (robots.txt) into dist/. The page-not-found page is Astro's own dist/404.html, which GitHub Pages serves for every
// missing address on the domain. Then the sitemap is checked: every page it lists is a page of the site that says it is
// at its own address, with a title and a description, and is neither a redirect nor asks not to be indexed.
import { cpSync, existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';

for (const required of ['index.html', '404.html']) {
	if (!existsSync(join(dist, required))) {
		console.error(`assemble-root: ${join(dist, required)} is missing; did astro build succeed?`);
		process.exit(1);
	}
}

for (const name of readdirSync('root')) {
	cpSync(join('root', name), join(dist, name), { recursive: true });
}

console.log('assemble-root: copied root/ into dist/');

const SITE = 'https://akmeon.net/';
const index = join(dist, 'sitemap-index.xml');
if (!existsSync(index)) {
	console.error('assemble-root: dist/sitemap-index.xml is missing; robots.txt names it');
	process.exit(1);
}
const listed = [...readFileSync(index, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].flatMap(([, sitemap]) => {
	const file = join(dist, sitemap.slice(SITE.length));
	return existsSync(file) ? [...readFileSync(file, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, page]) => page) : [`missing sitemap ${sitemap}`];
});
const problems = [];
for (const page of listed) {
	const file = join(dist, page.slice(SITE.length), 'index.html');
	if (!page.startsWith(SITE) || !existsSync(file)) {
		problems.push(`${page} is no page of the site`);
		continue;
	}
	const html = readFileSync(file, 'utf8');
	const canonical = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1];
	if (canonical !== page) problems.push(`${page} says its canonical address is ${canonical}`);
	if (/http-equiv="refresh"/.test(html)) problems.push(`${page} is a redirect`);
	if (/<meta name="robots" content="[^"]*noindex/.test(html)) problems.push(`${page} asks not to be indexed`);
	if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${page} has no title`);
	if (!/<meta name="description" content="[^"]+"/.test(html)) problems.push(`${page} has no description`);
	// Structured data (etalii.adp spec 118, FR-009 to FR-011): every block is JSON, and a tool page says it is an application.
	const types = [];
	for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)) {
		try {
			types.push(JSON.parse(json)['@type']);
		} catch {
			problems.push(`${page} has structured data that is not JSON`);
		}
	}
	if (/^tools\/[^/]+\/[^/]+\/$/.test(page.slice(SITE.length)) && !types.includes('SoftwareApplication')) problems.push(`${page} has no SoftwareApplication`);
}
if (problems.length) {
	console.error(`assemble-root: the sitemap lists pages a search engine should not be sent to:\n- ${problems.join('\n- ')}`);
	process.exit(1);
}
console.log(`assemble-root: the sitemap lists ${listed.length} pages, each at its own address`);
