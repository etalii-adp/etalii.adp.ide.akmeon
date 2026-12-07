/**
 * The three stages of the start page's splash (src/components/Splash.astro): the button of each, the line under the
 * cloud and the story told while the cloud shows its picture (src/lib/splash/shapes.ts).
 */
export interface SplashStage {
	id: 'generic' | 'specialized' | 'insight';
	name: string;
	line: string;
	story: string;
}

export const stages: readonly SplashStage[] = [
	{
		id: 'generic',
		name: 'Generic',
		line: 'The same boxes and arrows, for every question.',
		story:
			'Most tools offer one general-purpose set of shapes for every subject. A technology assessment, a supply chain and an incident review all end up as boxes, arrows and tables, abstracted until the subject itself disappears. Each tool abstracts in its own way and keeps its own format, so what is made in one cannot be read in the next, and every team rebuilds its own island.',
	},
	{
		id: 'specialized',
		name: 'Specialized',
		line: 'Tools shaped for their task, and agreed upon.',
		story:
			'Akmeon is where specialized tools are made: diagrams, designers and editors, each built for one kind of work. A tool engineer describes a tool once, in an open definition that every host reads the same way, in the IDE, in the browser or beside an AI agent. The people of a field agree on what each element means, so the tool speaks the language of their work, and what is made with it can be shared.',
	},
	{
		id: 'insight',
		name: 'Insight',
		line: 'Clearer thinking, and room to grow.',
		story:
			'When a tool fits its task, what matters stands out: patterns that a generic picture flattens become visible, and people and AI reason together over the same well-defined form. The community keeps the tools that serve best and keeps improving them, so each becomes a shared and lasting way of seeing its subject. Akmeon is where the tools of tomorrow are forged.',
	},
];
