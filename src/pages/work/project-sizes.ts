


/**
 * project-sizes.ts = Project Sizes
 *
 * @summary
 * How wide the Work page shows a project's screenshot at each screen width,
 * as an image's sizes attribute reads it. The cards' screenshots and the
 * preload in Work's raw page both read it from here, since a preload that
 * offers different sizes has the browser fetch a second copy. It imports
 * nothing, so the build's config can read it as well as the page.
 *
 * Sections:
 *  - Constants
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const PRO_SIZ_STR = '(max-width: 640px) calc(100vw - 40px), (max-width: 1040px) 46vw, min(30vw, 435px)'; // What: Project Sizes String. Why: The browser picks a screenshot's copy before it lays the page out, so it has to be told how wide a card shows it, and the raw page's preload of the first screenshot has to pick the same copy. How: This gives the width at each screen width, as an image's sizes attribute reads it: the screen less the gutters on a phone, 46% of the screen in two columns, and 30% in three, up to 435px, measured in all three engines, the two-column width running a little past 1,024px, since one engine still laid two out at 1,025px.

// #endregion Constants



// #region Exports

export { PRO_SIZ_STR }; // What: Named Export. Why: The Work page and the build's config give the screenshots the same sizes. How: This exports the sizes string.

// #endregion Exports


