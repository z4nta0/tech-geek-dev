


// #region Imports

import cssModObj from './about.module.css';          // What: CSS Module Object. Why: The About page's own styles live in its own module. How: This maps each class name in about.module.css to its hashed module class.
import porMedUrl from './self-portrait-medium.webp'; // What: Portrait Medium URL. Why: A dense wide screen shows the portrait about 485 device pixels wide. How: Vite resolves this to the 496px copy's fingerprinted URL.
import porSmaUrl from './self-portrait-small.webp';  // What: Portrait Small URL. Why: A phone and a wide screen of ordinary density show the portrait at most about 320 device pixels wide. How: Vite resolves this to the 336px copy's fingerprinted URL.
import selPorUrl from './self-portrait.webp';        // What: Self Portrait URL. Why: The densest screens show the portrait up to about 727 device pixels wide. How: Vite resolves this to the full copy's fingerprinted URL.


import { GeoBacCom    } from '../../ui/geo-bg.tsx';                    // What: Geometric Background Component. Why: Some sections, such as the hero, sit over faint patterns. How: This draws each section's pattern.
import { Link         } from 'react-router';                           // What: Link. Why: The hero's button moves to the Contact page without a full page load. How: This renders it as a router link.
import { POR_SIZ_STR  } from './portrait-sources.ts';                  // What: Portrait Sizes String. Why: The browser picks a copy by how wide the portrait shows. How: The portrait's image passes it as its sizes.
import { porSouFun    } from './portrait-sources.ts';                  // What: Portrait Sources Function. Why: The portrait comes in three copies. How: The portrait's image lists them through it.
import { SecHeaCom    } from '../../ui/section-header.tsx';            // What: Section Header Component. Why: Several of the page's sections, such as the timeline, open with a heading block. How: This renders each label, title, and subtitle.
import { SHI_COU_NUM  } from '../../ui/projects.ts';                   // What: Shipped Count Number. Why: The hero's floating fact counts the projects shipped. How: This is the count taken from the project list.
import { TagLabCom    } from '../../ui/tag.tsx';                       // What: Tag Label Component. Why: Each skill shows as a pill. How: This renders one tag per skill.
import { usePagDesFun } from 'techgeek-design/ui/page-description.ts'; // What: Use Page Description Function. Why: The page's search description differs from the home page's. How: The page calls it to swap the one description tag's text while it shows.


import type { JSX } from 'react'; // What: JSX. Why: The component declares the element it returns. How: This types its return as a JSX element.

// #endregion Imports



/**
 * about.tsx = About
 *
 * @summary
 * The About page: a hero introducing z4nta0 beside a portrait framed by
 * hexagons, which stacks above it at 768px and below, with two floating facts;
 * the skills grouped by area; the journey from a first computer in 2004 to
 * today, as a timeline; the four values behind the work; and a closing
 * invitation to support the work with a tip on Ko-fi. The projects shipped
 * fact is counted from the project list, so it grows as projects are added.
 *
 * Sections:
 *  - Constants
 *  - Components
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

// #region SKI_GRO_ARR

/**
 * SKI_GRO_ARR = Skill Group Array
 *
 * @summary
 * The skills grid's groups, in the order they show. Every row shares one
 * shape, so its fields carry no comments of their own:
 *
 * - `labStr` (String): Label String, the group's heading, also its React
 *   key.
 *
 * - `skiArr` (Array): Skill Array, the technologies in the group, each shown
 *   as a tag.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const SKI_GRO_ARR = [ // What: Skill Group Array. Why: The skills grid shows the same groups every visit. How: Each row names a group and its technologies.


	{ // What: Frontend Group Row. Why: The interface side of the work gets its own group. How: This lists its technologies.


		labStr : 'Frontend',
		skiArr : [ 'React', 'TypeScript', 'JavaScript', 'Next.js', 'Vite', 'HTML', 'CSS / Sass', 'GreenSock', 'React Router', 'PWAs' ]


	},

	{ // What: Backend Group Row. Why: The server side of the work gets its own group. How: This lists its technologies.


		labStr : 'Backend',
		skiArr : [ 'Node.js', 'Express', 'REST APIs', 'PHP', 'Firebase' ]


	},

	{ // What: Data Group Row. Why: The work's data stores get their own group. How: This lists its databases.


		labStr : 'Data',
		skiArr : [ 'MongoDB', 'MySQL', 'Firestore', 'Realtime Database', 'IndexedDB' ]


	},

	{ // What: DevOps Group Row. Why: The tools that serve and deploy the work get their own group. How: This lists its tools.


		labStr : 'DevOps',
		skiArr : [ 'Apache', 'Netlify', 'Cloudflare', 'GitHub Actions' ]


	}


];

// #endregion SKI_GRO_ARR



// #region TIM_MIL_ARR

/**
 * TIM_MIL_ARR = Timeline Milestone Array
 *
 * @summary
 * The journey the timeline shows, newest first. Every row shares one shape,
 * so its fields carry no comments of their own:
 *
 * - `desStr` (String): Description String, what happened that year.
 *
 * - `orgStr` (String): Organization String, who the work was for.
 *
 * - `titStr` (String): Title String, the milestone's name.
 *
 * - `yeaStr` (String): Year String, the milestone's year, also its React
 *   key.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const TIM_MIL_ARR = [ // What: Timeline Milestone Array. Why: The timeline shows the same milestones every visit. How: Each row holds one milestone.


	{ // What: Web Veteran Row. Why: This is the latest milestone. How: This is the 2026 entry.


		orgStr : 'Freelance',
		titStr : 'Web Veteran',
		yeaStr : '2026',

		desStr : 'With the rise of AI, design is no longer a constraint, so I can focus on coding and deliver solutions far faster.'


	},

	{ // What: Full Stack Developer Row. Why: This marks the first website with a backend. How: This is the 2018 entry.


		orgStr : 'Freelance',
		titStr : 'Full Stack Developer',
		yeaStr : '2018',

		desStr : 'A website for a local church, whose simple social features taught me all about backend architecture using Apache, PHP, and MySQL.'


	},

	{ // What: Web App Developer Row. Why: This marks the first web app. How: This is the 2017 entry.


		orgStr : 'Self',
		titStr : 'Web App Developer',
		yeaStr : '2017',

		desStr : 'A personal web app that creates a todo list using randomly generated tasks with a Node.js, Express.js, and MongoDB backend.'


	},

	{ // What: Tech Veteran Row. Why: This marks the first custom computer. How: This is the 2014 entry.


		orgStr : 'Self',
		titStr : 'Tech Veteran',
		yeaStr : '2014',

		desStr : 'My first fully custom built computer, allowing me to explore advanced hardware configurations and performance optimizations.'


	},

	{ // What: Web Newbie Row. Why: This marks the start of coding. How: This is the 2013 entry.


		orgStr : 'Self',
		titStr : 'Web Newbie',
		yeaStr : '2013',

		desStr : 'My first foray into coding, building websites with simple HTML, CSS, and JavaScript, starting with my own, Echoes Technical Services.'


	},

	{ // What: Tech Tinkerer Row. Why: This marks the first hardware upgrades. How: This is the 2007 entry.


		orgStr : 'Self',
		titStr : 'Tech Tinkerer',
		yeaStr : '2007',

		desStr : 'My first experiments with changing and upgrading my computer hardware, setting the stage for building my own custom computers.'


	},

	{ // What: Tech Newbie Row. Why: This is where it all began. How: This is the 2004 entry.


		orgStr : 'Self',
		titStr : 'Tech Newbie',
		yeaStr : '2004',

		desStr : 'I purchased my first personally owned computer, sparking my passion for technology.'


	}


];

// #endregion TIM_MIL_ARR



const TIP_URL_STR = 'https://ko-fi.com/techgeekdev'; // What: Tip URL String. Why: The Support section's button opens z4nta0's Ko-fi page. How: This is the page's public address, written here since it never changes between builds.



// #region VAL_CAR_ARR

/**
 * VAL_CAR_ARR = Value Card Array
 *
 * @summary
 * The values section's cards, in the order they show. Every row shares one
 * shape, so its fields carry no comments of their own:
 *
 * - `desStr` (String): Description String, the sentence under the title.
 *
 * - `icoStr` (String): Icon String, the geometric symbol above the title.
 *
 * - `titStr` (String): Title String, the value's name, also its React key.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const VAL_CAR_ARR = [ // What: Value Card Array. Why: The values section shows the same four cards every visit. How: Each row holds one value.


	{ desStr : 'I take time to do it right. Technical debt has compounding interest.',                      icoStr : '⬡', titStr : 'Craft Over Speed'     }, // What: Craft Over Speed Row. Why: Doing it right comes first. How: This is the first value.
	{ desStr : 'The web is for everyone. I build with WCAG compliance as a baseline, not an afterthought.', icoStr : '◎', titStr : 'Accessibility First'  }, // What: Accessibility First Row. Why: The work serves everyone. How: This is the second value.
	{ desStr : "I'd rather tell you something takes three weeks than promise one and deliver late.",        icoStr : '△', titStr : 'Honest Communication' }, // What: Honest Communication Row. Why: Clients hear the truth. How: This is the third value.
	{ desStr : 'The best developers I know are the most curious. I read, I experiment, I teach.',           icoStr : '◇', titStr : 'Continuous Learning'  }  // What: Continuous Learning Row. Why: The craft keeps moving. How: This is the last value.


];

// #endregion VAL_CAR_ARR

// #endregion Constants



// #region Components

// #region AboPagCom

/**
 * AboPagCom = About Page Component
 *
 * @summary
 * Renders the About page. The hero pairs the introduction and its button to
 * the Contact page with the portrait in its hexagon frame and two floating
 * facts, the second counted from the project list. The skills section shows a
 * card per group in SKI_GRO_ARR with a tag per skill; the timeline shows
 * TIM_MIL_ARR's milestones joined by a line that stops at the last one; and
 * the values section shows a card per value in VAL_CAR_ARR. The portrait
 * frame, the flourish drawings, the timeline connectors, and the value symbols
 * are hidden from screen readers as decoration.
 *
 * It also sets the page's title and canonical address, which React moves
 * into the document head, and swaps the search description for its own
 * through usePagDesFun until the page leaves.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The page's title, canonical link, and wrapper div.
 *
 * @example
 * ```tsx
 * AboPagCom() // => <AboPagCom />
 * ```
 *
*/

function AboPagCom () : JSX.Element {


	usePagDesFun( 'Meet z4nta0, a full stack web developer since 2013 who cares about performance, accessibility, and clean, readable code.' ); // What: Page Description Call. Why: Search listings should describe this page, not repeat the home page. How: This swaps the one description tag's text for the page's own while it shows.



	return (


		<>{ /* What: Page Fragment. Why: The page's head tags and its content render side by side. How: This groups them without adding an element. */ }


			<title>About z4nta0, Full Stack Web Developer | TechGeek.dev</title>{ /* What: Page Title Element. Why: A visitor's tab, history, and search listings should name the page. How: React 19 moves this title into the document head while the page is shown. */ }

			<link
				href='https://techgeek.dev/about'
				rel='canonical'
			/>{ /* What: Canonical Link Element. Why: Every address Netlify serves the page at should count as its one live address. How: React 19 moves this link into the document head while the page is shown. */ }



			<div className={ cssModObj.pagEntDiv }>{ /* What: Page Enter Div Element. Why: The page's sections stack in one column. How: This holds them and fades in like every page. */ }


				<section className={ cssModObj.aboHerSec }>{ /* What: About Hero Section Element. Why: The page opens by introducing z4nta0. How: This holds the pattern and the hero's two columns. */ }


					<GeoBacCom
						patOpaStr='var( --cdn-pow-006-rec )' // Core-Design-Number to the Power of 6 Reciprocal ~= 0.185
						patVarStr='dots'
					/>{ /* What: Geometric Background Component. Why: A faint field of dots sits behind the hero. How: This draws it at about 19% strength. */ }



					<div className={ cssModObj.herGriDiv }>{ /* What: Hero Grid Div Element. Why: The introduction and the portrait sit side by side in the page's centered column. How: This lays out the two columns, the portrait beside the paragraphs below a full-width heading at 1,024px and below, and stacks them at 768px and below with the portrait first. */ }


						<div className={ cssModObj.herTexDiv }>{ /* What: Hero Text Div Element. Why: The introduction reads as one column above 1,024px. How: This stacks the label, heading, paragraphs, and button, and at 1,024px and below dissolves so each takes its own place in the hero grid. */ }


							<span className={ cssModObj.herLabSpa }>{ /* What: Hero Label Span Element. Why: A small label names the page above its heading. How: This shows "About Me" after a short rule. */ }


								<span className={ cssModObj.herLinSpa } />{ /* What: Hero Line Span Element. Why: A short rule leads into the label. How: This draws the rule. */ }

								About Me


							</span>

							<h1 className={ cssModObj.herTitHea }>{ /* What: Hero Title Heading Element. Why: The page's heading sums up z4nta0 in three phrases. How: This sets "Dev. Creator." over "Problem Solver.", the second line in the accent. */ }
								Dev. Creator.<br />
								<span className={ cssModObj.titAccSpa }>Problem Solver.</span>{ /* What: Title Accent Span Element. Why: The heading's second line carries the accent. How: This sets "Problem Solver." in the dark blue. */ }
							</h1>

							<p className={ cssModObj.herLeaPar }>{ /* What: Hero Lead Paragraph Element. Why: The opening line says who z4nta0 is. How: This shows it in the larger lead style. */ }
								I'm a full-stack web developer with a passion for building things that
								are fast, accessible, and beautiful. I live at the intersection of
								engineering discipline and creative curiosity.
							</p>

							<p className={ cssModObj.herBodPar }>{ /* What: Hero Body Paragraph Element. Why: A second paragraph tells the longer story. How: This describes the years of work and who it's for. */ }
								Based in the American Midwest, I've spent the last ten plus years turning
								my coding curiosity into a deep understanding of web development. Whether
								that's a side project for myself, fun websites for friends and family, or
								websites for local businesses, I bring the same level of care to all of it.
							</p>



							<div className={ cssModObj.herActDiv }>{ /* What: Hero Actions Div Element. Why: The introduction ends with its next step. How: This holds the button. */ }


								<Link
									className={ cssModObj.butPriAnc }

									to='/contact'
								>Work With Me</Link>{ /* What: Button Primary Anchor Link. Why: A visitor who likes what they read can get in touch. How: This routes to the Contact page as a button. */ }


							</div>


						</div>



						<div className={ cssModObj.herVisDiv }>{ /* What: Hero Visual Div Element. Why: The portrait and the facts illustrate the introduction. How: This holds the framed portrait, with room above and below it for the two floating facts, and at 768px and below the flourishes either side of it. */ }


							<svg
								className={` ${ cssModObj.porFloSvg }   ${ cssModObj.porFloSvgLeft } `}

								viewBox='0 0 60 240'

								aria-hidden='true'
							>{ /* What: Portrait Flourish SVG Left Element. Why: A phone's single column leaves empty room beside the smaller portrait, which a little of the site's geometric style fills. How: This draws a hexagon, linked nodes, and a small filled hexagon down the portrait's left side, shown only once the hero stacks, hidden from screen readers as decoration. */ }


								<polygon
									style={{ opacity : 'var( --cdn-pow-002-rec )' }} // Core-Design-Number to the Power of 2 Reciprocal ~= 0.570

									fill='none'
									points='30,8 50,20 50,44 30,56 10,44 10,20'
									stroke='var( --acc-mai-col )' // Accent Main Color = #F26419
									strokeWidth='1.5'
								/>{ /* What: Flourish Hexagon Polygon Element. Why: An outlined hexagon echoes the portrait's frame. How: This traces it in orange at about 57% strength at the drawing's top. */ }

								<line
									style={{ opacity : 'var( --cdn-pow-002-rec )' }} // Core-Design-Number to the Power of 2 Reciprocal ~= 0.570

									stroke='var( --acc-sec-col )' // Accent Secondary Color = #7DB9D8
									strokeWidth='1'
									x1='30'
									x2='30'
									y1='56'
									y2='128'
								/>{ /* What: Flourish Link Line Element. Why: Lines join the drawing's shapes the way Home's code window links its nodes. How: This drops a thin blue line from the hexagon to a node. */ }

								<circle
									cx='30'
									cy='132'
									fill='var( --acc-sec-col )' // Accent Secondary Color = #7DB9D8
									r='4'
								/>{ /* What: Flourish Node Circle Element. Why: A node marks where the lines meet. How: This draws a blue dot. */ }

								<line
									style={{ opacity : 'var( --cdn-pow-002-rec )' }} // Core-Design-Number to the Power of 2 Reciprocal ~= 0.570

									stroke='var( --acc-sec-col )' // Accent Secondary Color = #7DB9D8
									strokeWidth='1'
									x1='30'
									x2='16'
									y1='132'
									y2='180'
								/>{ /* What: Flourish Link Line Element. Why: Lines join the drawing's shapes the way Home's code window links its nodes. How: This angles a thin blue line down to a second node. */ }

								<circle
									style={{ opacity : 'var( --cdn-pow-001-rec )' }} // Core-Design-Number to the Power of 1 Reciprocal ~= 0.755

									cx='16'
									cy='184'
									fill='var( --acc-mai-col )' // Accent Main Color = #F26419
									r='3'
								/>{ /* What: Flourish Node Circle Element. Why: A node marks where the lines meet. How: This draws a smaller orange dot at about 75% strength. */ }

								<polygon
									style={{ opacity : 'var( --cdn-pow-004-rec )' }} // Core-Design-Number to the Power of 4 Reciprocal ~= 0.325

									fill='var( --acc-sec-col )' // Accent Secondary Color = #7DB9D8
									points='40,200 52,207 52,221 40,228 28,221 28,207'
								/>{ /* What: Flourish Hexagon Polygon Element. Why: A small filled hexagon closes the drawing. How: This fills it in blue at about 33% strength at the drawing's bottom. */ }


							</svg>

							<svg
								className={` ${ cssModObj.porFloSvg }   ${ cssModObj.porFloSvgRight } `}

								viewBox='0 0 60 240'

								aria-hidden='true'
							>{ /* What: Portrait Flourish SVG Right Element. Why: A phone's single column leaves empty room beside the smaller portrait, which a little of the site's geometric style fills. How: This draws linked nodes, a small filled hexagon, and an outlined hexagon down the portrait's right side, mirroring the left drawing, shown only once the hero stacks, hidden from screen readers as decoration. */ }


								<circle
									style={{ opacity : 'var( --cdn-pow-001-rec )' }} // Core-Design-Number to the Power of 1 Reciprocal ~= 0.755

									cx='40'
									cy='20'
									fill='var( --acc-mai-col )' // Accent Main Color = #F26419
									r='3'
								/>{ /* What: Flourish Node Circle Element. Why: A node starts the drawing's chain. How: This draws a small orange dot at about 75% strength at the drawing's top. */ }

								<line
									style={{ opacity : 'var( --cdn-pow-002-rec )' }} // Core-Design-Number to the Power of 2 Reciprocal ~= 0.570

									stroke='var( --acc-sec-col )' // Accent Secondary Color = #7DB9D8
									strokeWidth='1'
									x1='40'
									x2='22'
									y1='20'
									y2='70'
								/>{ /* What: Flourish Link Line Element. Why: Lines join the drawing's shapes the way Home's code window links its nodes. How: This angles a thin blue line down to a second node. */ }

								<circle
									cx='22'
									cy='74'
									fill='var( --acc-sec-col )' // Accent Secondary Color = #7DB9D8
									r='4'
								/>{ /* What: Flourish Node Circle Element. Why: A node marks where the lines meet. How: This draws a blue dot. */ }

								<polygon
									style={{ opacity : 'var( --cdn-pow-004-rec )' }} // Core-Design-Number to the Power of 4 Reciprocal ~= 0.325

									fill='var( --acc-mai-col )' // Accent Main Color = #F26419
									points='30,106 42,113 42,127 30,134 18,127 18,113'
								/>{ /* What: Flourish Hexagon Polygon Element. Why: A small filled hexagon sits mid-drawing. How: This fills it in orange at about 33% strength. */ }

								<polygon
									style={{ opacity : 'var( --cdn-pow-002-rec )' }} // Core-Design-Number to the Power of 2 Reciprocal ~= 0.570

									fill='none'
									points='30,174 49,185 49,207 30,218 11,207 11,185'
									stroke='var( --acc-sec-col )' // Accent Secondary Color = #7DB9D8
									strokeWidth='1.5'
								/>{ /* What: Flourish Hexagon Polygon Element. Why: An outlined hexagon echoes the portrait's frame. How: This traces it in blue at about 57% strength at the drawing's bottom. */ }


							</svg>



							<div className={ cssModObj.porWraDiv }>{ /* What: Portrait Wrap Div Element. Why: The portrait sits inside its hexagon frame, with a fact card off its top and bottom corners. How: This layers the frame, the photo, and the two facts, which are placed against the portrait itself. */ }


								<div aria-hidden='true'>{ /* What: Portrait Frame Div Element. Why: Hexagons frame the portrait in the site's geometric style. How: This holds the frame drawing, hidden from screen readers as decoration. */ }


									<svg
										className={ cssModObj.porFraSvg }

										fill='none'
										viewBox='0 0 320 360'
									>{ /* What: Portrait Frame SVG Element. Why: The frame is two nested hexagons. How: This draws them behind the photo. */ }


										<polygon
											opacity='0.5'
											points='160,10 310,90 310,270 160,350 10,270 10,90'
											stroke='var( --acc-mai-col )' // Accent Main Color = #F26419
											strokeWidth='2'
										/>{ /* What: Outer Frame Polygon Element. Why: The frame's outer hexagon is orange. How: This traces it at half strength. */ }

										<polygon
											style={{ opacity : 'var( --cdn-pow-004-rec )' }} // Core-Design-Number to the Power of 4 Reciprocal ~= 0.325

											points='160,30 290,100 290,260 160,330 30,260 30,100'
											stroke='var( --acc-sec-col )' // Accent Secondary Color = #7DB9D8
											strokeWidth='1'
										/>{ /* What: Inner Frame Polygon Element. Why: A thinner blue hexagon nests inside the first. How: This traces it at about 33% strength. */ }


									</svg>


								</div>


								<img
									className={ cssModObj.porPhoIma }

									fetchPriority='high' // What: Fetch Priority. Why: The portrait is the page's largest first paint on a phone, measured by PageSpeed. How: This asks the browser to fetch it ahead of other images, as the raw page's preload does.
									height='963' // What: Intrinsic Height. Why: The browser reserves the portrait's shape before it loads, so nothing moves. How: This is the encoded portrait's height in pixels.
									sizes={ POR_SIZ_STR }
									src={ selPorUrl }
									srcSet={ porSouFun( porSmaUrl, porMedUrl, selPorUrl ) } // What: Portrait Sources. Why: A phone shouldn't download the copy a dense wide screen needs. How: This offers the three copies by width, so the browser picks one that suits the screen.
									width='727' // What: Intrinsic Width. Why: The browser reserves the portrait's shape before it loads, so nothing moves. How: This is the encoded portrait's width in pixels.

									alt='Portrait of z4nta0'
								/>{ /* What: Portrait Photo Image Element. Why: A visitor sees who they'd be working with. How: This shows the portrait inside the frame. */ }

								<div className={` ${ cssModObj.floFacDiv }   ${ cssModObj.floFacDivTop } `}>{ /* What: Floating Fact Div Top Element. Why: A floating fact highlights the years of experience. How: This shows the figure over its label above the portrait's top right corner. */ }


									<span className={ cssModObj.facFigSpa }>10+</span>{ /* What: Fact Figure Span Element. Why: z4nta0 has been a developer since 2013. How: This shows ten plus. */ }

									<span className={ cssModObj.facLabSpa }>Years Experience</span>{ /* What: Fact Label Span Element. Why: The label says what the figure counts. How: This shows "Years Experience". */ }


								</div>

								<div className={` ${ cssModObj.floFacDiv }   ${ cssModObj.floFacDivBottom } `}>{ /* What: Floating Fact Div Bottom Element. Why: A floating fact highlights the projects shipped. How: This shows the figure over its label below the portrait's bottom left corner. */ }


									<span className={ cssModObj.facFigSpa }>{ SHI_COU_NUM }+</span>{ /* What: Fact Figure Span Element. Why: The count should grow as projects are added, and older projects that are no longer online still count. How: This shows the project list's count with a plus. */ }

									<span className={ cssModObj.facLabSpa }>Projects Shipped</span>{ /* What: Fact Label Span Element. Why: The label says what the figure counts. How: This shows "Projects Shipped". */ }


								</div>


							</div>


						</div>


					</div>


				</section>



				<section className={ cssModObj.aboSkiSec }>{ /* What: About Skills Section Element. Why: A visitor sees what z4nta0 works with. How: This holds the heading block and the skill groups. */ }


					<div className={ cssModObj.skiInnDiv }>{ /* What: Skills Inner Div Element. Why: The section sits in the page's centered column. How: This stacks the heading block and the grid. */ }


						<SecHeaCom
							labTexStr='Technical Skills'
							subTexStr='The tools and technologies I reach for, and know deeply enough to teach.'
							titTexStr='What I Work With'
						/>{ /* What: Section Header Component. Why: The section opens with its heading. How: This shows its label, title, and subtitle. */ }



						<div className={ cssModObj.skiGriDiv }>{ /* What: Skills Grid Div Element. Why: The groups line up in columns. How: This lays out one card per group. */ }


							{ SKI_GRO_ARR.map( ( skiGroObj ) => ( // What: Skill Group Map Call. Why: Every group gets a card. How: This renders one per row.


								<div
									key={ skiGroObj.labStr }

									className={ cssModObj.skiGroDiv }
								>{ /* What: Skill Group Div Element. Why: Each group is one card. How: This stacks its heading and its tags. */ }


									<div className={ cssModObj.groHeaDiv }>{ /* What: Group Header Div Element. Why: A dot leads into the group's name. How: This sets them side by side. */ }


										<span className={ cssModObj.groDotSpa } />{ /* What: Group Dot Span Element. Why: A small dot marks the group's heading. How: This draws it. */ }

										<h3 className={ cssModObj.groTitHea }>{ skiGroObj.labStr }</h3>{ /* What: Group Title Heading Element. Why: Each group is named. How: This shows the name as an h3 under the section's h2. */ }


									</div>



									<div className={ cssModObj.skiTagDiv }>{ /* What: Skill Tags Div Element. Why: The group's technologies read as one cluster of pills. How: This wraps the tags. */ }


										{ skiGroObj.skiArr.map( ( skiNamStr ) => ( // What: Skill Tag Map Call. Why: Every technology gets a pill. How: This renders one medium blue tag per name.


											<TagLabCom
												key={ skiNamStr }

												labTexStr={ skiNamStr }
												tagSizStr='md'
											/> // What: Tag Label Component. Why: The pill names one technology. How: This shows the name at the medium size.


										))}


									</div>


								</div>


							))}


						</div>


					</div>


				</section>



				<section className={ cssModObj.aboTimSec }>{ /* What: About Timeline Section Element. Why: A visitor sees how z4nta0 got here. How: This holds the pattern, the heading block, and the timeline. */ }


					<GeoBacCom
						patOpaStr='0.12'
						patVarStr='grid'
					/>{ /* What: Geometric Background Component. Why: A faint grid sits behind the timeline. How: This draws it at 12% strength. */ }



					<div className={ cssModObj.timInnDiv }>{ /* What: Timeline Inner Div Element. Why: The timeline sits in the page's centered column. How: This stacks the heading block and the milestones. */ }


						<SecHeaCom
							aliPosStr='center'
							labTexStr='Experience'
							titTexStr='My Journey'
						/>{ /* What: Section Header Component. Why: The section opens with its heading, centered over the timeline's center line above 768px. How: This shows its label and title centered. */ }



						<div className={ cssModObj.timLisDiv }>{ /* What: Timeline List Div Element. Why: The milestones stack newest first. How: This holds one item per milestone. */ }


							{ TIM_MIL_ARR.map( ( timMilObj, timIndNum ) => ( // What: Timeline Item Map Call. Why: Every milestone shows in order. How: This renders each one, with a connecting line under every one but the last.


								<div
									key={ timMilObj.yeaStr }

									className={ cssModObj.timIteDiv }
								>{ /* What: Timeline Item Div Element. Why: Each milestone is one row. How: This sets its year, its connector, and its text side by side. */ }


									<div className={ cssModObj.timLefDiv }>{ /* What: Timeline Left Div Element. Why: The year sits in its own column. How: This holds the year. */ }


										<span className={ cssModObj.timYeaSpa }>{ timMilObj.yeaStr }</span>{ /* What: Timeline Year Span Element. Why: Each milestone is dated. How: This shows the year. */ }


									</div>

									<div
										className={ cssModObj.timConDiv }

										aria-hidden='true'
									>{ /* What: Timeline Connector Div Element. Why: A dot and a line join the milestones. How: This draws them, hidden from screen readers as decoration. */ }


										<div className={ cssModObj.timDotDiv } />{ /* What: Timeline Dot Div Element. Why: Each milestone has its own dot. How: This draws it. */ }

										{ timIndNum < TIM_MIL_ARR.length - 1 && ( // What: Timeline Line Check. Why: The line joins a milestone to the next, so the last has none. How: This draws it under every milestone but the last.


											<div className={ cssModObj.timLinDiv } /> // What: Timeline Line Div Element. Why: A line leads down to the next milestone. How: This draws it.


										) }


									</div>

									<div className={ cssModObj.timCotDiv }>{ /* What: Timeline Content Div Element. Why: The milestone's text sits in its own column. How: This stacks its title, organization, and description. */ }


										<h3 className={ cssModObj.timTitHea }>{ timMilObj.titStr }</h3>{ /* What: Timeline Title Heading Element. Why: Each milestone is named. How: This shows the title as an h3 under the section's h2. */ }

										<span className={ cssModObj.timOrgSpa }>{ timMilObj.orgStr }</span>{ /* What: Timeline Organization Span Element. Why: The milestone says who the work was for. How: This shows the organization. */ }

										<p className={ cssModObj.timDesPar }>{ timMilObj.desStr }</p>{ /* What: Timeline Description Paragraph Element. Why: A sentence says what happened. How: This shows it. */ }


									</div>


								</div>


							))}


						</div>


					</div>


				</section>



				<section className={ cssModObj.aboValSec }>{ /* What: About Values Section Element. Why: The values show what drives the work. How: This holds the heading block and the value cards. */ }


					<div className={ cssModObj.valInnDiv }>{ /* What: Values Inner Div Element. Why: The section sits in the page's centered column. How: This stacks the heading block and the grid. */ }


						<SecHeaCom
							aliPosStr='center'
							labTexStr='How I Think'
							titTexStr='My Values'
						/>{ /* What: Section Header Component. Why: The section opens with its heading. How: This centers its label and title. */ }



						<div className={ cssModObj.valGriDiv }>{ /* What: Values Grid Div Element. Why: The value cards line up in columns. How: This lays out one card per value. */ }


							{ VAL_CAR_ARR.map( ( valCarObj ) => ( // What: Value Card Map Call. Why: Every value gets a card. How: This renders one per row.


								<div
									key={ valCarObj.titStr }

									className={ cssModObj.valCarDiv }
								>{ /* What: Value Card Div Element. Why: Each value is one card. How: This stacks its symbol, title, and description. */ }


									<span
										className={ cssModObj.valIcoSpa }

										aria-hidden='true'
									>{ valCarObj.icoStr }</span>{ /* What: Value Icon Span Element. Why: A geometric symbol marks each value. How: This shows the row's symbol, hidden from screen readers as decoration. */ }

									<h3 className={ cssModObj.valTitHea }>{ valCarObj.titStr }</h3>{ /* What: Value Title Heading Element. Why: Each value is named. How: This shows the title as an h3 under the section's h2. */ }

									<p className={ cssModObj.valDesPar }>{ valCarObj.desStr }</p>{ /* What: Value Description Paragraph Element. Why: A sentence says what the value means in practice. How: This shows it. */ }


								</div>


							))}


						</div>


					</div>


				</section>



				<section className={ cssModObj.aboSupSec }>{ /* What: About Support Section Element. Why: The page closes with a low-key invitation to tip, apart from the hero's invitation to hire. How: This holds the heading block and the Ko-fi button. */ }


					<div className={ cssModObj.supInnDiv }>{ /* What: Support Inner Div Element. Why: The section sits centered in the page's column. How: This stacks the heading block over the button. */ }


						<SecHeaCom
							aliPosStr='center'
							labTexStr='Support My Work'
							subTexStr="The projects I build for myself, like Ease My Life, TechGeek.support, and TechGeek.cards, are free to use, and their source code is available for anyone to read and learn from. If something I've made helped you, you can support my work with a tip on Ko-fi. It's never expected, and always appreciated."
							titTexStr='Buy Me a Coffee'
						/>{ /* What: Section Header Component. Why: The section opens with its heading and the invitation itself. How: This centers its label, title, and subtitle. */ }



						<a
							className={ cssModObj.butPriAnc }

							href={ TIP_URL_STR }
							rel='noopener noreferrer'
							target='_blank'
						>Buy Me a Coffee<span className={ cssModObj.visHidSpa }> (opens Ko-fi in a new tab)</span></a>{ /* What: Button Primary Anchor Element. Why: The invitation ends with its one action. How: This opens the Ko-fi page in a new tab, cut off from this page, telling screen reader users where it goes through a visually hidden note. */ }


					</div>


				</section>


			</div>


		</>


	);


}

// #endregion AboPagCom

// #endregion Components



// #region Exports

export { AboPagCom }; // What: Named Export. Why: The router's About route renders this page. How: This exports AboPagCom.

// #endregion Exports


