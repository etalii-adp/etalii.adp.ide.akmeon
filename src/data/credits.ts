/**
 * Whom a tool owes its idea to, credited first on its tool page (Peter, 2026-12-24). Site-owned, like example-exports.ts:
 * nothing in the catalogue sources holds it. Names and facts are those of the credited project's own files. Keyed by the
 * tool's origin.
 */
export interface Credits {
	/** The heading, which names the project credited. */
	title: string;
	/** What is owed to it, one paragraph each. */
	paragraphs: readonly string[];
	/** Everyone the project itself names, as it writes them. */
	people?: { intro: string; names: readonly string[] };
	/** Where to find the project. */
	links: readonly { title: string; href: string; about: string }[];
}

export const credits: Readonly<Record<string, Credits>> = {
	'adp/git-history': {
		title: 'All credit for the idea goes to Gource',
		paragraphs: [
			'The idea behind this tool is not ours. It comes from Gource, the software version control visualization that Andrew Caudwell first released in 2009. The repository as a living tree with its root in the centre, folders as branches and files as leaves, and the contributors who appear beside the files they are working on: all of that is Gource, and it was there long before this tool.',
			'Kudos to Andrew Caudwell and to everyone who helped build Gource. They saw that the history of a project, which most of us only know as a long list of changes, is really a story about people building something together, and they found a way to show it that anyone understands at first sight. It is a beautiful idea, beautifully made, and it has been given to everyone as free software.',
			'Git History is our tribute to that idea, brought into a document you can work in. It was written separately, contains no code or images of Gource, and is not affiliated with or endorsed by its makers. If you want to see the original, or make a film of the history of your own project, use Gource: it is wonderful, and it does far more than this tool does.',
		],
		people: {
			intro: 'A warm thank you as well to the people whom Gource names in its change log for their contributions, written as they are there:',
			names: [
				'sokripon', 'onlyJakob', 'cho-m', 'beroset', 'Ckhardin', 'Carl Colena', 'Lars Schmertmann', 'Victor Lopez', 'Joey Parrish', 'swoogles',
				'gh2k', 'malengrin', 'obarthel', 'cym13', 'HSorensen', 'circulosmeos', 'chrisf', 'mistydemeo', 'flameeyes', 'rmyorston', 'svenstaro',
				'matthiaskrgr', 'Jörg Bachmann', 'artzub', 'vszakats', 'Chris Forbes', 'Christian Köstlin', 'Siddhesh Poyarekar', 'Nick Moffit',
				'Oliver Smith', 'Peter Kjellerstedt', 'Jacob Metcalfe', 'John Arbash Meinel', 'Brendan Cully', 'HighlandSun', 'Justin Love', 'Bitshifter',
				'Pat Notz', 'Johannes Schindelin',
			],
		},
		links: [
			{ title: 'gource.io', href: 'https://gource.io', about: 'the home of Gource, where you can download it.' },
			{ title: 'Gource on GitHub', href: 'https://github.com/acaudwell/Gource', about: 'its source code, under the GNU General Public License, version 3 or later. Give it a star.' },
			{ title: 'Videos made with Gource', href: 'https://github.com/acaudwell/Gource/wiki/Videos', about: 'the histories of many well-known projects, as its users have filmed them.' },
		],
	},
};
