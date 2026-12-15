/**
 * JSON-LD for search engines (etalii.adp spec 118, FR-009 to FR-013): what a page shows, said in schema.org's words.
 * Plain functions over plain data, so a unit test reads them without Astro. Nothing here states what the page does
 * not show.
 */
export const SITE = 'https://akmeon.net';
const LICENCE = 'https://www.apache.org/licenses/LICENSE-2.0';

export type JsonLd = Record<string, unknown>;

/** The text of a `<script type="application/ld+json">`: no `<` survives, so the script cannot be closed early. */
export function jsonLdText(data: JsonLd): string {
	return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function breadcrumbList(trail: readonly { label: string; href: string }[]): JsonLd {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: trail.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.label, item: new URL(crumb.href, SITE).href })),
	};
}

export interface ToolFacts {
	name: string;
	description: string;
	kind: 'diagram' | 'designer' | 'editor';
	/** The page's own address, from the site's root. */
	href: string;
	/** The names of the hosts the tool can be used in now. */
	hosts: string[];
}

const kindNames = { diagram: 'Diagram tool', designer: 'Designer', editor: 'Editor' } as const;

export function softwareApplication(tool: ToolFacts): JsonLd {
	return {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: tool.name,
		description: tool.description,
		url: new URL(tool.href, SITE).href,
		applicationCategory: 'DeveloperApplication',
		applicationSubCategory: kindNames[tool.kind],
		...(tool.hosts.length > 0 ? { softwareRequirements: tool.hosts.join(', ') } : {}),
		isAccessibleForFree: true,
		license: LICENCE,
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
		isPartOf: { '@type': 'WebSite', name: 'Akmeon', url: `${SITE}/` },
	};
}

export function definedTerm(term: { short: string; name: string; description: string; href: string }): JsonLd {
	return {
		'@context': 'https://schema.org',
		'@type': 'DefinedTerm',
		termCode: term.short,
		name: term.name,
		description: term.description,
		url: new URL(term.href, SITE).href,
		inDefinedTermSet: { '@type': 'DefinedTermSet', name: 'ADP (A Different Perspective) specification and definition languages', url: `${SITE}/docs/specification-and-definition/` },
	};
}

export function webSite(description: string): JsonLd {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: 'Akmeon',
		url: `${SITE}/`,
		description,
		about: { '@type': 'Thing', name: 'ADP (A Different Perspective)', description: 'A family of open source, specialized tools: diagrams, designers and editors, each made for one task.' },
		license: LICENCE,
	};
}
