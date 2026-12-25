


// #region Imports

import { expect    } from '@playwright/test';     // What: Expect. Why: Each check passes only when the form behaves as it should. How: This asserts on what the page shows and what was sent.
import { opePagFun } from '../support/states.ts'; // What: Open Page Function. Why: A page renders once its own code has loaded, which can be after the load event. How: This opens a page and waits until it has rendered.
import { test      } from '@playwright/test';     // What: Test. Why: Each way of using the form is its own test. How: This declares them.


import type { Page } from '@playwright/test'; // What: Page. Why: The helper drives a Playwright page. How: This types its page parameter.

// #endregion Imports



/**
 * form.spec.ts = Form Spec
 *
 * @summary
 * Checks the Contact page's form in whichever engine the project runs. The
 * browser checks the required fields and the email format before the form
 * sends, so an empty form or a malformed address never reaches Netlify, and
 * a filled-in form posts its fields form-encoded to the site's root as form
 * contact, then shows the thank-you. Netlify isn't there in testing, so the
 * root's POST is answered here instead and counted.
 *
 * Sections:
 *  - Helpers
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

// #region forOpeFun

/**
 * forOpeFun = Form Open Function
 *
 * @summary
 * Loads the Contact page with the root's POST answered by the test with an
 * empty success, and returns the bodies the form sent there, so each test can
 * check whether anything was sent and what.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to open the form on.
 *
 * @returns A promise that resolves with the list the sent bodies collect in,
 *          empty until the form sends.
 * @see {@link senBodArr}
 *
 * @example
 * ```ts
 * forOpeFun(page) // => Promise<string[]>
 * ```
 *
*/

async function forOpeFun ( curPagObj : Page ) : Promise< string[] > {


	const senBodArr : string[] = []; // What: Sent Body Array. Why: Each test checks whether the form sent anything, and what. How: This collects every body posted to the root.


	await curPagObj.route( ( urlCurObj ) => urlCurObj.pathname === '/', async ( rouCurObj ) => { // What: Root Route Handler. Why: Netlify Forms answers the root's POST on the live site, but not in testing. How: This answers a POST with an empty success and records its body, and lets any other request to the root through.


		if ( rouCurObj.request().method() !== 'POST' ) return rouCurObj.continue(); // What: Other Request Guard. Why: Only the form's POST needs answering. How: This lets any other request to the root through untouched.



		senBodArr.push( rouCurObj.request().postData() ?? '' ); // What: Sent Body Record. Why: The test checks what the form sent. How: This keeps the POST's body.

		await rouCurObj.fulfill( { body : '', status : 200 } ); // What: Success Answer Call. Why: The form shows its thank-you only on an ok reply. How: This answers with an empty 200, a successful send.


	} );


	await opePagFun( curPagObj, '/contact' ); // What: Contact Page Navigation. Why: The form lives on the Contact page. How: This loads it.



	return senBodArr; // What: Sent Body Return. Why: Each test reads what was sent. How: This hands back the list the handler fills.


}

// #endregion forOpeFun

// #endregion Helpers



// #region Module Init

test.use( { reducedMotion : 'reduce' } ); // What: Reduced Motion Use. Why: The thank-you's fade would otherwise still be running when the checks read it. How: This makes every page in this file match prefers-reduced-motion: reduce.



test( 'an empty form stays put and sends nothing', async ( { page : curPagObj } ) => { // What: Empty Form Test. Why: A blank message shouldn't reach Netlify or show a thank-you. How: This presses "Send Message" on the empty form and checks that nothing was sent and the form is still there.


	const senBodArr = await forOpeFun( curPagObj ); // What: Sent Body Array. Why: The check needs to know whether anything was sent. How: This opens the form with the root's POST answered and counted.


	await curPagObj.getByRole( 'button', { name : 'Send Message' } ).click(); // What: Send Click Call. Why: The empty form is submitted. How: This presses "Send Message".

	await expect( curPagObj.getByPlaceholder( 'Your name' ) ).toBeFocused();                       // What: First Invalid Field Assertion. Why: The browser stops a form with an empty required field and points to it. How: This checks focus moved to the empty name field.
	await expect( curPagObj.getByRole( 'heading', { name : 'Message Sent!' } ) ).toHaveCount( 0 ); // What: No Thank-You Assertion. Why: The visitor shouldn't be told an empty form was sent. How: This checks the thank-you never appeared.

	expect( senBodArr ).toEqual( [] ); // What: Nothing Sent Assertion. Why: An empty form must never reach Netlify. How: This checks no POST was made.


} );



test( 'a malformed email stays put and sends nothing', async ( { page : curPagObj } ) => { // What: Malformed Email Test. Why: A message with an unreachable reply address shouldn't be sent. How: This fills in the name, a bad email, and a message, presses "Send Message", and checks that nothing was sent.


	const senBodArr = await forOpeFun( curPagObj ); // What: Sent Body Array. Why: The check needs to know whether anything was sent. How: This opens the form with the root's POST answered and counted.


	await curPagObj.getByPlaceholder( 'Your name' ).fill( 'Test Visitor' );             // What: Name Fill Call. Why: Only the email should be wrong. How: This fills in a name.
	await curPagObj.getByPlaceholder( 'you@example.com' ).fill( 'not-an-email' );       // What: Bad Email Fill Call. Why: The address has no @, so it isn't an email. How: This fills it in.
	await curPagObj.getByPlaceholder( 'Tell me about your project…' ).fill( 'Hello.' ); // What: Message Fill Call. Why: Only the email should be wrong. How: This fills in a message.

	await curPagObj.getByRole( 'button', { name : 'Send Message' } ).click(); // What: Send Click Call. Why: The form with the bad email is submitted. How: This presses "Send Message".

	await expect( curPagObj.getByPlaceholder( 'you@example.com' ) ).toBeFocused(); // What: Bad Email Focus Assertion. Why: The browser stops the form at the malformed address. How: This checks focus moved to the email field.

	expect( senBodArr ).toEqual( [] ); // What: Nothing Sent Assertion. Why: A bad address must never reach Netlify. How: This checks no POST was made.


} );



test( 'a filled-in form sends to Netlify and shows the thank-you', async ( { page : curPagObj } ) => { // What: Sent Form Test. Why: A valid message has to reach Netlify as form contact and thank the visitor. How: This fills the form, presses "Send Message", and checks the thank-you and the posted fields.


	const senBodArr = await forOpeFun( curPagObj ); // What: Sent Body Array. Why: The check reads what was sent. How: This opens the form with the root's POST answered and counted.


	await curPagObj.getByPlaceholder( 'Your name' ).fill( 'Test Visitor' );              // What: Name Fill Call. Why: Every required field is filled. How: This fills in a name.
	await curPagObj.getByPlaceholder( 'you@example.com' ).fill( 'visitor@example.com' ); // What: Email Fill Call. Why: Every required field is filled. How: This fills in a reserved example address.
	await curPagObj.getByPlaceholder( 'Tell me about your project…' ).fill( 'Hello.' );  // What: Message Fill Call. Why: Every required field is filled. How: This fills in a message.

	await curPagObj.getByRole( 'button', { name : 'Send Message' } ).click(); // What: Send Click Call. Why: The valid form is submitted. How: This presses "Send Message".

	await expect( curPagObj.getByRole( 'heading', { name : 'Message Sent!' } ) ).toBeVisible(); // What: Thank-You Assertion. Why: The visitor should learn the message went out. How: This checks the thank-you's heading shows.

	expect( senBodArr ).toHaveLength( 1 ); // What: One Send Assertion. Why: The message should be sent exactly once. How: This checks a single POST was made.


	const senParObj = new URLSearchParams( senBodArr[ 0 ] ); // What: Sent Parameters Object. Why: The body's fields are checked one by one. How: This parses the form-encoded body.


	expect( [ senParObj.get( 'form-name' ), senParObj.get( 'email' ), senParObj.get( 'name' ) ] ).toEqual( [ 'contact', 'visitor@example.com', 'Test Visitor' ] ); // What: Sent Fields Assertion. Why: Netlify matches the form by its name and reads the fields by theirs. How: This checks the form name, the email, and the name came through.


} );

// #endregion Module Init


