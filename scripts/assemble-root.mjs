// After `astro build` has written the site to dist/, put the domain-root files beside it: every file in root/
// (robots.txt) into dist/. The page-not-found page is Astro's own dist/404.html, which GitHub Pages serves for every
// missing address on the domain.
import { cpSync, existsSync, readdirSync } from 'node:fs';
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
