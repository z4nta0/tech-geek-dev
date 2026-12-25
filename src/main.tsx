


// #region Imports

import { AppRooCom     } from './app.tsx';        // What: App Root Component. Why: This is the single component the whole site renders as. How: This is rendered inside the router below.
import { BrowserRouter } from 'react-router';     // What: Browser Router. Why: The routes read the real URL path. How: This wraps AppRooCom so every Route inside it can match against the address bar.
import { createRoot    } from 'react-dom/client'; // What: Create Root. Why: This is React's API for creating the root the site renders into. How: This is called once against index.html's appMouDiv element.
import { preRouFun     } from './app.tsx';        // What: Preload Route Function. Why: The first page shouldn't render until its code, split out from the app's, has loaded. How: The root renders once its promise settles.
import { StrictMode    } from 'react';            // What: Strict Mode. Why: Development builds should flag unsafe patterns early. How: This wraps the whole tree below.


import 'techgeek-design/styles/fonts.css';  // What: Package Fonts Stylesheet Import. Why: The stylesheets after it assume the family's self-hosted font faces are already registered. How: This is imported first, purely for its side effect, so the shared package's @font-face rules register before anything sets the fonts.
import 'techgeek-design/styles/tokens.css'; // What: Package Tokens Stylesheet Import. Why: The modules and the base styles read the family's shared tokens. How: This is imported purely for its side effect, before the base styles and the site's own overrides.
import 'techgeek-design/styles/base.css';   // What: Package Base Stylesheet Import. Why: The pages rely on the family's reset, base element styles, focus ring, and shared keyframes. How: This is imported purely for its side effect, after the tokens it reads.
import './styles/styles.css';               // What: Styles Stylesheet Import. Why: This is the site's own global stylesheet, setting its layout values and holding its own keyframe. How: This is imported last, purely for its side effect, so its values override the package's defaults.

// #endregion Imports



/**
 * main.tsx = Main
 *
 * @summary
 * The site's entry point, loaded by index.html's module script. It waits for
 * the first page's code, then creates the single React root on index.html's
 * appMouDiv element and renders AppRooCom into it, wrapped in StrictMode for
 * development checks and BrowserRouter for the URL-based routing between the
 * pages.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



preRouFun( window.location.pathname ).catch( () => undefined ).then( () => { // What: First Page Wait. Why: The first page should render whole at once, never an empty frame while its code loads. How: This waits for the page's code, then renders whatever happens, since a failed load has already asked the site to reload. // What: Promise Chain Note. Why: A top-level await would make the build move every piece the pages share out of the app's script and stylesheet, so Home would load more files. How: This chains the render onto the wait instead.


	createRoot( document.getElementById( 'appMouDiv' )! ).render( // What: Root Render Call. Why: This is the site's only mount, rendering the whole app into index.html's mount element. How: This creates a React root on appMouDiv and renders AppRooCom inside StrictMode and the router. // What: Non-Null Note. Why: getElementById's return type allows null. How: index.html always ships the appMouDiv element, so the lookup can't come back empty.


		<StrictMode>{ /* What: Site Strict Mode. Why: Development builds should flag unsafe patterns early. How: This double-invokes renders and effects in development only, and does nothing in production. */ }


			<BrowserRouter>{ /* What: Site Browser Router. Why: The routes read the real URL path. How: This provides history-based routing to everything inside AppRooCom. */ }


				<AppRooCom />{ /* What: App Root Component. Why: This is the whole site. How: This renders AppRooCom's bar, routes, and footer. */ }


			</BrowserRouter>


		</StrictMode>


	);


} );


