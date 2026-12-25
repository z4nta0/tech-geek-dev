


// #region Imports

import type { Page } from '@playwright/test'; // What: Page. Why: Opening a page or a state drives a Playwright page. How: This types the openers' page parameters.

// #endregion Imports



/**
 * states.ts = States
 *
 * @summary
 * The page states the page suites visit, the helper that opens one, and the
 * helper that opens a page and waits for it to render. A
 * state is a page at a width, sometimes with something opened on it: every
 * route and the 404 page at phone and desktop widths, and the mobile menu open
 * on a phone. opeStaFun sizes the viewport, loads the page, waits for the
 * fonts, scrolls through the page so any lazily loaded image loads, waits for
 * every image to decode, runs the state's own action, such as opening the
 * menu, and then waits for the page to stay still so nothing is measured
 * mid-fade.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type StaRecTyp = { // What: State Record Type. Why: Every check reads the same description of a state. How: This names a state, its path, its viewport, and an optional action that opens something on it.


	actFun? : ( curPagObj : Page ) => Promise< void >, // What: Action Function. Why: Some states need something opened after the page loads. How: This runs against the loaded page, e.g. clicking the menu toggle.
	heiNum  : number,                                  // What: Height Number. Why: The viewport's height decides what's on screen. How: This is the viewport height in CSS pixels.
	ideStr  : string,                                  // What: Identifier String. Why: Each test names the state it checks. How: This becomes part of the test title.
	patStr  : string,                                  // What: Path String. Why: Each state opens one route. How: This is the path loaded from the suite's server.
	widNum  : number                                   // What: Width Number. Why: Layouts and menus change with width. How: This is the viewport width in CSS pixels.


};

// #endregion Types



// #region Constants

// #region STA_REC_ARR

/**
 * STA_REC_ARR = State Record Array
 *
 * @summary
 * The states the page suites visit from the shared list: each route (Home,
 * Work, About, and Contact) and the 404 page at a phone width (390px) and a
 * desktop width (1,440px), plus the mobile menu open at the phone width, since
 * the menu replaces the bar's links there. Every row shares the {@link
 * StaRecTyp} shape, so its fields carry no comments of their own:
 *
 * - `actFun` (Function): Action Function, run after the page loads to open
 *   something on it, such as the menu. Only the menu row has one.
 *
 * - `heiNum` (Number): Height Number, the viewport height in CSS pixels.
 *
 * - `ideStr` (String): Identifier String, the state's name in test titles.
 *
 * - `patStr` (String): Path String, the route loaded from the suite's server.
 *
 * - `widNum` (Number): Width Number, the viewport width in CSS pixels.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const STA_REC_ARR : StaRecTyp[] = [ // What: State Record Array. Why: The page suites walk the same list of states, so a new state is added in one place. How: Each row names a state, its path, and its viewport, and the menu row adds the action that opens it.


	{ heiNum : 900, ideStr : 'home-desktop',      patStr : '/',        widNum : 1440 }, // What: Home Desktop State. Why: The home page is the site's entry point. How: This loads the home page at 1,440px.
	{ heiNum : 844, ideStr : 'home-phone',        patStr : '/',        widNum : 390  }, // What: Home Phone State. Why: The phone layout narrows the page's columns and hides the bar's links behind the menu. How: This loads the home page at 390px.
	{ heiNum : 900, ideStr : 'work-desktop',      patStr : '/work',    widNum : 1440 }, // What: Work Desktop State. Why: The Work page lays out several sections, such as the project cards. How: This loads the Work page at 1,440px.
	{ heiNum : 844, ideStr : 'work-phone',        patStr : '/work',    widNum : 390  }, // What: Work Phone State. Why: The phone layout narrows the page's columns and hides the bar's links behind the menu. How: This loads the Work page at 390px.
	{ heiNum : 900, ideStr : 'about-desktop',     patStr : '/about',   widNum : 1440 }, // What: About Desktop State. Why: The About page lays out several sections, such as the timeline. How: This loads the About page at 1,440px.
	{ heiNum : 844, ideStr : 'about-phone',       patStr : '/about',   widNum : 390  }, // What: About Phone State. Why: The phone layout narrows the page's columns and hides the bar's links behind the menu. How: This loads the About page at 390px.
	{ heiNum : 900, ideStr : 'contact-desktop',   patStr : '/contact', widNum : 1440 }, // What: Contact Desktop State. Why: The Contact page lays out several sections, such as the form. How: This loads the Contact page at 1,440px.
	{ heiNum : 844, ideStr : 'contact-phone',     patStr : '/contact', widNum : 390  }, // What: Contact Phone State. Why: The phone layout narrows the page's columns and hides the bar's links behind the menu. How: This loads the Contact page at 390px.
	{ heiNum : 900, ideStr : 'not-found-desktop', patStr : '/missing', widNum : 1440 }, // What: Not Found Desktop State. Why: Every unknown address lands on the 404 page. How: This loads an address the site doesn't have at 1,440px.
	{ heiNum : 844, ideStr : 'not-found-phone',   patStr : '/missing', widNum : 390  }, // What: Not Found Phone State. Why: The phone bar hides its links behind the menu on the 404 page too. How: This loads an address the site doesn't have at 390px.

	{ // What: Menu Phone State. Why: The open menu holds the page links the phone bar hides. How: This loads the home page at 390px and opens the menu through its toggle button.


		heiNum : 844,
		ideStr : 'menu-phone',
		patStr : '/',
		widNum : 390,

		actFun : async ( curPagObj ) => { // What: Menu Open Action. Why: The state shows the menu as a visitor sees it once it's open. How: This taps the toggle, then moves the pointer off it.


			await curPagObj.getByRole( 'button', { name : 'Toggle menu' } ).click(); // What: Toggle Click Call. Why: The menu opens only through its toggle. How: This clicks the button.

			await curPagObj.mouse.move( 0, 0 ); // What: Pointer Move Call. Why: A finger lifts after a tap, but Playwright's mouse stays put and would hold the toggle's hover color in every check of this state. How: This parks the pointer on the bar's empty top-left corner.


		}


	}


];

// #endregion STA_REC_ARR

// #endregion Constants



// #region Helpers

// #region opePagFun

/**
 * opePagFun = Open Page Function
 *
 * @summary
 * Loads a path and waits until the main landmark holds its page. Every page
 * but Home renders once its own code has loaded, which can be after the
 * browser's load event, so a test that scrolled or measured right after the
 * load could find no page there yet.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The Playwright page to load it in.
 * @param rouPatStr - Route Path String: The path to load.
 *
 * @returns A promise that settles once the page has rendered, with no value.
 *
 * @example
 * ```ts
 * opePagFun(page, '/work') // => Promise<void>
 * ```
 *
*/

async function opePagFun ( curPagObj : Page, rouPatStr : string ) : Promise< void > {


	await curPagObj.goto( rouPatStr ); // What: Page Load Call. Why: The page starts from a fresh load of its address. How: This opens the path on the suite's server.

	await curPagObj.locator( '#main > *' ).first().waitFor(); // What: Page Render Wait. Why: The page's code can arrive after the load event. How: This waits until the main landmark holds the page.


}

// #endregion opePagFun



// #region revPagFun

/**
 * revPagFun = Reveal Page Function
 *
 * @summary
 * Scrolls the page from top to bottom half a screen at a time, the way a
 * visitor reading it would, then jumps back to the top. An image set to load
 * lazily only loads once it nears the screen, so a page that's never scrolled
 * would keep it blank, and a full-page screenshot or an axe scan would miss
 * it. Each step pauses briefly so the browser starts the images coming into
 * view, and any image the pass left unloaded is brought back into view and
 * waited on, up to five seconds each. Every jump is instant, overriding any
 * smooth scrolling the page asks for.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to scroll through.
 *
 * @returns A promise that settles once the whole page has been scrolled
 *          through, with no value.
 *
 * @example
 * ```ts
 * revPagFun(page) // => Promise<void>
 * ```
 *
*/

async function revPagFun ( curPagObj : Page ) : Promise< void > {


	await curPagObj.evaluate( async () => { // What: Page Scroll Pass. Why: Images that load lazily have to be scrolled near before they're checked. How: This steps down the page half a screen at a time, pausing at each step, brings back any image left unloaded, then returns to the top.


		for ( let scrTopNum = 0; scrTopNum < document.documentElement.scrollHeight; scrTopNum += window.innerHeight / 2 ) { // What: Scroll Step Loop. Why: Every image has to come near the viewport at some point. How: This moves the scroll position down by half the viewport's height each pass until it passes the page's end.


			window.scrollTo( { behavior : 'instant', top : scrTopNum } ); // What: Scroll Step Call. Why: The next stretch of the page has to come into view. How: This jumps straight to the step's position, skipping any smooth scrolling.

			await new Promise( ( resProFun ) => setTimeout( resProFun, 100 ) ); // What: Step Pause Wait. Why: The browser decides to start a lazy image on its own schedule, not the moment the page moves. How: This waits 100ms before the next step.


		}



		for ( const imaCurEle of Array.from( document.images ).filter( ( imaFilEle ) => !imaFilEle.complete ) ) { // What: Unloaded Image Loop. Why: WebKit can drop a lazy image's load when the pass moves it out of view before it arrives, leaving it blank for good (measured 2026-11-15 on Work at 390px). How: This brings back each image still unloaded after the pass.


			imaCurEle.scrollIntoView( { behavior : 'instant', block : 'center' } ); // What: Image Return Call. Why: A lazy image starts loading only once it nears the screen again. How: This jumps it to the middle of the view.

			await Promise.race( [ new Promise( ( resProFun ) => [ 'error', 'load' ].forEach( ( eveNamStr ) => imaCurEle.addEventListener( eveNamStr, resProFun, { once : true } ) ) ), new Promise( ( resProFun ) => setTimeout( resProFun, 5000 ) ) ] ); // What: Image Arrival Wait. Why: The image should finish loading before the page moves on. How: This waits for its load or error event, or five seconds, whichever comes first.


		}



		window.scrollTo( { behavior : 'instant', top : 0 } ); // What: Scroll Reset Call. Why: Each state is checked from the top of the page, where a visitor arrives. How: This jumps back to the top.


	} );


}

// #endregion revPagFun



// #region waiSetFun

/**
 * waiSetFun = Wait Settled Function
 *
 * @summary
 * Waits until the page has stayed still for half a second: no animation or
 * transition running except ones that repeat forever, such as the pulsing
 * status dots, which never finish and so are skipped (the reduced motion check
 * is what catches one that shouldn't be playing). A single still moment isn't
 * enough, since a fade can start just after the last one ends, so the page has
 * to read as still on five checks in a row, 100ms apart. It fails after 5
 * seconds rather than hanging, which leaves plenty of room for each page's
 * entrance fade.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to wait on.
 *
 * @returns A promise that settles once the page has stopped moving, with no
 *          value.
 *
 * @example
 * ```ts
 * waiSetFun(page) // => Promise<void>
 * ```
 *
*/

async function waiSetFun ( curPagObj : Page ) : Promise< void > {


	const deaTimNum = Date.now() + 5000; // What: Deadline Time Number. Why: A page that never settles should fail rather than hang the run. How: This marks 5 seconds from now.

	let quiCouNum = 0; // What: Quiet Count Number. Why: The page has to stay still across several checks in a row. How: This counts consecutive still checks, starting from none.


	while ( quiCouNum < 5 ) { // What: Settle Check Loop. Why: The page counts as settled only after five still checks in a row. How: This keeps checking until the count reaches five.


		if ( Date.now() > deaTimNum ) throw new Error( 'The page was still animating after 5 seconds.' ); // What: Deadline Guard. Why: A page that keeps moving would otherwise loop forever. How: This fails the check once the deadline passes.



		const stiPagBoo = await curPagObj.evaluate( () => document.getAnimations().every( ( aniCurObj ) => aniCurObj.playState !== 'running' || aniCurObj.effect?.getComputedTiming().iterations === Infinity ) ); // What: Still Page Boolean. Why: Each check asks whether anything that ends is still moving. How: This is true when every running animation or transition is one that repeats forever.


		quiCouNum = stiPagBoo ? quiCouNum + 1 : 0; // What: Quiet Count Update. Why: Any movement restarts the count, so the page has to stay still the whole half second. How: This adds one for a still check and resets to zero otherwise.


		await curPagObj.waitForTimeout( 100 ); // What: Check Pause Wait. Why: The checks have to span time to prove the page stays still. How: This waits 100ms before the next one.


	}


}

// #endregion waiSetFun



// #region opeStaFun

/**
 * opeStaFun = Open State Function
 *
 * @summary
 * Opens one state on a page and waits until it's settled: sizes the
 * viewport, loads the path and waits for its page ({@link opePagFun}), waits
 * for the web fonts, scrolls through the page so every lazily loaded image
 * starts loading ({@link revPagFun}), waits for every image to decode, runs
 * the state's action if it has one, then waits until the page stays still
 * ({@link waiSetFun}), so a check never measures a heading halfway through
 * its entrance fade or a menu halfway open.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to open the state on.
 * @param staRecObj - State Record Object: {@link StaRecTyp}
 *
 * @returns A promise that settles once the state is open and settled, with no
 *          value.
 *
 * @example
 * ```ts
 * opeStaFun(page, staRecObj) // => Promise<void>
 * ```
 *
*/

async function opeStaFun ( curPagObj : Page, staRecObj : StaRecTyp ) : Promise< void > {


	await curPagObj.setViewportSize( { height : staRecObj.heiNum, width : staRecObj.widNum } ); // What: Viewport Size Call. Why: The state's layout depends on its width. How: This sizes the page before it loads, so breakpoints apply from the first paint.

	await opePagFun( curPagObj, staRecObj.patStr ); // What: Page Open Call. Why: Each state starts from a fresh load of its route. How: This opens the path on the suite's server and waits for its page to render.

	await curPagObj.evaluate( () => document.fonts.ready ); // What: Fonts Ready Wait. Why: Text measured before its web font loads would have the wrong size and wrapping. How: This waits until the fonts the page uses have loaded.

	await revPagFun( curPagObj ); // What: Page Reveal Call. Why: Lazy images stay blank until scrolled near. How: This scrolls through the page and back to the top.

	await curPagObj.evaluate( () => Promise.all( Array.from( document.images, ( imaCurEle ) => imaCurEle.decode() ) ) ); // What: Images Decoded Wait. Why: A check shouldn't measure or capture the page before its images are drawn. How: This waits until every image on the page has finished decoding.



	if ( staRecObj.actFun ) await staRecObj.actFun( curPagObj ); // What: State Action Call. Why: Some states need something opened first. How: This runs the state's action, if it has one.



	await waiSetFun( curPagObj ); // What: Settled Page Wait. Why: A check should see the page at rest, not mid-fade. How: This waits until the page stays still for half a second.


}

// #endregion opeStaFun

// #endregion Helpers



// #region Exports

export { opePagFun, opeStaFun, STA_REC_ARR, type StaRecTyp }; // What: Named Exports. Why: The page suites share these states, their shape, and their openers. How: This exports the state list, its row type, and the helpers that open a page and a state.

// #endregion Exports


