


/**
 * projects.ts = Projects
 *
 * @summary
 * The list of projects the site showcases, with the type every record
 * follows, which holds fields such as a project's name, links, and
 * screenshot. Two counts are taken from the list, the projects shipped (plus
 * this site, which the list leaves out) and the clients served, so both grow
 * as projects are added. Each record names its screenshot, whose copies
 * npm run images renders into src/assets/images. The list holds no imports,
 * so the build's config can read it too.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type ProRecTyp = { // What: Project Record Type. Why: Every project record shares one shape. How: This names every field a project record carries.


	arcBoo? : boolean,  // What: Archived Boolean. Why: A site no longer online, or no longer z4nta0's work, is shown as it was archived. How: This marks a project whose live link opens its Internet Archive capture.
	cliBoo  : boolean,  // What: Client Boolean. Why: Home counts the client projects apart from z4nta0's own. How: This is true for a site built for a client.
	desStr  : string,   // What: Description String. Why: The card says what the project is. How: This is a sentence shown under the title.
	feaBoo? : boolean,  // What: Featured Boolean. Why: Home shows only featured projects. How: This marks a project as one of them.
	gitStr? : string,   // What: GitHub String. Why: A visitor can read the project's source. How: This is its repository's URL.
	ideStr  : string,   // What: Identifier String. Why: React needs a stable key for each card. How: This is a unique ID per project.
	imaStr  : string,   // What: Image String. Why: The card shows a screenshot of the site. How: This is the screenshot's name, its files' names without their -website ending.
	livStr? : string,   // What: Live String. Why: A visitor can open the finished site. How: This is the live site's URL.
	tagArr  : string[], // What: Tag Array. Why: The card lists the project's technologies, and the Work page filters by them. How: This holds each technology's name.
	titStr  : string,   // What: Title String. Why: The card names the project. How: This is its name.
	yeaNum  : number    // What: Year Number. Why: The card's badge shows when the project was built. How: This is the year.


};

// #endregion Types



// #region Constants

// #region PRO_REC_ARR

/**
 * PRO_REC_ARR = Project Record Array
 *
 * @summary
 * Every project the site showcases, in the order the Work page shows them.
 * Every record shares the {@link ProRecTyp} shape, so its fields carry no
 * comments of their own:
 *
 * - `arcBoo` (Boolean): Archived Boolean, true for a project whose live link
 *   opens its Internet Archive capture.
 *
 * - `cliBoo` (Boolean): Client Boolean, true for a site built for a client.
 *
 * - `desStr` (String): Description String, the sentence under the title.
 *
 * - `feaBoo` (Boolean): Featured Boolean, true for a project Home can show.
 *
 * - `gitStr` (String): GitHub String, the repository's URL.
 *
 * - `ideStr` (String): Identifier String, the card's unique React key.
 *
 * - `imaStr` (String): Image String, the screenshot's name.
 *
 * - `livStr` (String): Live String, the live site's URL, or its archived
 *   capture's.
 *
 * - `tagArr` (Array): Tag Array, the technologies the card lists.
 *
 * - `titStr` (String): Title String, the project's name.
 *
 * - `yeaNum` (Number): Year Number, the year the badge shows.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const PRO_REC_ARR : ProRecTyp[] = [ // What: Project Record Array. Why: Every page that lists projects reads this one list, so a new project is added in one place. How: Each record holds one project's card content.


	{ // What: Ease My Life Project Record. Why: Ease My Life is one of the projects the site showcases. How: This holds its card's text, links, screenshot, and tags.


		cliBoo : false,
		feaBoo : true,
		gitStr : 'https://github.com/z4nta0/ease-my-life',
		ideStr : 'proj-01',
		imaStr : 'ease-my-life',
		livStr : 'https://easemylife.app/',
		tagArr : [ 'React', 'TypeScript', 'Node.js', 'React Router', 'Vite' ],
		titStr : 'Ease My Life',
		yeaNum : 2026,

		desStr : "A progressive web app todo list application that decides what to do, so that you don't have to."


	},

	{ // What: Hair Designs Project Record. Why: Hair Designs is one of the projects the site showcases. How: This holds its card's text, links, screenshot, and tags.


		cliBoo : true,
		feaBoo : true,
		gitStr : 'https://github.com/z4nta0/hair-designs',
		ideStr : 'proj-02',
		imaStr : 'hair-designs',
		livStr : 'https://hairdesigns.hair/',
		tagArr : [ 'React', 'TypeScript', 'Node.js', 'React Router', 'Vite' ],
		titStr : 'Hair Designs',
		yeaNum : 2026,

		desStr : 'A website for a local business of hair designers and licensed cosmetologists.'


	},

	{ // What: The Bernie Bears Project Record. Why: The Bernie Bears is one of the projects the site showcases. How: This holds its card's text, links, screenshot, and tags.


		cliBoo : true,
		feaBoo : true,
		gitStr : 'https://github.com/z4nta0/the-bernie-bears',
		ideStr : 'proj-03',
		imaStr : 'the-bernie-bears',
		livStr : 'https://theberniebears.dog/',
		tagArr : [ 'React', 'TypeScript', 'Node.js', 'React Router', 'Vite' ],
		titStr : 'The Bernie Bears',
		yeaNum : 2026,

		desStr : 'A website for a social media influencer about two adorable Bernese Mountain Dogs.'


	},

	{ // What: Tony's Toppers Project Record. Why: Tony's Toppers is one of the projects the site showcases. How: This holds its card's text, links, screenshot, and tags.


		cliBoo : true,
		feaBoo : true,
		gitStr : 'https://github.com/z4nta0/tonys-toppers',
		ideStr : 'proj-04',
		imaStr : 'tonys-toppers',
		livStr : 'https://tonystoppers.com/',
		tagArr : [ 'React', 'TypeScript', 'Node.js', 'React Router', 'Vite' ],
		titStr : "Tony's Toppers",
		yeaNum : 2026,

		desStr : 'A website for a young man with Down syndrome who sells handmade crafts.'


	},

	{ // What: Seal and Shield Project Record. Why: Seal and Shield is one of the projects the site showcases. How: This holds its card's text, links, screenshot, and tags.


		cliBoo : true,
		feaBoo : true,
		gitStr : 'https://github.com/z4nta0/seal-and-shield',
		ideStr : 'proj-05',
		imaStr : 'seal-and-shield',
		livStr : 'https://sealandshieldroof.com/',
		tagArr : [ 'React', 'TypeScript', 'Node.js', 'React Router', 'Vite' ],
		titStr : 'Seal and Shield',
		yeaNum : 2026,

		desStr : 'A website for Seal and Shield, a commercial roofing contractor based in Lawrence, Kansas.'


	},

	{ // What: Reese Roofing Project Record. Why: Reese Roofing is one of the projects the site showcases. How: This holds its card's text, links, screenshot, and tags.


		cliBoo : true,
		feaBoo : true,
		gitStr : 'https://github.com/z4nta0/reese-roofing',
		ideStr : 'proj-06',
		imaStr : 'reese-roofing',
		livStr : 'https://reese-roofing.netlify.app/',
		tagArr : [ 'React', 'TypeScript', 'Node.js', 'React Router', 'Vite' ],
		titStr : 'Reese Roofing',
		yeaNum : 2026,

		desStr : 'A mockup website for a fictional roofing company, designed as a concept for a Lawrence, Kansas client.'


	},

	{ // What: TechGeek.support Project Record. Why: TechGeek.support is one of the projects the site showcases. How: This holds its card's text, links, screenshot, and tags.


		cliBoo : false,
		feaBoo : true,
		gitStr : 'https://github.com/z4nta0/tech-geek-support',
		ideStr : 'proj-07',
		imaStr : 'tech-geek-support',
		livStr : 'https://techgeek.support/',
		tagArr : [ 'React', 'TypeScript', 'Node.js', 'React Router', 'Vite' ],
		titStr : 'TechGeek.support',
		yeaNum : 2026,

		desStr : 'A sister site to TechGeek.dev with free, friendly tech help for everyday people, through plain-spoken articles and questions answered by email.'


	},

	{ // What: TechGeek.cards Project Record. Why: TechGeek.cards is one of the projects the site showcases. How: This holds its card's text, links, screenshot, and tags.


		cliBoo : false,
		feaBoo : true,
		gitStr : 'https://github.com/z4nta0/tech-geek-cards',
		ideStr : 'proj-08',
		imaStr : 'tech-geek-cards',
		livStr : 'https://techgeek.cards/',
		tagArr : [ 'React', 'TypeScript', 'GSAP', 'React Router', 'Vite' ],
		titStr : 'TechGeek.cards',
		yeaNum : 2026,

		desStr : 'A sister site to TechGeek.dev with animated digital greeting cards, each one hand-coded to play in the browser and sent as a link.'


	},

	{ // What: Come Hang Project Record. Why: Come Hang is one of the projects the site showcases. How: This holds its card's text, links, screenshot, and tags.


		cliBoo : false,
		feaBoo : true,
		gitStr : 'https://github.com/z4nta0/come-hang',
		ideStr : 'proj-09',
		imaStr : 'come-hang',
		livStr : 'https://comehang.app/',
		tagArr : [ 'React', 'TypeScript', 'Firebase', 'React Router', 'Vite' ],
		titStr : 'Come Hang',
		yeaNum : 2026,

		desStr : 'A progressive web app for getting a group together, with a group chat, an event planner with a bring list, photo sharing, and location sharing on the day of the event.'


	},

	{ // What: Lake Pomme de Terre Eats Project Record. Why: Lake Pomme de Terre Eats is one of the projects the site showcases. How: This holds its card's text, links, screenshot, and tags.


		cliBoo : false,
		feaBoo : true,
		gitStr : 'https://github.com/z4nta0/pomme-deterre-eats',
		ideStr : 'proj-10',
		imaStr : 'pomme-deterre-eats',
		livStr : 'https://pommedeterreeats.com/',
		tagArr : [ 'React', 'TypeScript', 'Node.js', 'React Router', 'Vite' ],
		titStr : 'Lake Pomme de Terre Eats',
		yeaNum : 2026,

		desStr : 'A guide to the places to eat around Lake Pomme de Terre in southwest Missouri, with a search, town and kind filters, and a page for each place styled like the business itself.'


	},

	{ // What: Echoes Technical Services Project Record. Why: Echoes Technical Services, z4nta0's first website, is one of the projects the site showcases. How: This holds its card's text, archived link, screenshot, and tags.


		arcBoo : true,
		cliBoo : false,
		ideStr : 'proj-11',
		imaStr : 'echoes-technical-services',
		livStr : 'https://web.archive.org/web/20180318192929/http://www.s1lentechoes.com/',
		tagArr : [ 'HTML', 'CSS', 'JavaScript', 'Apache' ],
		titStr : 'Echoes Technical Services',
		yeaNum : 2013,

		desStr : 'My first website, a developer portfolio and computer help service, live from 2013 to 2018.'


	},

	{ // What: Heritage Baptist Church Project Record. Why: The church's website is one of the projects the site showcases. How: This holds its card's text, archived link, screenshot, and tags.


		arcBoo : true,
		cliBoo : true,
		ideStr : 'proj-12',
		imaStr : 'heritage-baptist-church',
		livStr : 'https://web.archive.org/web/20220318202926/https://www.theheritagebaptist.church/',
		tagArr : [ 'HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Apache' ],
		titStr : 'Heritage Baptist Church of Bolivar, MO',
		yeaNum : 2018,

		desStr : 'A website for a local church, built for family, with member accounts, a member chat, and an events page, which I ran from August 2018 to March 2022.'


	}


];

// #endregion PRO_REC_ARR



const CLI_COU_NUM = PRO_REC_ARR.filter( ( proRecObj ) => proRecObj.cliBoo ).length; // What: Client Count Number. Why: The count should grow as client projects are added. How: This counts the records built for a client.
const SHI_COU_NUM = PRO_REC_ARR.length + 1;                                         // What: Shipped Count Number. Why: The count should grow as projects are added, and this site is a shipped project too, though it's left off the Work page since its visitors are already here. How: This counts every record, plus 1 for this site.

// #endregion Constants



// #region Exports

export { CLI_COU_NUM, PRO_REC_ARR, type ProRecTyp, SHI_COU_NUM }; // What: Named Exports. Why: Other files read the project list, its record type, and the two counts. How: This exports the list, its type, and both counts.

// #endregion Exports


