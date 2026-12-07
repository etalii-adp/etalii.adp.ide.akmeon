/**
 * The two parts of the site and their top-level sections, in navigation order.
 * The header, sidebar, breadcrumbs and footer are built from this file; a specification that
 * delivers a new section adds it here (contracts/site-navigation.md).
 */

import { hasPublishedVersion } from '../lib/reference/published';

export type PartId = 'about' | 'documentation';

export interface Part {
	id: PartId;
	label: string;
	/** Start address of the part, under /. */
	href: string;
}

export interface Section {
	/** Unique slug, used as `section` in page frontmatter. */
	id: string;
	label: string;
	part: PartId;
	/** Address under /, ending in a slash. */
	href: string;
	status: 'available' | 'coming';
	/** The specification that delivers the section; required when `status` is `coming`. */
	deliveredBy: string;
	/** A section listed under another one in the sidebar, in that section's group (Peter, 2026-09-29). */
	parent?: string;
}

export const parts: readonly Part[] = [
	{ id: 'about', label: 'About', href: '/about/' },
	{ id: 'documentation', label: 'Documentation', href: '/docs/' },
];

export const sections: readonly Section[] = [
	// The root of akmeon.net is Akmeon's splash, a page of its own (src/pages/index.astro), and the start page's text is
	// /about/ (Peter, 2026-12-07; it was the root from etalii.adp spec 104 until then).
	{ id: 'home', label: 'Home', part: 'about', href: '/', status: 'available', deliveredBy: '001' },
	{ id: 'about', label: 'About Akmeon', part: 'about', href: '/about/', status: 'available', deliveredBy: '001' },
	{ id: 'docs', label: 'Introduction', part: 'documentation', href: '/docs/', status: 'available', deliveredBy: '001' },
	// The six languages in which tools are specified and stored (etalii.adp spec 002, research R7).
	{ id: 'specification', label: 'Specification & Definition', part: 'documentation', href: '/docs/specification-and-definition/', status: 'available', deliveredBy: 'etalii.adp 002' },
	// Coming until a version is published (spec 002; its source needs a licence first). DEDL became DISL and DID
	// (etalii.adp spec 002), and its old addresses redirect to /disl/.
	// The high-level concepts of DISL and how they group, from etalii.adp's docs/disl-overview.md.
	{ id: 'disl-overview', label: 'DISL at a glance', part: 'documentation', href: '/docs/disl-overview/', status: 'available', deliveredBy: 'etalii.adp docs', parent: 'specification' },
	{ id: 'disl', label: 'DISL reference', part: 'documentation', href: '/disl/', status: hasPublishedVersion('disl') ? 'available' : 'coming', deliveredBy: '002', parent: 'specification' },
	{ id: 'did', label: 'DID reference', part: 'documentation', href: '/did/', status: hasPublishedVersion('did') ? 'available' : 'coming', deliveredBy: '002', parent: 'specification' },
	// The designer kind's pair (etalii.adp spec 013): DESL specifies a designer type, DED stores a designer.
	{ id: 'desl', label: 'DESL reference', part: 'documentation', href: '/desl/', status: hasPublishedVersion('desl') ? 'available' : 'coming', deliveredBy: 'etalii.adp 013', parent: 'specification' },
	{ id: 'ded', label: 'DED reference', part: 'documentation', href: '/ded/', status: hasPublishedVersion('ded') ? 'available' : 'coming', deliveredBy: 'etalii.adp 013', parent: 'specification' },
	// FBL serves every kind: how a tool reads and writes a model in another tool's file (etalii.adp spec 005).
	{ id: 'fbl', label: 'FBL reference', part: 'documentation', href: '/fbl/', status: hasPublishedVersion('fbl') ? 'available' : 'coming', deliveredBy: 'etalii.adp 005', parent: 'specification' },
	// ATD serves every kind too: a tool type of any kind described completely in one text file (etalii.adp spec 035).
	{ id: 'atd', label: 'ATD reference', part: 'documentation', href: '/atd/', status: hasPublishedVersion('atd') ? 'available' : 'coming', deliveredBy: 'etalii.adp 035', parent: 'specification' },
	{ id: 'tools', label: 'Tools', part: 'documentation', href: '/tools/', status: 'available', deliveredBy: '003' },
	// Analyses behind ADP, each written in etalii.adp under docs/research/ and shown here as an article page.
	{ id: 'research', label: 'Research', part: 'documentation', href: '/docs/research/', status: 'available', deliveredBy: 'research' },
];

export const sectionIds = sections.map((section) => section.id) as [string, ...string[]];

export function sectionsOf(part: PartId): Section[] {
	return sections.filter((section) => section.part === part);
}

export function partOf(id: PartId): Part {
	return parts.find((part) => part.id === id)!;
}

export function sectionById(id: string | undefined): Section | undefined {
	return sections.find((section) => section.id === id);
}
