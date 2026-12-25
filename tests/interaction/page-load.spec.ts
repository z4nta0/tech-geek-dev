


// #region Imports

import { expect } from '@playwright/test'; // What: Expect. Why: Each check passes only when the page loads as it should. How: This asserts on what each check reads.
import { test   } from '@playwright/test'; // What: Test. Why: Each way a page's file can arrive is its own test. How: This declares them.

// #endregion Imports



/**
 * page-load.spec.ts = Page Load Spec
 *
 * @summary
 * Checks how the site handles the pages that load as files of their own, in
 * whichever engine the project runs. While a page's file is on its way, the
 * page before it stays on screen; a file that fails to load, as an old one
 * does after a new version goes live, reloads the site once, which opens the
 * page; and a file that keeps failing never sends the site into a loop.
 *
 * Sections:
 *  - Constants
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const ABO_FIL_REG = /\/src\/pages\/about\/about\.tsx/; // What: About File Regular Expression. Why: The checks hold back or refuse one page's file. How: This matches the About page's script on the dev server, whatever query follows it.

const ABO_TIT_STR = 'Problem Solver.'; // What: About Title String. Why: Each check has to tell About from Home. How: This is the end of About's heading.
const HOM_TIT_STR = 'Experiences';     // What: Home Title String. Why: Home staying on screen is told by its heading. How: This is the end of Home's heading.

// #endregion Constants



// #region Module Init

test( 'the page before stays on screen while the next one loads', async ( { page : curPagObj } ) => { // What: Slow Page Test. Why: A blank page between two others would look broken on a slow connection. How: This holds the About page's file back, follows its link, checks Home is still there, then lets the file through and checks About opens.


	let letFilFun = () : void => {}; // What: Let File Function. Why: The test decides when the file arrives. How: This is replaced below by the function that lets it through.

	const filHelPro = new Promise< void >( ( resProFun ) => { letFilFun = resProFun; } ); // What: File Held Promise. Why: The file waits until the test says so. How: This settles when letFilFun is called.



	await curPagObj.route( ABO_FIL_REG, async ( rouCurObj ) => { // What: Slow File Route. Why: A slow connection is what the check is about. How: This holds the file's request until the promise settles, then lets it continue.


		await filHelPro; // What: Held File Wait. Why: The file hasn't arrived yet. How: This waits for the test to let it through.

		await rouCurObj.continue(); // What: File Continue Call. Why: The file arrives in the end. How: This lets the request go on to the server.


	} );



	await curPagObj.goto( '/' ); // What: Home Page Navigation. Why: The check starts on Home. How: This loads it.


	const filReqPro = curPagObj.waitForRequest( ABO_FIL_REG ); // What: File Request Promise. Why: The check only means something once the file has been asked for. How: This waits for its request.


	await curPagObj.getByRole( 'navigation', { name : 'Footer navigation' } ).getByRole( 'link', { exact : true, name : 'About' } ).click(); // What: Footer Link Click. Why: This starts loading About. How: This clicks the footer's "About" link.

	await filReqPro; // What: File Request Wait. Why: The page is now waiting on its file. How: This waits until it's been asked for.

	await expect( curPagObj.getByRole( 'heading', { level : 1 } ) ).toContainText( HOM_TIT_STR ); // What: Home Kept Assertion. Why: Home should stay until About is ready. How: This checks Home's heading is still there.

	letFilFun(); // What: Let File Call. Why: The file arrives. How: This settles the promise the route waits on.

	await expect( curPagObj.getByRole( 'heading', { level : 1 } ) ).toContainText( ABO_TIT_STR ); // What: About Opened Assertion. Why: The new page should take over once its file is there. How: This waits for About's heading.


} );



test( 'a page whose file has gone reloads the site and opens', async ( { page : curPagObj } ) => { // What: Missing File Test. Why: A new version of the site removes the files an open page knows about, so the next link's file is gone. How: This refuses the About page's file once, follows its link, and checks About opens after a reload.


	let refFilBoo = true; // What: Refuse File Boolean. Why: Only the open page's file is gone, while a fresh load finds the new one. How: This is true until the first request is refused.



	await curPagObj.route( ABO_FIL_REG, ( rouCurObj ) => { // What: Missing File Route. Why: The first request for the file has to fail and the rest succeed. How: This refuses the first and lets the rest through, staying in place, since Firefox can lose the reload when Playwright removes a route in the middle of it.


		const curRefBoo = refFilBoo; // What: Current Refuse Boolean. Why: The choice is made once per request. How: This keeps it before it changes.


		refFilBoo = false; // What: Refuse File Assignment. Why: Only the first request fails. How: This lets every later one through.



		return curRefBoo ? rouCurObj.abort() : rouCurObj.continue(); // What: File Answer Return. Why: Playwright waits on the route's answer. How: This refuses the request or passes it to the server.


	} );


	await curPagObj.goto( '/' ); // What: Home Page Navigation. Why: The check starts on Home. How: This loads it.


	const relLodPro = curPagObj.waitForEvent( 'load' ); // What: Reload Load Promise. Why: The site should load again by itself. How: This waits for the page's next load event.


	await curPagObj.getByRole( 'navigation', { name : 'Footer navigation' } ).getByRole( 'link', { exact : true, name : 'About' } ).click(); // What: Footer Link Click. Why: This asks for the missing file. How: This clicks the footer's "About" link.

	await relLodPro; // What: Reload Wait. Why: A link followed inside the site loads no new document, so a load means it reloaded. How: This waits for it.

	await expect( curPagObj.getByRole( 'heading', { level : 1 } ) ).toContainText( ABO_TIT_STR ); // What: About Opened Assertion. Why: The visitor should reach the page they asked for. How: This waits for About's heading.

	expect( new URL( curPagObj.url() ).pathname ).toBe( '/about' ); // What: Address Assertion. Why: The reload should happen at the new page's address. How: This reads the path.


} );



test( 'a file that keeps failing reloads the site only once', async ( { page : curPagObj } ) => { // What: Reload Loop Test. Why: A file that's missing for good would otherwise reload the site over and over. How: This refuses the About page's file every time, follows its link, gives a loop time to show, and checks the site loaded once more and no further.


	let lodCouNum = 0; // What: Load Count Number. Why: A loop shows as load after load. How: This counts the page's load events.



	await curPagObj.route( ABO_FIL_REG, ( rouCurObj ) => rouCurObj.abort() ); // What: Failing File Route. Why: The file never arrives. How: This refuses every request for it.

	await curPagObj.goto( '/' ); // What: Home Page Navigation. Why: The check starts on Home. How: This loads it.

	curPagObj.on( 'load', () => { lodCouNum += 1; } ); // What: Load Listener. Why: Only the loads after Home's count. How: This adds one for each.

	await curPagObj.getByRole( 'navigation', { name : 'Footer navigation' } ).getByRole( 'link', { exact : true, name : 'About' } ).click(); // What: Footer Link Click. Why: This asks for the failing file. How: This clicks the footer's "About" link.

	await expect.poll( () => lodCouNum ).toBe( 1 ); // What: First Reload Assertion. Why: The site should try once. How: This waits for the first reload.

	await curPagObj.waitForTimeout( 2000 ); // What: Loop Time Wait. Why: A loop needs a moment to show, and nothing on the page marks its absence. How: This waits two seconds, well over the time one reload takes.

	expect( lodCouNum ).toBe( 1 ); // What: No Loop Assertion. Why: A second reload couldn't help. How: This checks the site loaded no further.


} );

// #endregion Module Init


