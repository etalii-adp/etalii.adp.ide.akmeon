/**
 * Further reading on a tool's page (etalii.adp spec 118, FR-017 to FR-019): three to five external pages on the tool's
 * method, notation or format, after its Background links and never repeating one of them. Site-owned, like
 * agent-guides.ts. Keyed by the tool's origin; a tool without an entry shows no section.
 */
export interface ReadingLink {
	title: string;
	/** An https page that exists. */
	url: string;
}

const wikipedia = (title: string, article: string): ReadingLink => ({ title: `${title} (Wikipedia)`, url: `https://en.wikipedia.org/wiki/${article}` });

export const furtherReading: Readonly<Record<string, readonly ReadingLink[]>> = {
	'generic/dependencies': [
		wikipedia('Dependency graph', 'Dependency_graph'),
		wikipedia('Directed acyclic graph', 'Directed_acyclic_graph'),
		wikipedia('Topological sorting', 'Topological_sorting'),
		wikipedia('Application discovery and understanding', 'Application_discovery_and_understanding'),
		wikipedia('Critical path method', 'Critical_path_method'),
	],
	'dotnet/dependency-graph': [
		wikipedia('NuGet', 'NuGet'),
		wikipedia('.NET', '.NET'),
		wikipedia('Dependency graph', 'Dependency_graph'),
		wikipedia('Dependency hell', 'Dependency_hell'),
		wikipedia('Coupling in software', 'Coupling_(computer_programming)'),
	],
	'systems/causal-loop-diagram': [
		wikipedia('Causal loop diagram', 'Causal_loop_diagram'),
		wikipedia('System dynamics', 'System_dynamics'),
		wikipedia('Systems thinking', 'Systems_thinking'),
		wikipedia('Stock and flow', 'Stock_and_flow'),
		wikipedia('Leverage points', 'Leverage_points'),
	],
	'etalii/functional-decomposition-graph': [
		wikipedia('Functional decomposition', 'Functional_decomposition'),
		wikipedia('Function model', 'Function_model'),
		wikipedia('Structured analysis', 'Structured_analysis'),
		wikipedia('Work breakdown structure', 'Work_breakdown_structure'),
	],
	'azure-devops/pipeline': [
		wikipedia('Azure DevOps Server', 'Azure_DevOps_Server'),
		wikipedia('CI/CD', 'CI/CD'),
		wikipedia('Continuous integration', 'Continuous_integration'),
		wikipedia('Continuous delivery', 'Continuous_delivery'),
		wikipedia('YAML', 'YAML'),
	],
	'databricks/bundle': [
		wikipedia('Databricks', 'Databricks'),
		wikipedia('Apache Spark', 'Apache_Spark'),
		wikipedia('Infrastructure as code', 'Infrastructure_as_code'),
		wikipedia('Continuous deployment', 'Continuous_deployment'),
		wikipedia('YAML', 'YAML'),
	],
	'w3c/rdf': [
		wikipedia('Resource Description Framework', 'Resource_Description_Framework'),
		wikipedia('Semantic triple', 'Semantic_triple'),
		wikipedia('Linked data', 'Linked_data'),
		wikipedia('Knowledge graph', 'Knowledge_graph'),
	],
};
