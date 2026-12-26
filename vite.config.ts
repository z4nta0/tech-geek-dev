


// #region Imports

import reaPluFun from '@vitejs/plugin-react'; // What: React Plugin Function. Why: Vite needs the React plugin to compile JSX. How: This is called first in the plugins array.


import { defineConfig } from 'vite';                                  // What: Define Config. Why: Vite's config helper passes the config through with its types. How: This wraps VIT_CON_OBJ.
import { POR_SIZ_STR  } from './src/pages/about/portrait-sources.ts'; // What: Portrait Sizes String. Why: About's raw page preloads the portrait, which has to pick the copy the page's image does. How: The portrait's preload row gives it as its sizes.
import { PRO_REC_ARR  } from './src/ui/projects.ts';                  // What: Project Record Array. Why: The site's summary for AI assistants lists every project, and Work's raw page preloads the first one's screenshot. How: llmTexFun links each record, and the screenshot's preload row names the first.
import { PRO_SIZ_STR  } from './src/pages/work/project-sizes.ts';     // What: Project Sizes String. Why: Work's raw page preloads the first screenshot, which has to pick the copy the page's image does. How: The screenshot's preload row gives it as its sizes.
import { readFile     } from 'node:fs/promises';                      // What: Read File. Why: The raw pages are copies of the built page, and their rules join the built _redirects. How: This reads both.
import { resolve      } from 'node:path';                             // What: Resolve. Why: The raw pages are written beside the built index.html. How: This joins the build folder with each file name.
import { writeFile    } from 'node:fs/promises';                      // What: Write File. Why: Each raw page, the rewrite rules, and the summary for AI assistants are files in the build. How: This writes them.


import type { Plugin } from 'vite'; // What: Plugin. Why: The config's own plugins are Vite plugins. How: This types their returns, which types their hooks.
import type { Rollup } from 'vite'; // What: Rollup. Why: The raw pages load the files the build split out for them. How: This names the types of the bundle the build hands its plugins.

// #endregion Imports



/**
 * vite.config.ts = Vite Config
 *
 * @summary
 * The build and dev server config. It compiles React, reads CSS module class
 * names as camelCase keys, and, for production builds only, compacts
 * index.html, which Vite processes but never minifies, so the page's comments
 * and indentation stay out of what visitors download. The built page
 * preloads the fonts its first load uses, and the build writes a copy of
 * it for each page that loads its code as a file of its own, which asks for
 * that file, and the page's largest first image, early. The build and the
 * dev server both serve llms.txt, the site's summary for AI assistants. It
 * also ships every asset as its own
 * file rather than inlining small ones, which the security policy would
 * refuse, with a source map beside each script, since the code is public,
 * and keeps the dev server's file watcher off folders that hold no app code,
 * such as the test output. Every other setting stays at Vite's default,
 * including copying the files in public/ (the icons, the social card, the
 * crawler files, and Netlify's _headers and _redirects) into the build
 * untouched.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const LIV_URL_STR = 'https://techgeek.dev/'; // What: Live URL String. Why: The summary for AI assistants links each page by its absolute address. How: Each address is built on the live site's root.

const PRE_FON_ARR : string[] = [ 'dm-mono-latin-400-normal', 'dm-mono-latin-500-normal', 'lora-latin-italic', 'syne-latin-normal' ]; // What: Preload Font Array. Why: Every page's first load fetches these four fonts, Lora's italic included, since the phone menu's tagline sits in the page while the menu is closed, and a font named only in the stylesheet starts loading a step late (measured 2026-12-25 with Lighthouse, which showed no cost to the first paint from preloading all four). How: The font preload plugin preloads the built files these names open.
const RAW_PAG_ARR : string[] = [ 'about', 'contact', 'work' ];                                                                       // What: Raw Page Array. Why: Each page that loads its code as a file of its own gets a copy of the built page that asks for that file early. How: Each name is the page's address, its folder in src/pages, and its file there.


type PreImaTyp = { sizStr : string, souArr : string[] }; // What: Preload Image Type. Why: A raw page preloads its largest first image as a choice of copies. How: This names the sizes its copies are picked by and its source files, each a path from the project root followed by its width descriptor.

// #region PRE_IMA_OBJ

/**
 * PRE_IMA_OBJ = Preload Image Object
 *
 * @summary
 * The image each raw page preloads, keyed by the page's address: the image
 * PageSpeed's phone test found to be the page's largest paint, which a
 * browser otherwise learns of only once the page's script has run. Each row
 * offers the same copies and sizes as the image in the page, so the browser
 * fetches one file for both: About's portrait, and on Work the first
 * project's screenshot, the first card the page shows. A page with no row
 * preloads no image.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const PRE_IMA_OBJ : Record< string, PreImaTyp[] > = { // What: Preload Image Object. Why: A page's largest first image should start loading from its raw HTML. How: This maps each such page's address to its preload rows.


	'about' : [ { sizStr : POR_SIZ_STR, souArr : [ 'src/pages/about/self-portrait-small.webp 336w', 'src/pages/about/self-portrait-medium.webp 496w', 'src/pages/about/self-portrait.webp 727w' ] } ], // What: About Row. Why: The portrait is About's largest first image. How: This preloads it, offering its three copies under the portrait's own sizes.
	'work'  : [ { sizStr : PRO_SIZ_STR, souArr : [ [ '-small', 440 ], [ '-phone', 680 ], [ '-medium', 1000 ], [ '-large', 1360 ], [ '', 1995 ] ].map( ( [ copEndStr, copWidNum ] ) => `src/assets/images/${ PRO_REC_ARR[ 0 ].imaStr }-website${ copEndStr }.webp ${ copWidNum }w` ) } ] // What: Work Row. Why: On a phone the first card's screenshot is Work's largest first image. How: This preloads the first project's screenshot, offering its five copies under the cards' sizes.


};

// #endregion PRE_IMA_OBJ

// #endregion Constants



// #region Helpers

// #region fonPreFun

/**
 * fonPreFun = Font Preload Function
 *
 * @summary
 * Builds the Vite plugin that has the shipped page fetch the fonts its first
 * load uses alongside its stylesheet. The fonts are named only inside the
 * stylesheet, so the browser otherwise finds them only once the stylesheet
 * has arrived, a step later, and the text waits on them. For production
 * builds only, this adds a preload of each font PRE_FON_ARR names to the
 * page's head, in the CORS mode a font face fetches in, so the preload is the
 * copy the page uses. The raw pages start from this page, so they carry the
 * preloads too.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The plugin object, for the config's plugins array.
 *
 * @example
 * ```ts
 * fonPreFun() // => { apply, name, transformIndexHtml }
 * ```
 *
*/

const fonPreFun = () : Plugin => ({ // What: Font Preload Function. Why: The text shouldn't wait for the stylesheet before its fonts start loading. How: This returns a build-only Vite plugin that preloads the first load's fonts from the page itself.


	apply : 'build',        // What: Apply. Why: Only a build knows the fonts' hashed names. How: This runs the plugin only during a production build.
	name  : 'font-preload', // What: Name. Why: Vite reports a plugin's warnings and errors under its name. How: This names the plugin.

	transformIndexHtml : ( htmTexStr, cotIndObj ) => ({ // What: Transform Index HTML Hook. Why: The preload belongs in the page's head. How: This keeps the page and adds a tag for each listed font in the bundle.


		html : htmTexStr, // What: HTML. Why: The page itself stays as it is. How: This hands it back unchanged.
		tags : Object.keys( cotIndObj.bundle ?? {} ).filter( ( bunFilStr ) => bunFilStr.endsWith( '.woff2' ) && PRE_FON_ARR.some( ( preFonStr ) => bunFilStr.startsWith( `assets/${ preFonStr }-` ) ) ).map( ( bunFilStr ) => ({ attrs : { as : 'font', crossorigin : '', href : `/${ bunFilStr }`, rel : 'preload', type : 'font/woff2' }, injectTo : 'head' as const, tag : 'link' }) ) // What: Tags. Why: Each font the first load uses should start loading with the page. How: This adds a preload link for each built font file a listed name opens, in the anonymous CORS mode a font face uses. // What: Type Assertion Note. Why: Vite's tag type takes only its named spots. How: The as const keeps 'head' a literal.


	})


});

// #endregion fonPreFun



// #region imaTagFun

/**
 * imaTagFun = Image Tag Function
 *
 * @summary
 * Builds the tags that have a raw page fetch its largest first image while
 * the app's script is still loading, from the page's rows in PRE_IMA_OBJ.
 * Each source file is looked up in the bundle by its path in the project, so
 * the tag names the built file's fingerprinted address. A row with one file
 * preloads it by address, and a row with several offers them by width under
 * the row's sizes, as the image in the page does. The build stops if a file
 * a row names isn't in the bundle, so a renamed image can't quietly drop its
 * preload.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param bunOutObj - Bundle Output Object: The bundle the build wrote.
 * @param pagKeyStr - Page Key String: The page's address, without its slash.
 *
 * @returns The preload tags, one per line, each followed by a line break, or
 *          an empty string for a page with no rows.
 *
 * @example
 * ```ts
 * imaTagFun(bunOutObj, 'about') // => '<link rel=\'preload\' ...>\n'
 * ```
 *
*/

const imaTagFun = ( bunOutObj : Rollup.OutputBundle, pagKeyStr : string ) : string => ( PRE_IMA_OBJ[ pagKeyStr ] ?? [] ).map( ( preImaObj ) => { // What: Image Tag Function. Why: A slow phone shouldn't wait for the app's script before fetching the page's largest first image. How: This builds one preload tag per row of the page's preload rows.


	const souUrlArr = preImaObj.souArr.map( ( souRowStr ) => { // What: Source URL Array. Why: The tag names built files, whose names carry hashes. How: This turns each source row into its built address, keeping its width descriptor.


		const [ souPatStr, widDesStr ] = souRowStr.split( ' ' ); // What: Source Path String. Why: The file is found in the bundle by its path. How: This is the row's part before its space. // What: Width Descriptor String. Why: A copy offered by width keeps its width. How: This is the row's part after its space, undefined for a lone file.

		const bunAssObj = Object.values( bunOutObj ).find( ( bunIteObj ) => bunIteObj.type === 'asset' && bunIteObj.originalFileNames.includes( souPatStr ) ); // What: Bundle Asset Object. Why: The built file's name carries a hash. How: This finds the asset built from the source file.


		if ( !bunAssObj ) throw new Error( `The build should hold the image ${ souPatStr }, which the page ${ pagKeyStr } preloads.` ); // What: Missing Image Guard. Why: A renamed or removed image would quietly drop its preload. How: This stops the build, naming the file and the page.



		return `/${ bunAssObj.fileName }${ widDesStr ? ` ${ widDesStr }` : '' }`; // What: Source URL Return. Why: The tag lists each copy as the page's image does. How: This returns the built address, with its width when it has one.


	} );

	const souAttStr = souUrlArr.length > 1 ? `href='${ souUrlArr[ souUrlArr.length - 1 ].split( ' ' )[ 0 ] }' imagesizes='${ preImaObj.sizStr }' imagesrcset='${ souUrlArr.join( ', ' ) }'` : `href='${ souUrlArr[ 0 ] }'`; // What: Source Attribute String. Why: Several copies are offered by width, and a lone file by its address. How: This writes the copies as a source set with the row's sizes, falling back to the largest copy, or the one file's address.



	return `<link rel='preload' as='image' fetchpriority='high' ${ souAttStr }>\n`; // What: Tag Return. Why: The tag goes into the page's head. How: This builds the image preload, fetched at high priority as the image in the page is.


} ).join( '' );

// #endregion imaTagFun



// #region llmTexFun

/**
 * llmTexFun = Large-Language-Model Text Function
 *
 * @summary
 * Builds the site's llms.txt, a Markdown summary of the site for AI
 * assistants, which can read it to learn what a site holds before they read
 * its pages. It opens with the site's name and a one-line summary, then links
 * each of the pages with a line on what it holds, then each project with the
 * sentence its card shows, linked to its live site where it has one. The
 * projects come from the project list, so the file never falls behind it.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The file's text.
 *
 * @example
 * ```ts
 * llmTexFun() // => '# TechGeek.dev\n\n> The portfolio of z4nta0 ...'
 * ```
 *
*/

const llmTexFun = () : string => { // What: Large-Language-Model Text Function. Why: AI assistants look for llms.txt to learn what a site holds. How: This writes the site's summary and links as Markdown.


	const pagLinArr = [ // What: Page Line Array. Why: Each page gets a line saying what it holds. How: Each row is a Markdown link and its description.


		`- [Home](${ LIV_URL_STR }): Who z4nta0 is, a few projects picked at random, the services offered, and a way to start a project.`, // What: Home Line. Why: Home introduces the site. How: This links it.
		`- [Work](${ LIV_URL_STR }work): Every project, with a filter by technology, and how a project runs from start to finish.`,         // What: Work Line. Why: Work is the full portfolio. How: This links it.
		`- [About](${ LIV_URL_STR }about): z4nta0’s story, values, skills, and a timeline since 2013.`,                                      // What: About Line. Why: A reader may want to know who builds the projects. How: This links it.
		`- [Contact](${ LIV_URL_STR }contact): The form and email address for hiring z4nta0 or asking about a project.`                     // What: Contact Line. Why: A reader may want to get in touch. How: This links it.


	];

	const proLinArr = PRO_REC_ARR.map( ( proRecObj ) => `- [${ proRecObj.titStr }](${ proRecObj.livStr ?? proRecObj.gitStr ?? LIV_URL_STR }): ${ proRecObj.desStr }` ); // What: Project Line Array. Why: Each project is worth reading about on its own. How: This links each one's live site, or its source when it has none, with the sentence its card shows.



	return `${ [ // What: Text Return. Why: The file reads as one Markdown document. How: This joins the title, the summary, and both lists with blank lines between them, and ends with a newline.


		'# TechGeek.dev',                                                                                                                       // What: Title Line. Why: The llms.txt format opens with the site's name as its one top heading. How: This names the site.
		'> The portfolio of z4nta0, a full-stack web developer since 2013 who builds fast, accessible websites and web apps for clients and for their own projects.', // What: Summary Line. Why: The format follows the title with a short summary in a quote. How: This sums the site up.
		'The projects’ code is public on GitHub, and TechGeek.support and TechGeek.cards are the site’s sister sites.',                         // What: Detail Line. Why: An assistant should know where the code and the sister sites are. How: This says so in one sentence.
		`## Pages\n\n${ pagLinArr.join( '\n' ) }`,                                                                                                // What: Pages Section. Why: The pages come first. How: This lists them under their own heading.
		`## Projects\n\n${ proLinArr.join( '\n' ) }`                                                                                              // What: Projects Section. Why: The projects are most of what the site holds. How: This lists them under their own heading.


	].join( '\n\n' ) }\n`;


};

// #endregion llmTexFun



// #region minHtmFun

/**
 * minHtmFun = Minify HTML Function
 *
 * @summary
 * Builds the Vite plugin that compacts the shipped index.html. Vite injects
 * the bundle's script and stylesheet tags into the page but otherwise ships
 * it as written, with every comment and indentation level the formatting
 * rules give it. For production builds only, this re-serializes any JSON-LD
 * the page holds on one line, which also fails the build if that JSON is ever
 * invalid, strips the page's HTML comments and the comment inside its
 * external script tag, trims every line, and drops blank lines. The newlines
 * between lines are kept, so text wrapped across lines keeps the space
 * between its words. It runs after Vite's own transforms, so the tags Vite
 * injects are compacted too. The dev server serves the page as written.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The plugin object, for the config's plugins array.
 *
 * @example
 * ```ts
 * minHtmFun() // => { apply, name, transformIndexHtml }
 * ```
 *
*/

const minHtmFun = () : Plugin => ({ // What: Minify HTML Function. Why: index.html ships as written unless something minifies it. How: This returns a build-only Vite plugin that does.


	apply : 'build',               // What: Apply. Why: The dev server should serve the page as written. How: This runs the plugin only during npm run build.
	name  : 'minify-shipped-page', // What: Name. Why: Vite reports a plugin's warnings and errors under its name. How: This names the plugin.

	transformIndexHtml : { // What: Transform Index HTML Hook. Why: Vite processes index.html but doesn't minify it. How: This compacts the page after Vite's own changes.


		order : 'post', // What: Order. Why: The page should be compacted only after Vite has injected the bundle's script and stylesheet tags. How: This runs after Vite's own transforms.

		handler : ( htmTexStr ) => { // What: Handler. Why: This is the plugin's actual work. How: This compacts any structured data, strips comments, then drops indentation and blank lines.


			return htmTexStr                                                                               // What: Compacted Page Return. Why: Vite writes whatever this returns as the shipped page. How: This chains each compaction over the page's text.
				.replace( /(?<=<script type='application\/ld\+json'>)[\s\S]*?(?=<\/script>)/g, ( jsoTexStr ) => JSON.stringify( JSON.parse( jsoTexStr ) ) ) // What: JSON-LD Compaction. Why: Structured data reads the same without its indentation, and invalid JSON should stop the build rather than ship. How: This parses each JSON-LD script's contents and writes them back on one line.
				.replace( /(<script\b[^>]*\bsrc=[^>]*>)\s*(?:\/\*[\s\S]*?\*\/\s*)+(<\/script>)/g, '$1$2' ) // What: External Script Comment Strip. Why: An external script's only content is its comment. How: This empties the tag.
				.replace( /<!--[\s\S]*?-->/g, '' )                                                         // What: HTML Comment Strip. Why: Comments mean nothing to the browser. How: This removes every HTML comment.
				.split( '\n' )                                                                             // What: Line Split. Why: Indentation and blank lines are dropped line by line. How: This splits the page into lines.
				.map( ( linTexStr ) => linTexStr.trim() )                                                  // What: Indentation Trim. Why: Indentation means nothing to the browser. How: This trims each line.
				.filter( Boolean )                                                                         // What: Blank Line Filter. Why: Blank lines mean nothing to the browser. How: This drops every empty line.
				.join( '\n' );                                                                             // What: Line Join. Why: The page has to be one string again. How: This rejoins the remaining lines with newlines, which keep the spaces between words in wrapped text.


		}


	}


});

// #endregion minHtmFun



// #region modTagFun

/**
 * modTagFun = Module Tag Function
 *
 * @summary
 * Builds the tags that have a raw page fetch the scripts and stylesheets its
 * page needs while the app's own script is still loading: the page's code,
 * split out by the build, and the shared code it imports. What the built
 * page already loads, the app's own script, what it imports, and their
 * stylesheets, is left out. A stylesheet is only fetched early here, not
 * applied, so it never holds up the first paint, and the app applies it when
 * it loads the page. The build stops if a module it's given has no script of
 * its own, so a renamed file can't quietly drop its tags.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param bunOutObj - Bundle Output Object: The bundle the build wrote.
 * @param modEndArr - Module End Array: The source files the page loads, each
 *                    as the end of its path.
 *
 * @returns The preload tags, one per line.
 *
 * @example
 * ```ts
 * modTagFun(bunOutObj, ['/src/pages/about/about.tsx']) // => '<link ...>'
 * ```
 *
*/

const modTagFun = ( bunOutObj : Rollup.OutputBundle, modEndArr : string[] ) : string => { // What: Module Tag Function. Why: A slow phone shouldn't wait for the app's script before fetching the page's own. How: This lists the page's scripts and stylesheets as preload tags.


	const chuOutArr = Object.values( bunOutObj ).filter( ( bunIteObj ) => bunIteObj.type === 'chunk' );                                                                                   // What: Chunk Output Array. Why: Only the bundle's scripts are walked. How: This keeps its chunks, each of which lists its own stylesheets.
	const entChuObj = chuOutArr.find( ( chuIteObj ) => chuIteObj.isEntry );                                                                                                               // What: Entry Chunk Object. Why: The built page already loads the app's own script. How: This finds it.
	const fouFilSet = new Set< string >( [ entChuObj?.fileName ?? '', ...entChuObj?.imports ?? [] ] );                                                                                    // What: Found File Set. Why: A script the page already loads, or one already listed, isn't listed again. How: This starts with the app's script and its imports.
	const appStySet = new Set( chuOutArr.flatMap( ( chuIteObj ) => fouFilSet.has( chuIteObj.fileName ) ? [ ...chuIteObj.viteMetadata?.importedCss ?? [] ] : [] ) );                       // What: App Style Set. Why: The built page already loads the app's own stylesheets. How: This gathers those of the app's script and its imports.
	const pagFilArr = chuOutArr.filter( ( chuIteObj ) => modEndArr.some( ( modEndStr ) => chuIteObj.facadeModuleId?.endsWith( modEndStr ) ) ).map( ( chuIteObj ) => chuIteObj.fileName ); // What: Page File Array. Why: The page's own files are where the walk starts. How: This finds the script built from each module.
	const styFilSet = new Set< string >();                                                                                                                                                // What: Style File Set. Why: Two scripts can share a stylesheet, which needs one tag. How: This gathers the page's stylesheets once each.

	const tagFilArr : string[] = []; // What: Tag File Array. Why: Each script the page needs gets one tag. How: This gathers their names.



	if ( pagFilArr.length !== modEndArr.length ) throw new Error( `The build should have a script of its own for each of ${ modEndArr.join( ', ' ) }, and has ${ pagFilArr.length }.` ); // What: Missing Script Guard. Why: A renamed page, or a changed split, would quietly drop the preloads. How: This stops the build, naming the modules.



	while ( pagFilArr.length > 0 ) { // What: Import Walk Loop. Why: A split-out script may import shared code split out beside it. How: This takes each script in turn, lists it, and queues what it imports.


		const chuFilStr = pagFilArr.pop()!; // What: Chunk File String. Why: Each script is handled once. How: This takes the next one. // What: Non-Null Note. Why: pop() allows undefined for an empty array. How: The loop runs only while the list holds a name.


		if ( fouFilSet.has( chuFilStr ) ) continue; // What: Seen Guard. Why: A script is listed once, and the app's own aren't listed. How: This skips one already found.



		const chuCurObj = chuOutArr.find( ( chuIteObj ) => chuIteObj.fileName === chuFilStr ); // What: Chunk Current Object. Why: The script's imports and stylesheets are needed too. How: This finds its chunk by its file name.


		fouFilSet.add( chuFilStr ); // What: Found Add Call. Why: The script shouldn't be listed twice. How: This marks it found.

		tagFilArr.push( chuFilStr );                   // What: Tag File Push. Why: The script gets a tag. How: This lists it.
		pagFilArr.push( ...chuCurObj?.imports ?? [] ); // What: Imports Push. Why: What the script imports is needed too. How: This queues its imports.


		for ( const styFilStr of chuCurObj?.viteMetadata?.importedCss ?? [] ) if ( !appStySet.has( styFilStr ) ) styFilSet.add( styFilStr ); // What: Style File Loop. Why: The page can't show until its stylesheets load too. How: This lists each one the app's own page doesn't already load.


	}



	return [ // What: Tags Return. Why: The tags go into the page's head. How: This builds a tag for each stylesheet and each script, in the CORS mode the app loads both in, so it reuses them, and joins them one per line.


		...Array.from( styFilSet, ( styFilStr ) => `<link rel='preload' as='style' crossorigin href='/${ styFilStr }'>` ), // What: Style Tags Spread. Why: Each stylesheet is fetched early. How: This builds a preload tag for each.
		...tagFilArr.map( ( tagFilStr ) => `<link rel='modulepreload' crossorigin href='/${ tagFilStr }'>` )               // What: Script Tags Spread. Why: Each script is fetched early. How: This builds a modulepreload tag for each.


	].join( '\n' );


};

// #endregion modTagFun



// #region rawPagFun

/**
 * rawPagFun = Raw Pages Function
 *
 * @summary
 * Builds the Vite plugin that gives every page that loads its code as a
 * file of its own a page of its own, and serves the site's summary for AI
 * assistants. On the dev server it answers llms.txt from llmTexFun. After a
 * production build it writes one copy of the built index.html per name in
 * RAW_PAG_ARR, which keeps Home's tags and adds imaTagFun's for that page's
 * largest first image and modTagFun's for its code, puts a rewrite rule for
 * each of those addresses ahead of the site's other rules in _redirects, so
 * Netlify serves each one's own copy while every other path still loads
 * index.html, and writes llms.txt.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The plugin object, for the config's plugins array.
 *
 * @example
 * ```ts
 * rawPagFun() // => the plugin object
 * ```
 *
*/

const rawPagFun = () : Plugin => { // What: Raw Pages Function. Why: A browser can only start early on the files a page's raw HTML names, and AI assistants look for llms.txt. How: This returns a plugin that writes a page per split-out page and serves and writes the summary.


	let rooDirStr = ''; // What: Root Directory String. Why: The build's output folder is resolved from the project's root. How: This holds the root once Vite has resolved its config.

	let bunRecObj : { bunOutObj : Rollup.OutputBundle, outStr : string } | undefined; // What: Bundle Record Object. Why: The pages are written only after a production build, into its output folder, and load files whose built names carry hashes. How: This holds the build's bundle and output folder once a build has made them, and stays undefined on the dev server.



	return { // What: Plugin Return. Why: Vite runs each hook at its own stage. How: This returns the plugin's hooks.


		name : 'raw-pages', // What: Name. Why: Vite reports a plugin's warnings and errors under its name. How: This names the plugin.

		closeBundle : async () => { // What: Close Bundle Hook. Why: The pages copy the built page, which exists only once the build is written. How: This writes each split-out page's copy, the AI summary, and the rewrite rules after the build.


			const bunCurObj = bunRecObj; // What: Bundle Current Object. Why: The pages are written inside callbacks, where TypeScript can't see the build guard still holds. How: This keeps the record as it is now.


			if ( !bunCurObj ) return; // What: Build Guard. Why: The dev server writes nothing, and nor does a build that failed before making its bundle. How: This returns early without one.



			const indHtmStr = await readFile( resolve( bunCurObj.outStr, 'index.html' ), 'utf8' );                                 // What: Index HTML String. Why: Every page starts from the built page, bundle tags and all. How: This reads it.
			const redPatStr = resolve( bunCurObj.outStr, '_redirects' );                                                           // What: Redirects Path String. Why: The rewrite rules go into the built copy of _redirects. How: This is its path.
			const redTexStr = await readFile( redPatStr, 'utf8' );                                                                 // What: Redirects Text String. Why: The page rules go ahead of the site's existing rules. How: This reads the built copy.
			const pagRulStr = RAW_PAG_ARR.map( ( rawPagStr ) => `/${ rawPagStr }    /${ rawPagStr }.html    200` ).join( '\n' ); // What: Page Rules String. Why: Each split-out page's address has to serve its own copy rather than index.html. How: This writes a rewrite rule per page.


			await Promise.all( RAW_PAG_ARR.map( ( rawPagStr ) => writeFile( resolve( bunCurObj.outStr, `${ rawPagStr }.html` ), indHtmStr.replace( '</head>', `${ imaTagFun( bunCurObj.bunOutObj, rawPagStr ) }${ modTagFun( bunCurObj.bunOutObj, [ `/src/pages/${ rawPagStr }/${ rawPagStr }.tsx` ] ) }\n</head>` ) ) ) ); // What: Pages Write. Why: A split-out page's code and largest first image would otherwise wait for the app's script. How: This writes each one a copy of the built page that fetches its files and that image early.

			await writeFile( resolve( bunCurObj.outStr, 'llms.txt' ), llmTexFun() );                                                                                                                                                                                                                      // What: AI Summary Write. Why: AI assistants look for llms.txt at the site's root. How: This writes the site's summary into the build.
			await writeFile( redPatStr, `# What: Page Rules. Why: Each page that loads its code as a file of its own has a copy of the page that fetches that file early. How: These rewrite each one's address to its copy, ahead of the catch-all.\n${ pagRulStr }\n\n\n\n${ redTexStr }` ); // What: Redirects Write. Why: The pages' rules must come before the catch-all, which would otherwise answer their addresses. How: This writes them ahead of the existing rules.


		},

		configResolved : ( conResObj ) => { // What: Config Resolved Hook. Why: The build's output folder is resolved from the project's root. How: This records the root once Vite has resolved its config.


			rooDirStr = conResObj.root; // What: Root Directory Assignment. Why: generateBundle needs it. How: This stores the project's root.


		},

		configureServer : ( serInsObj ) => { // What: Configure Server Hook. Why: The dev server should serve the llms.txt the build writes, so it matches what ships. How: This answers its address itself, ahead of Vite's own file serving.


			serInsObj.middlewares.use( ( reqInsObj, resInsObj, nexMidFun ) => { // What: AI Summary Middleware. Why: No llms.txt file exists in public/, since it's built from the project list. How: This answers its address with the summary, as text, and passes every other request on.


				if ( reqInsObj.url !== '/llms.txt' ) return nexMidFun(); // What: Other Request Guard. Why: Only llms.txt is answered here. How: This hands any other request on.



				resInsObj.setHeader( 'Content-Type', 'text/plain; charset=utf-8' ); // What: Content Type Header. Why: The file is plain text, as Netlify serves it. How: This marks the reply.

				resInsObj.end( llmTexFun() ); // What: AI Summary Reply. Why: The reply carries every page and project. How: This sends the summary.


			} );


		},

		generateBundle : ( outOptObj, genBunObj ) => { // What: Generate Bundle Hook. Why: The pages load files the build names, and are written into its output folder. How: This keeps the bundle and the folder for closeBundle.


			bunRecObj = { bunOutObj : genBunObj, outStr : resolve( rooDirStr, outOptObj.dir ?? 'dist' ) }; // What: Bundle Record Assignment. Why: closeBundle needs both. How: This stores the bundle and the build's output folder. // What: Bundle Output Object. Why: Each page's files are found in it. How: This is the bundle the build made. // What: Output String. Why: The pages sit beside the built index.html. How: This is the build's folder, as a full path.


		}


	};


};

// #endregion rawPagFun



const VIT_CON_OBJ = defineConfig({ // What: Vite Config Object. Why: Vite reads its whole configuration from this file's default export. How: This builds the config, including the plugins above.


	build   : { assetsInlineLimit : 0, sourcemap : true },                    // What: Build. Why: Vite inlines any asset under 4 KB as a data: URI, which the Content-Security-Policy refuses as an image source, so the Contact select's arrow would vanish, and a live error is easier to trace in readable source, which is public on GitHub already. How: This turns inlining off, so every asset ships as its own file on the site's own origin, and writes a source map beside each script, which browsers fetch only for their developer tools.
	css     : { modules : { localsConvention : 'camelCaseOnly' } },           // What: CSS. Why: CSS modules expose each class name as a camelCase key only, so every module reads the same way, per the CSS modules rules. How: This sets the locals convention.
	plugins : [ reaPluFun(), fonPreFun(), minHtmFun(), rawPagFun() ],         // What: Plugins. Why: Vite builds the site through these plugins, in this order. How: This lists React, the font preload, the page minifier, and the raw pages, which copy the page after the minifier has compacted it.
	server  : { watch : { ignored : [ '**/*.log', '**/design/images/originals/**', '**/dist/**', '**/tests/output/**' ] } } // What: Server. Why: A test run writes thousands of trace frames into the test output, which kept every dev server watching the project busy for hours in tech-geek-cards (measured 2026-11-13), and none of these folders hold app code. How: This keeps the file watcher off logs, the image originals, the build, and the test output.


});

// #endregion Helpers



// #region Exports

export default VIT_CON_OBJ; // What: Default Export. Why: Vite reads its config from this file's default export. How: This exports VIT_CON_OBJ.

// #endregion Exports


