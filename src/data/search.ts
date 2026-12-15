/**
 * How a tool's page reads in a search result (etalii.adp spec 118, FR-004 to FR-007, FR-025 to FR-027). Site-owned, like
 * agent-guides.ts: the catalogue's sources name a tool and its purpose, not the words people search with. Keyed by the
 * tool's origin. The title leads with the task, never with "ADP" alone, which is also a payroll company's name; the
 * description says the tool is open source and free and stays within 160 characters. The page's heading keeps the
 * tool's own name.
 */
export interface SearchText {
	/** The document title, without the site's name, which Starlight adds. */
	title: string;
	/** The page's meta description, at most 160 characters. */
	description: string;
}

export const searchTexts: Readonly<Record<string, SearchText>> = {
	'generic/dependencies': {
		title: 'Dependency diagram tool: open source dependency graphs',
		description: 'Draw what depends on what as a dependency graph, kept in a plain text file you can review and merge. A free, open source diagram tool.',
	},
	'dotnet/dependency-graph': {
		title: '.NET dependency graph: projects and NuGet packages',
		description: 'See the projects of a .NET solution, the NuGet packages they use and every reference between them as one graph. Free and open source.',
	},
	'systems/causal-loop-diagram': {
		title: 'Causal loop diagram tool: draw and check feedback loops',
		description: 'Make a causal loop diagram from a plain text file, with every loop labelled reinforcing or balancing and checked. A free, open source tool.',
	},
	'etalii/functional-decomposition-graph': {
		title: 'Functional decomposition diagram: functions, actions, UI and data',
		description: 'Break an application down into its functions, actions, UI elements and data, and link them in one functional decomposition graph. Open source.',
	},
	'azure-devops/pipeline': {
		title: 'Azure Pipelines diagram: stages, jobs and steps',
		description: 'Read an azure-pipelines.yml as a diagram of its stages, jobs and steps, opening one level at a time. A free, open source pipeline diagram tool.',
	},
	'databricks/bundle': {
		title: 'Databricks Asset Bundle diagram: jobs, pipelines and targets',
		description: 'See what a Databricks Asset Bundle deploys, its resources, jobs, pipelines, targets and variables, in one diagram. Free and open source.',
	},
	'w3c/rdf': {
		title: 'RDF graph viewer: triples as a graph',
		description: 'Show the triples of an RDF document as a graph of resources and labelled links, read from Turtle and other RDF files. Free and open source.',
	},
};
