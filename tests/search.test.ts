// How the site reads in search results (etalii.adp spec 118): the search texts, the further reading and the JSON-LD.
import { describe, expect, it } from 'vitest';
import { furtherReading } from '../src/data/further-reading';
import { searchTexts } from '../src/data/search';
import { breadcrumbList, jsonLdText, softwareApplication } from '../src/lib/structured-data';

/** The tools of the pursued query groups (FR-006). */
const pursued = [
	'generic/dependencies',
	'dotnet/dependency-graph',
	'systems/causal-loop-diagram',
	'etalii/functional-decomposition-graph',
	'azure-devops/pipeline',
	'databricks/bundle',
	'w3c/rdf',
];

describe('search texts', () => {
	it('exist for every pursued tool (FR-006)', () => {
		for (const origin of pursued) expect(searchTexts[origin], origin).toBeDefined();
	});
	it('lead with the task, not with ADP, and keep the description within 160 characters (FR-007)', () => {
		for (const [origin, text] of Object.entries(searchTexts)) {
			expect(text.title, origin).not.toMatch(/^ADP\b/);
			expect(text.description.length, origin).toBeLessThanOrEqual(160);
			expect(text.description, origin).toMatch(/open source/i);
		}
	});
});

describe('further reading', () => {
	it('has three to five https links for every pursued tool and never more than five (FR-018)', () => {
		for (const origin of pursued) expect(furtherReading[origin]?.length ?? 0, origin).toBeGreaterThanOrEqual(3);
		for (const [origin, links] of Object.entries(furtherReading)) {
			expect(links.length, origin).toBeLessThanOrEqual(5);
			for (const link of links) expect(link.url, origin).toMatch(/^https:\/\//);
			expect(new Set(links.map((link) => link.url)).size, origin).toBe(links.length);
		}
	});
});

describe('structured data', () => {
	it('describes a free, open source application (FR-010)', () => {
		const data = softwareApplication({ name: 'Dependency graph', description: 'd', kind: 'diagram', href: '/tools/generic/dependencies/', hosts: ['Visual Studio Code'] });
		expect(data['@type']).toBe('SoftwareApplication');
		expect(data.url).toBe('https://akmeon.net/tools/generic/dependencies/');
		expect(data.isAccessibleForFree).toBe(true);
		expect(data.offers).toMatchObject({ price: '0' });
		expect(data.softwareRequirements).toBe('Visual Studio Code');
	});
	it('numbers a breadcrumb trail from one with absolute addresses (FR-009)', () => {
		const data = breadcrumbList([
			{ label: 'Documentation', href: '/docs/' },
			{ label: 'Tools', href: '/tools/' },
		]);
		expect(data.itemListElement).toEqual([
			{ '@type': 'ListItem', position: 1, name: 'Documentation', item: 'https://akmeon.net/docs/' },
			{ '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://akmeon.net/tools/' },
		]);
	});
	it('cannot close its script early', () => {
		expect(jsonLdText({ name: '</script><b>' })).not.toContain('<');
	});
});
