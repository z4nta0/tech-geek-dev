


// #region Imports

import { expect    } from '@playwright/test';     // What: Expect. Why: Each screen passes only when its screenshots use the copy cut for it. How: This asserts on the copies each check reads.
import { opePagFun } from '../support/states.ts'; // What: Open Page Function. Why: Each check opens a page on a screen of its own. How: This loads a path and waits for its page to render.
import { test      } from '@playwright/test';     // What: Test. Why: Each kind of screen is its own test. How: This declares them.

// #endregion Imports



/**
 * images.spec.ts = Images Spec
 *
 * @summary
 * Checks that each kind of screen downloads the copy of a project's
 * screenshot, and of About's portrait, cut for it, per the Page Speed rule,
 * in whichever engine the project runs, since a phone given the full copy
 * downloads several times what it shows. Each row opens Home, Work, or About
 * on a screen of one width and pixel ratio and reads which copy each image
 * chose.
 *
 * Sections:
 *  - Constants
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const COP_ROW_ARR : [ string, number, number, number, string ][] = [ // What: Copy Row Array. Why: Which copy of a screenshot a screen downloads depends on its width and how many device pixels it draws per CSS pixel. How: Each row is a page, a screen's width, height, and pixel ratio, and the ending of the copy its screenshots should use.


	[ '/', 412, 823, 1.75, '-phone' ],      // What: Phone Home Row. Why: A card on PageSpeed's test phone shows its screenshot about 650 device pixels wide. How: It should take the 680px copy.
	[ '/', 390, 844, 3, '-large' ],         // What: Dense Phone Row. Why: A phone with three device pixels to a CSS pixel shows a screenshot about 1,050 device pixels wide. How: It should take the 1,360px copy.
	[ '/', 1440, 900, 1, '-phone' ],        // What: Desktop Home Row. Why: Home's two columns on a 1,440px screen show a screenshot about 660px wide. How: It should take the 680px copy.
	[ '/', 1440, 900, 2, '-large' ],        // What: Dense Desktop Home Row. Why: The same screenshot on a screen with two device pixels to a CSS pixel shows about 1,320 device pixels wide. How: It should take the 1,360px copy.
	[ '/work', 412, 823, 1.75, '-phone' ],  // What: Phone Work Row. Why: Work's one column on PageSpeed's test phone matches Home's. How: It should take the 680px copy.
	[ '/work', 1440, 900, 1, '-small' ],    // What: Desktop Work Row. Why: Work's three columns on a 1,440px screen show a screenshot about 431px wide. How: It should take the 440px copy.
	[ '/work', 1440, 900, 1.75, '-medium' ], // What: Scaled Desktop Work Row. Why: The same screenshot on a screen scaled to 175% shows about 755 device pixels wide. How: It should take the 1,000px copy.


];

const POR_ROW_ARR : [ number, number, number, string ][] = [ // What: Portrait Row Array. Why: Which copy of About's portrait a screen downloads depends on its width and how many device pixels it draws per CSS pixel. How: Each row is a screen's width, height, and pixel ratio, and the ending of the copy the portrait should use.


	[ 412, 823, 1.75, '-small' ], // What: Phone Portrait Row. Why: PageSpeed's test phone shows the portrait about 320 device pixels wide. How: It should take the 336px copy.
	[ 390, 844, 3, '' ],          // What: Dense Phone Portrait Row. Why: A phone with three device pixels to a CSS pixel shows the portrait about 549 device pixels wide. How: It should take the full copy.
	[ 1440, 900, 1, '-small' ],   // What: Desktop Portrait Row. Why: A wide screen of ordinary density shows the portrait about 243px wide. How: It should take the 336px copy.
	[ 1440, 900, 2, '-medium' ]   // What: Dense Desktop Portrait Row. Why: A wide screen with two device pixels to a CSS pixel shows the portrait about 485 device pixels wide. How: It should take the 496px copy.


];

// #endregion Constants



// #region Module Init

for ( const [ patCurStr, vieWidNum, vieHeiNum, pixRatNum, copEndStr ] of COP_ROW_ARR ) { // What: Copy Row Loop. Why: Each kind of screen is its own test. How: This walks the rows.


	test( `${ patCurStr } at ${ vieWidNum.toLocaleString( 'en-US' ) }px wide and a pixel ratio of ${ pixRatNum } shows the ${ copEndStr.slice( 1 ) } copy of each screenshot`, async ( { browser : curBroObj, baseURL : basUrlStr } ) => { // What: Screenshot Copy Test. Why: A sizes hint that drifts from the layout would have a phone download a copy far larger than it shows, or a blurry one. How: This opens the page on a screen of the row's size and pixel ratio, scrolls each screenshot into view so it loads, and reads which copy it chose.


		const curCotObj = await curBroObj.newContext( { baseURL : basUrlStr, deviceScaleFactor : pixRatNum, viewport : { height : vieHeiNum, width : vieWidNum } } ); // What: Current Context Object. Why: A screen's pixel ratio is set when its context is made. How: This opens one at the row's size and ratio.
		const curPagObj = await curCotObj.newPage();                                                                                                                  // What: Current Page Object. Why: The page loads on that screen. How: This opens a page in the context.


		await opePagFun( curPagObj, patCurStr ); // What: Page Open Call. Why: The screenshots choose their copies as they load. How: This opens the page and waits for it to render.


		const copSouArr = await curPagObj.locator( 'img[class*="proScrIma"]' ).evaluateAll( async ( imaEleArr : HTMLImageElement[] ) => { // What: Copy Source Array. Why: An image names the copy it chose once it has loaded. How: This brings each screenshot into view in turn, waits for it to load, and reads the file name of the copy it shows.


			const souNamArr : string[] = []; // What: Source Name Array. Why: Each screenshot's copy is read in turn. How: This gathers their file names.



			for ( const imaCurEle of imaEleArr ) { // What: Screenshot Loop. Why: WebKit drops a lazy load scrolled out of view before it arrives, so the screenshots are loaded one at a time. How: This walks them in page order.


				imaCurEle.scrollIntoView(); // What: Screenshot Scroll Call. Why: A lazy image loads only near the screen. How: This scrolls the screenshot into view.


				if ( !imaCurEle.complete || !imaCurEle.currentSrc ) await new Promise( ( resProFun ) => imaCurEle.addEventListener( 'load', resProFun, { once : true } ) ); // What: Image Load Wait. Why: The chosen copy is only known once the image has loaded, and Firefox refuses to decode a lazy image that hasn't started loading. How: This waits for the image's load event unless it has already loaded.


				souNamArr.push( new URL( imaCurEle.currentSrc ).pathname.split( '/' ).pop() ?? '' ); // What: File Name Push. Why: The copy is told by its file's name. How: This keeps the last part of the chosen copy's path.


			}



			return souNamArr; // What: Names Return. Why: The test checks every name. How: This hands back the list.


		} );


		await curCotObj.close(); // What: Context Close Call. Why: The context was opened by the test rather than by Playwright. How: This closes it once the screenshots are read.

		expect( copSouArr.length ).toBeGreaterThan( 0 );                                                         // What: Screenshots Found Assertion. Why: An empty list would pass the check below without proving anything. How: This checks the page showed some screenshots.
		expect( copSouArr.filter( ( copSouStr ) => !copSouStr.endsWith( `-website${ copEndStr }.webp` ) ) ).toEqual( [] ); // What: Right Copy Assertion. Why: Each screen should get the copy cut for it. How: This checks every screenshot's file name, which the dev server leaves without a hash, ends with the row's ending.


	} );


}



for ( const [ vieWidNum, vieHeiNum, pixRatNum, copEndStr ] of POR_ROW_ARR ) { // What: Portrait Row Loop. Why: Each kind of screen is its own test. How: This walks the rows.


	test( `/about at ${ vieWidNum.toLocaleString( 'en-US' ) }px wide and a pixel ratio of ${ pixRatNum } shows the ${ copEndStr.slice( 1 ) || 'full' } copy of the portrait`, async ( { browser : curBroObj, baseURL : basUrlStr } ) => { // What: Portrait Copy Test. Why: A sizes hint that drifts from the layout would have a phone download a copy far larger than it shows, or a blurry one, and a copy a fraction too narrow is skipped for the next one up. How: This opens About on a screen of the row's size and pixel ratio and reads which copy the portrait chose.


		const curCotObj = await curBroObj.newContext( { baseURL : basUrlStr, deviceScaleFactor : pixRatNum, viewport : { height : vieHeiNum, width : vieWidNum } } ); // What: Current Context Object. Why: A screen's pixel ratio is set when its context is made. How: This opens one at the row's size and ratio.
		const curPagObj = await curCotObj.newPage();                                                                                                                  // What: Current Page Object. Why: The page loads on that screen. How: This opens a page in the context.


		await opePagFun( curPagObj, '/about' ); // What: Page Open Call. Why: The portrait chooses its copy as it loads. How: This opens About and waits for it to render.


		const porImaObj = curPagObj.getByRole( 'img', { name : 'Portrait of z4nta0' } ); // What: Portrait Image Object. Why: The portrait is found by its alt text. How: This locates it.


		await expect.poll( () => porImaObj.evaluate( ( porImaEle ) => ( porImaEle as HTMLImageElement ).complete && ( porImaEle as HTMLImageElement ).currentSrc !== '' ) ).toBe( true ); // What: Portrait Loaded Assertion. Why: The chosen copy is only known once the portrait has loaded. How: This waits until it has. // What: Type Assertion Note. Why: The locator's element is typed as a plain element. How: The role and name match only the portrait's image.


		const copSouStr = await porImaObj.evaluate( ( porImaEle ) => new URL( ( porImaEle as HTMLImageElement ).currentSrc ).pathname.split( '/' ).pop() ?? '' ); // What: Copy Source String. Why: The copy is told by its file's name. How: This reads the last part of the chosen copy's path. // What: Type Assertion Note. Why: The locator's element is typed as a plain element. How: The role and name match only the portrait's image.


		await curCotObj.close(); // What: Context Close Call. Why: The context was opened by the test rather than by Playwright. How: This closes it once the portrait is read.

		expect( copSouStr ).toBe( `self-portrait${ copEndStr }.webp` ); // What: Right Copy Assertion. Why: Each screen should get the copy cut for it. How: This checks the portrait's file name, which the dev server leaves without a hash, is the row's copy.


	} );


}

// #endregion Module Init


