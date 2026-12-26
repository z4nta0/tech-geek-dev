


// #region Imports

import { chromium      } from '@playwright/test'; // What: Chromium. Why: Each live site is opened in a real browser to photograph it. How: This launches Playwright's Chromium.
import { fileURLToPath } from 'node:url';         // What: File URL To Path. Why: Every path is resolved from this script's own location. How: This turns a file URL into a path.
import { mkdirSync     } from 'node:fs';          // What: Make Directory Sync. Why: The originals folder may not exist yet on a fresh checkout. How: This creates it.

// #endregion Imports



/**
 * capture.mts = Screenshot Capturer
 *
 * @summary
 * Takes a fresh screenshot of each project's live site for the project cards,
 * or of its Internet Archive capture for a site no longer online. Each site
 * opens at a 1,440 by 810 window, the cards' 16:9 shape, at twice the pixel
 * density, so render.mts has enough pixels to write each card at three times
 * its shown size, with reduced motion so no entrance is caught partway, and is
 * photographed once its fonts, images, and network have settled. An archived
 * page takes its Google Fonts from Google itself, since the archive serves
 * them unreliably, it can take files from other captures to restore what its
 * own capture lost, such as a banner photo, and a capture can start partway
 * down the page. A site whose fonts or images fail to load is tried again,
 * since the archive sometimes refuses a request.
 *
 * The screenshots land in originals/, which git ignores, under the names
 * render.mts reads, and npm run screenshots runs this and then render.mts,
 * which scales and encodes them into src/assets/images. Project names given on
 * the command line capture only those projects, and with none it captures
 * every one. Run it whenever a project's site changes.
 *
 * Sections:
 *  - Constants
 *  - Module State
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const ARC_FON_REG = /^https:\/\/web\.archive\.org\/web\/\d+[a-z_]*\/(https?:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*)$/; // What: Archive Font Regular Expression. Why: The Internet Archive serves Google Fonts unreliably, while Google still serves every one these sites used. How: This matches an archived Google Fonts request, capturing Google's own address.
const ARC_URL_STR = 'https://web.archive.org/';                                                                            // What: Archive URL String. Why: An archived site is opened differently from a live one. How: A row whose address starts with this is an archived capture.
const CAP_TRY_NUM = 3;                                                                                                     // What: Capture Tries Number. Why: The Internet Archive sometimes refuses a font or image request, which would spoil a screenshot. How: A site whose fonts or images fail is captured up to this many times.
const ECH_ARC_STR = 'https://web.archive.org/web/20180318192929if_/http://www.s1lentechoes.com/';                          // What: Echoes Archive String. Why: Echoes Technical Services is no longer online. How: This is its last archived capture, the if_ form leaving out the archive's toolbar.
const HER_ARC_STR = 'https://web.archive.org/web/20220318202926if_/https://www.theheritagebaptist.church/';                // What: Heritage Archive String. Why: The church's current site is no longer z4nta0's work. How: This is the last archived capture from before z4nta0 handed it over, the if_ form leaving out the archive's toolbar.
const NAV_TIM_NUM = 90000;                                                                                                 // What: Navigation Timeout Number. Why: The Internet Archive can take far longer than a live site to settle. How: Each page gets this many milliseconds to load before the try counts as failed.
const ORI_DIR_STR = fileURLToPath( new URL( './originals/', import.meta.url ) );                                           // What: Originals Directory String. Why: The screenshots are the originals render.mts encodes, kept outside git. How: This resolves the originals folder beside this script.
const SCA_FAC_NUM = 2;                                                                                                     // What: Scale Factor Number. Why: Each card's screenshot is written at three times its shown size, which a 1,440px capture is too small for. How: This captures every site at twice its pixel density.
const SET_WAI_NUM = 1500;                                                                                                  // What: Settle Wait Number. Why: A site may still be laying out or loading images just after its network goes quiet. How: Each capture waits this many milliseconds more.


const ECH_SUB_ARR : [ string, string ][] = [ // What: Echoes Substitute Array. Why: The 2018 capture's banner photo and tint point at captures of the host's suspended page, leaving the first screen blank. How: Each row pairs one of those files' original address with the October 2017 capture that still holds it.


	[ 'http://www.s1lentechoes.com/images/banners/land_ban_resized.jpg', 'https://web.archive.org/web/20171022172504im_/http://www.s1lentechoes.com/images/banners/land_ban_resized.jpg' ], // What: Banner Photo Row. Why: The banner's desk photo fills the first screen. How: This answers it from its October 2017 capture.
	[ 'http://www.s1lentechoes.com/images/banners/pic_overlay.png',      'https://web.archive.org/web/20171022173240im_/http://www.s1lentechoes.com/images/banners/pic_overlay.png'      ]  // What: Banner Tint Row. Why: The blue tint over the photo sets the site's color. How: This answers it from its October 2017 capture.


];



type SitRecTyp = { disStr? : string, namStr : string, subArr? : [ string, string ][], topStr? : string, urlStr : string }; // What: Site Record Type. Why: Every capture needs the same two facts, and some sites need more. How: This names the project's file name and address, plus any button to dismiss, files to substitute, or element to start from.

// #region SIT_REC_ARR

/**
 * SIT_REC_ARR = Site Record Array
 *
 * @summary
 * Every project the cards show, matching src/ui/projects.ts. Every row
 * shares the SitRecTyp shape, so its fields carry no comments of their own:
 *
 * - `disStr` (String, optional): Dismiss String, the name of a button the
 *   site's first visit shows over its content, clicked before the capture:
 *   Ease My Life's welcome dialog, dismissed with "I’ll explore myself".
 *
 * - `namStr` (String): Name String, the project's file name, saved as
 *   originals/<name>-website.png, the original render.mts reads.
 *
 * - `subArr` (Array, optional): Substitute Array, pairs of a file's original
 *   address and an archived capture to answer its requests from, restoring
 *   what an archived page lost: Echoes Technical Services' banner photo.
 *
 * - `topStr` (String, optional): Top String, a selector for the element the
 *   capture starts at, scrolled to the top of the window, for a site whose
 *   first screen no longer shows: the church site's bar below its lost hero
 *   photo.
 *
 * - `urlStr` (String): URL String, the project's live site, or its archived
 *   capture.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const SIT_REC_ARR : SitRecTyp[] = [ // What: Site Record Array. Why: The script photographs every project from one list. How: Each row names one project and its live site.


	{ namStr : 'come-hang',                 urlStr : 'https://comehang.app/'                                             }, // What: Come Hang Site Row. Why: Come Hang's card shows its app. How: This captures comehang.app.
	{ namStr : 'ease-my-life',              urlStr : 'https://easemylife.app/',           disStr : 'I’ll explore myself' }, // What: Ease My Life Site Row. Why: Ease My Life's card shows its app. How: This captures easemylife.app after dismissing its welcome dialog.
	{ namStr : 'echoes-technical-services', urlStr : ECH_ARC_STR,                         subArr : ECH_SUB_ARR           }, // What: Echoes Technical Services Site Row. Why: Echoes Technical Services' card shows its site as it last stood. How: This captures its archived home page with its banner restored.
	{ namStr : 'hair-designs',              urlStr : 'https://hairdesigns.hair/'                                         }, // What: Hair Designs Site Row. Why: Hair Designs' card shows its site. How: This captures hairdesigns.hair.
	{ namStr : 'heritage-baptist-church',   urlStr : HER_ARC_STR,                         topStr : '#jsTopBar'           }, // What: Heritage Baptist Church Site Row. Why: The church site's card shows its work, while its hero photo was never archived. How: This captures its archived home page from the bar below that photo.
	{ namStr : 'pomme-deterre-eats',        urlStr : 'https://pommedeterreeats.com/'                                     }, // What: Lake Pomme de Terre Eats Site Row. Why: Lake Pomme de Terre Eats' card shows its site. How: This captures pommedeterreeats.com.
	{ namStr : 'reese-roofing',             urlStr : 'https://reese-roofing.netlify.app/'                                }, // What: Reese Roofing Site Row. Why: Reese Roofing's card shows its mockup. How: This captures its Netlify address.
	{ namStr : 'seal-and-shield',           urlStr : 'https://sealandshieldroof.com/'                                    }, // What: Seal And Shield Site Row. Why: Seal and Shield's card shows its site. How: This captures sealandshieldroof.com.
	{ namStr : 'tech-geek-cards',           urlStr : 'https://techgeek.cards/'                                           }, // What: TechGeek.cards Site Row. Why: TechGeek.cards' card shows its greeting card site. How: This captures techgeek.cards.
	{ namStr : 'tech-geek-support',         urlStr : 'https://techgeek.support/'                                         }, // What: TechGeek.support Site Row. Why: TechGeek.support's card shows its tech help site. How: This captures techgeek.support.
	{ namStr : 'the-bernie-bears',          urlStr : 'https://theberniebears.dog/'                                       }, // What: The Bernie Bears Site Row. Why: The Bernie Bears' card shows its site. How: This captures theberniebears.dog.
	{ namStr : 'tonys-toppers',             urlStr : 'https://tonystoppers.com/'                                         }  // What: Tony's Toppers Site Row. Why: Tony's Toppers' card shows its site. How: This captures tonystoppers.com.


];

// #endregion SIT_REC_ARR



const VIE_HEI_NUM = 810;  // What: Viewport Height Number. Why: The cards show a 16:9 frame. How: This is 1,440 times nine sixteenths.
const VIE_WID_NUM = 1440; // What: Viewport Width Number. Why: A common laptop width shows each site's desktop layout. How: Every site opens this wide.

// #endregion Constants



// #region Module State

const CAP_REC_ARR = process.argv.length > 2 ? SIT_REC_ARR.filter( ( sitRecObj ) => process.argv.includes( sitRecObj.namStr ) ) : SIT_REC_ARR; // What: Capture Record Array. Why: Capturing every site refreshes screenshots that didn't need it. How: This keeps the rows the command line names, or every row when it names none.

// #endregion Module State



// #region Module Init

mkdirSync( ORI_DIR_STR, { recursive : true } ); // What: Originals Folder Creation. Why: A fresh checkout has no originals folder. How: This creates it, doing nothing when it exists.



const broInsObj = await chromium.launch(); // What: Browser Instance Object. Why: Every site is photographed in a real browser. How: This launches Chromium.



// #region capSitFun

/**
 * capSitFun = Capture Site Function
 *
 * @summary
 * Opens one site at the cards' shape, answers its substitute files, scrolls to
 * its starting element, and dismisses its first visit dialog, as its row asks,
 * waiting for its network, fonts, and background images to settle along the
 * way. It saves the screenshot only when every font and background image
 * loaded and every image in the window drew, since the Internet Archive
 * sometimes refuses a request, and reports which happened, so the caller can
 * try again.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param sitRecObj - Site Record Object: The site to capture, one row of
 *                    {@link SIT_REC_ARR}.
 *
 * @returns Whether the page loaded whole and was saved.
 *
 * @example
 * ```ts
 * await capSitFun(sitRecObj) // => true
 * ```
 *
*/

async function capSitFun ( sitRecObj : SitRecTyp ) : Promise< boolean > {


	const isaArcBoo = sitRecObj.urlStr.startsWith( ARC_URL_STR ); // What: Is-An Archived Boolean. Why: An archived page needs its fonts sent to Google. How: This is true when the row's address is an archived capture.

	const capPagObj = await broInsObj.newPage({ // What: Capture Page Object. Why: Each site needs a fresh page at the cards' shape, with its entrances finished. How: This opens one at 1,440 by 810, at twice the pixel density, with reduced motion, and for an archived page, past its security policy and without service workers.


		bypassCSP         : isaArcBoo,                                    // What: Bypass CSP. Why: The archive's security policy allows only its own addresses, which would block the fonts sent to Google. How: This sets an archived page's policy aside, leaving every live site's in force.
		deviceScaleFactor : SCA_FAC_NUM,                                  // What: Device Scale Factor. Why: A card's screenshot is written at three times its shown size, more pixels than a 1,440px capture holds. How: This draws the page at twice the pixel density, a 2,880 by 1,620 capture.
		reducedMotion     : 'reduce',                                     // What: Reduced Motion. Why: An entrance caught partway would spoil the screenshot. How: This asks the site to skip its motion.
		serviceWorkers    : isaArcBoo ? 'block' : 'allow',                // What: Service Workers. Why: The archive's service worker would fetch the fonts past the request routing. How: This blocks service workers on an archived page, leaving live sites as they are.
		viewport          : { height : VIE_HEI_NUM, width : VIE_WID_NUM } // What: Viewport. Why: The cards show a 16:9 frame. How: This opens the page at 1,440 by 810.


	});


	await capPagObj.route( ARC_FON_REG, ( rouReqObj ) => rouReqObj.continue( { url : ARC_FON_REG.exec( rouReqObj.request().url() )![ 1 ] } ) ); // What: Archive Font Routing Call. Why: The archive sometimes refuses its copies of Google Fonts, spoiling the screenshot. How: This sends each archived Google Fonts request to Google itself. // What: Non-Null Note. Why: The route only runs for an address the expression matched. How: The match and its captured address always exist there.


	for ( const [ oriUrlStr, subUrlStr ] of sitRecObj.subArr ?? [] ) await capPagObj.route( ( reqUrlObj ) => reqUrlObj.href.endsWith( `/${ oriUrlStr }` ), async ( rouReqObj ) => rouReqObj.fulfill( { response : await rouReqObj.fetch( { url : subUrlStr } ) } ) ); // What: File Substitution Loop. Why: An archived page can point at a capture that lost a file another capture still holds. How: This answers each request for a row's original address with its substitute's response, wherever the archive's address puts it.



	const navOkaBoo = await capPagObj.goto( sitRecObj.urlStr, { timeout : NAV_TIM_NUM, waitUntil : 'networkidle' } ).then( () => true, () => false ); // What: Navigation Okay Boolean. Why: The screenshot should show the site fully loaded, and the archive can be slow to settle or not answer at all. How: This opens the site, waits until its network goes quiet, and is false when that times out.



	if ( !navOkaBoo ) { // What: Failed Navigation Guard. Why: A page that never settled shouldn't be photographed. How: This closes it and reports a failed try.


		await capPagObj.close(); // What: Unsettled Page Close Call. Why: The next try opens a fresh page. How: This closes the one that timed out.



		return false;


	}



	if ( sitRecObj.topStr ) await capPagObj.locator( sitRecObj.topStr ).evaluate( ( topEleObj ) => window.scrollTo( { behavior : 'instant', top : topEleObj.getBoundingClientRect().top + window.scrollY } ) ); // What: Starting Element Scroll. Why: A site whose first screen no longer shows is captured from further down. How: This jumps the row's element to the top of the window.



	const bacLoaBoo = await capPagObj.evaluate( async () => { // What: Background Loaded Boolean. Why: A large background photo can still be arriving when the network looks quiet, and a refused one leaves a blank band. How: This loads every background image an element in the window shows and is true when each one finished.


		const bacUrlArr = [ ...document.querySelectorAll( '*' ) ].flatMap( ( bacEleObj ) => { // What: Background URL Array. Why: Only a background in the window shows in the screenshot. How: This lists the image addresses each on-screen element's background reads.


			const bacRecObj = bacEleObj.getBoundingClientRect(); // What: Background Rectangle Object. Why: An element outside the window doesn't show. How: This measures where the element sits.


			if ( bacRecObj.bottom <= 0 || bacRecObj.top >= window.innerHeight ) return []; // What: Off Screen Guard. Why: An element outside the window can't spoil the screenshot. How: This skips it.



			return [ ...getComputedStyle( bacEleObj ).backgroundImage.matchAll( /url\("([^"]+)"\)/g ) ].map( ( urlMatObj ) => urlMatObj[ 1 ] );


		} );



		const bacResArr = await Promise.all( bacUrlArr.map( ( bacUrlStr ) => new Promise< boolean >( ( resFunObj ) => { // What: Background Result Array. Why: Each background has to finish before the capture. How: This loads each address as an image, resolving true once it loads and false when it fails.


			const bacImaObj = new Image(); // What: Background Image Object. Why: An image element reports when a background's file has fully arrived. How: This loads the same address, which the browser shares with the background.


			bacImaObj.onerror = () => resFunObj( false ); // What: Error Handler. Why: A refused background spoils the screenshot. How: This resolves false.
			bacImaObj.onload  = () => resFunObj( true );  // What: Load Handler. Why: A finished background can be captured. How: This resolves true.

			bacImaObj.src = bacUrlStr; // What: Source Assignment. Why: The image loads the background's address. How: This starts the load the handlers wait on.


		} ) ) );



		return bacResArr.every( Boolean );


	} );



	await capPagObj.waitForLoadState( 'networkidle' ); // What: Network Settle Wait. Why: A scroll can start new requests, such as a lazy image's. How: This waits until the network goes quiet again.

	await capPagObj.evaluate( () => document.fonts.ready ); // What: Fonts Ready Wait. Why: A screenshot taken before the fonts arrive shows fallback text. How: This waits for the fonts the page uses to load.

	await capPagObj.waitForTimeout( SET_WAI_NUM ); // What: Settle Wait Call. Why: Late images and layout should land first. How: This waits a little longer.



	if ( sitRecObj.disStr ) { // What: First Visit Dialog Check. Why: A dialog over the content would hide the site. How: This dismisses it when the row names its button.


		await capPagObj.getByRole( 'button', { name : sitRecObj.disStr } ).click(); // What: Dismiss Click. Why: The site shows its real screen once the dialog closes. How: This clicks the named button.

		await capPagObj.waitForTimeout( SET_WAI_NUM ); // What: Dismiss Settle Wait. Why: The screen behind the dialog should finish appearing. How: This waits again.


	}



	const docLoaBoo = await capPagObj.evaluate( () => { // What: Document Loaded Boolean. Why: A refused font or image would spoil the screenshot. How: This is true when no font failed and every image in the window drew.


		const fonFaiBoo = [ ...document.fonts ].some( ( fonFacObj ) => fonFacObj.status === 'error' ); // What: Font Failed Boolean. Why: A failed font draws its text in a fallback face. How: This is true when any of the page's fonts failed to load.



		const imaFaiBoo = [ ...document.images ].some( ( imaEleObj ) => { // What: Image Failed Boolean. Why: A refused image leaves a gap in the screenshot. How: This is true when an image in the window finished without drawing anything.


			const imaRecObj = imaEleObj.getBoundingClientRect(); // What: Image Rectangle Object. Why: Only an image in the window shows in the screenshot. How: This measures where the image sits.

			const blaImaBoo = imaEleObj.complete && imaEleObj.naturalWidth === 0;            // What: Blank Image Boolean. Why: A refused image finishes loading with no pixels. How: This is true when the image is done and has no width.
			const winImaBoo = imaRecObj.bottom > 0 && imaRecObj.top < window.innerHeight; // What: Window Image Boolean. Why: An image outside the window can't spoil the screenshot. How: This is true when any of the image is on screen.



			return blaImaBoo && winImaBoo;


		} );



		return !fonFaiBoo && !imaFaiBoo;


	} );


	const whoLoaBoo = bacLoaBoo && docLoaBoo; // What: Whole Load Boolean. Why: Only a page that loaded whole should be photographed. How: This is true when its backgrounds, fonts, and images all loaded.


	if ( whoLoaBoo ) { // What: Whole Load Check. Why: Only a page that loaded whole should replace the original. How: This saves the screenshot when nothing failed.


		await capPagObj.screenshot({ // What: Screenshot Call. Why: The card shows the site's first screen, or its row's starting element. How: This saves the window as the project's original, with any looping animation held still.


			animations : 'disabled',                                         // What: Animations. Why: A looping animation would be caught mid-frame. How: This holds every animation still for the capture.
			path       : `${ ORI_DIR_STR }${ sitRecObj.namStr }-website.png` // What: Path. Why: render.mts reads each original by the project's name. How: This saves it in the originals folder under that name.


		});


	}



	await capPagObj.close(); // What: Page Close Call. Why: Each site gets a fresh page. How: This closes the finished one.



	return whoLoaBoo;


}

// #endregion capSitFun



for ( const sitRecObj of CAP_REC_ARR ) { // What: Site Record Loop. Why: Each project is captured the same way. How: This captures one site per pass, trying again when it loads in part.


	let whoLoaBoo = false; // What: Whole Load Boolean. Why: The tries stop once one loads whole. How: This holds the latest try's result.


	for ( let capTryNum = 1; !whoLoaBoo && capTryNum <= CAP_TRY_NUM; capTryNum += 1 ) whoLoaBoo = await capSitFun( sitRecObj ); // What: Capture Tries Loop. Why: The Internet Archive sometimes refuses a request. How: This captures the site until it loads whole, at most CAP_TRY_NUM times.



	if ( !whoLoaBoo ) throw new Error( `${ sitRecObj.urlStr } failed to load whole in ${ CAP_TRY_NUM } tries` ); // What: Failed Capture Error. Why: A spoiled screenshot shouldn't pass unnoticed. How: This stops the script, naming the site.



	console.log( `Captured ${ sitRecObj.urlStr }` ); // What: Progress Log Call. Why: A slow site shouldn't look like a hang. How: This prints each site as it finishes.


}



await broInsObj.close(); // What: Browser Close Call. Why: The script should exit once every site is captured. How: This shuts Chromium down.

// #endregion Module Init


