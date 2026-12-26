


// #region Imports

import { chromium      } from '@playwright/test'; // What: Chromium. Why: The images are scaled and encoded by a real browser's canvas, so no image library is needed. How: This launches Playwright's Chromium.
import { fileURLToPath } from 'node:url';         // What: File URL To Path. Why: Every path is resolved from this script's own location. How: This turns a file URL into a path.
import { mkdirSync     } from 'node:fs';          // What: Make Directory Sync. Why: An output folder may not exist yet on a fresh checkout. How: This creates it.
import { readFileSync  } from 'node:fs';          // What: Read File Sync. Why: Each original is handed to the browser as data. How: This reads its bytes.
import { statSync      } from 'node:fs';          // What: Stat Sync. Why: The run reports how much the images shrank. How: This reads each original's size in bytes.
import { writeFileSync } from 'node:fs';          // What: Write File Sync. Why: The encoded images are saved. How: This writes each one.

// #endregion Imports



/**
 * render.mts = Image Renderer
 *
 * @summary
 * Rebuilds the project screenshots and the About portrait, each with smaller
 * copies for smaller screens, from the originals
 * in originals/, a folder kept out of git so the large source files never
 * bloat the repository again. Each image is scaled so it covers its box, which
 * is no more than three times the largest size the site shows it at, so it
 * stays sharp on the densest phones, never scaled up, and encoded at its
 * kind's quality, the lowest that showed no difference from the original at
 * 3x zoom.
 * Everything is written as WebP where the site imports it (the project
 * screenshots into src/assets/images, the portrait beside the About page), and
 * an output named .jpg is written as a JPEG, while a box can cut an image to
 * exactly its size instead of only covering it. Run it with npm run images
 * whenever an image is added or replaced, or a display size changes.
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

type BoxRecTyp = { cutBoo : boolean, heiNum : number, quaNum : number, widNum : number }; // What: Box Record Type. Why: A kind of image is either fitted to cover its box or cut to exactly its size, and is encoded at its own quality. How: This names whether it's cut, the box's height in pixels, the encoding quality, and the box's width in pixels.

const BOX_REC_OBJ : Record< string, BoxRecTyp > = { // What: Box Record Object. Why: Each kind of image is shown at a different largest size, and its file should be no more than three times that. How: This maps each kind to its box.


	'portrait'        : { cutBoo : true, heiNum : 963,  quaNum : 0.93, widNum : 727  }, // What: Portrait Box. Why: The About portrait fills a frame up to about 242.5 by 321.3, measured in all three engines, which crops it the same way, and a photo's grain smooths away below 0.93 at 3x zoom (measured 2026-11-19, as TechGeek.support found for its copy). How: This cuts it to three times that, rounded down, centered, so no hidden pixels ship, and encodes it at 0.93.
	'portrait-medium' : { cutBoo : true, heiNum : 657,  quaNum : 0.93, widNum : 496  }, // What: Portrait Medium Box. Why: A wide screen with two device pixels to a CSS pixel shows the portrait about 485.04 device pixels wide, just past a 485px copy, which the browser would skip for the full one. How: This cuts a 496px copy at the portrait's quality.
	'portrait-small'  : { cutBoo : true, heiNum : 445,  quaNum : 0.93, widNum : 336  }, // What: Portrait Small Box. Why: PageSpeed's test phone shows the portrait about 320.4 device pixels wide, just past a 320px copy, which the browser then skips for the next one up, and a wide screen of ordinary density about 243. How: This cuts a 336px copy at the portrait's quality.
	'project'         : { cutBoo : true, heiNum : 1122, quaNum : 0.85, widNum : 1995 }, // What: Project Box. Why: A project screenshot fills a 16:9 frame up to about 665.0 by 374.1, measured in all three engines at Home's widest two-by-two grid, and its flat site artwork shows no difference from the original at 0.85 at 3x zoom. How: This cuts it to three times that, rounded down, centered, since covering the box alone came out a pixel wider than the size the cards declare, and encodes it at 0.85.
	'project-large'   : { cutBoo : true, heiNum : 765,  quaNum : 0.85, widNum : 1360 }, // What: Project Large Box. Why: Home's widest card on a screen with two device pixels to a CSS pixel shows its screenshot about 1,320 device pixels wide, under the full copy. How: This cuts a 1,360px copy at the screenshots' quality.
	'project-medium'  : { cutBoo : true, heiNum : 563,  quaNum : 0.85, widNum : 1000 }, // What: Project Medium Box. Why: A card on a large screen of ordinary density, or a phone with three device pixels to a CSS pixel, shows its screenshot up to about 1,000 device pixels wide. How: This cuts a 1,000px copy at the screenshots' quality.
	'project-phone'   : { cutBoo : true, heiNum : 383,  quaNum : 0.85, widNum : 680  }, // What: Project Phone Box. Why: PageSpeed's test phone shows a card's screenshot about 650 device pixels wide, measured in all three engines. How: This cuts a 680px copy at the screenshots' quality.
	'project-small'   : { cutBoo : true, heiNum : 248,  quaNum : 0.85, widNum : 440  }  // What: Project Small Box. Why: Work's three columns show a screenshot at most about 434px wide on a screen of ordinary density. How: This cuts a 440px copy at the screenshots' quality.


};



type ImaRecTyp = { boxStr : string, outStr : string, souStr : string }; // What: Image Record Type. Why: Every image has a box, an output, and an original. How: This names its box key and its output and original paths, each relative to its own root.

const IMA_REC_ARR : ImaRecTyp[] = [ // What: Image Record Array. Why: The project screenshots and the portrait are rebuilt from this one list. How: Each row names the original, where it's written, and which box it fits.


	...[ 'come-hang', 'ease-my-life', 'echoes-technical-services', 'hair-designs', 'heritage-baptist-church', 'pomme-deterre-eats', 'reese-roofing', 'seal-and-shield', 'tech-geek-cards', 'tech-geek-support', 'the-bernie-bears', 'tonys-toppers' ].flatMap( ( proNamStr ) => [ '', '-large', '-medium', '-phone', '-small' ].map( ( copEndStr ) => ({ // What: Project Screenshot Rows. Why: Every project card shows a screenshot of its site, and a smaller screen should download a smaller copy. How: This builds one row per project name and copy, the full copy and its four smaller ones.


		boxStr : `project${ copEndStr }`,                                     // What: Box String. Why: Each copy has its own box. How: This names the project box with the copy's ending.
		outStr : `src/assets/images/${ proNamStr }-website${ copEndStr }.webp`, // What: Output String. Why: The cards find each copy in the shared images folder by its name. How: This names the project's WebP there, with the copy's ending.
		souStr : `${ proNamStr }-website.png`                                 // What: Source String. Why: The capture script saves each original under the project's name. How: This names the project's PNG, which every copy is cut from.


	}) ) ),

	...[ '', '-medium', '-small' ].map( ( copEndStr ) => ( { boxStr : `portrait${ copEndStr }`, outStr : `src/pages/about/self-portrait${ copEndStr }.webp`, souStr : 'self-portrait.jpg' } ) ) // What: Portrait Rows. Why: The About page shows the portrait, and a phone should download a smaller copy than a dense wide screen. How: This fits the full copy and its two smaller ones to their boxes.


];



const ORI_DIR_STR = fileURLToPath( new URL( './originals/', import.meta.url ) ); // What: Originals Directory String. Why: The originals live beside this script, outside git. How: This resolves that folder.
const ROO_DIR_STR = fileURLToPath( new URL( '../../', import.meta.url ) );       // What: Root Directory String. Why: Outputs are named from the project root. How: This resolves it.

// #endregion Constants



// #region Module State

let aftBytNum = 0; // What: After Bytes Number. Why: The run reports how much smaller the images got. How: This adds up the encoded files' sizes.
let befBytNum = 0; // What: Before Bytes Number. Why: The run reports how much smaller the images got. How: This adds up the originals' sizes.
let wriCouNum = 0; // What: Written Count Number. Why: The run reports how many images it wrote. How: This counts them.

// #endregion Module State



// #region Module Init

const broInsObj = await chromium.launch();   // What: Browser Instance Object. Why: The images are drawn by a real browser. How: This launches Chromium.
const encPagObj = await broInsObj.newPage(); // What: Encode Page Object. Why: The canvas work runs in a page. How: This opens a blank one.


for ( const imaRecObj of IMA_REC_ARR ) { // What: Image Record Loop. Why: Each original is rebuilt the same way. How: This scales, encodes, and writes one image per pass.


	const souPatStr = `${ ORI_DIR_STR }${ imaRecObj.souStr }`; // What: Source Path String. Why: The original is read from the originals folder. How: This joins its folder and name.



	try { statSync( souPatStr ); } // What: Original Existence Check. Why: A fresh checkout may lack an original, since the originals stay out of git. How: This reads the file's details, throwing when it's missing.

	catch { continue; } // What: Missing Original Skip. Why: A missing original shouldn't stop the rest from rebuilding. How: This moves on to the next image.



	const boxRecObj = BOX_REC_OBJ[ imaRecObj.boxStr ];                                                                                                   // What: Box Record Object. Why: The image fits its kind's box. How: This looks the box up by kind.
	const mimTypStr = imaRecObj.outStr.endsWith( '.jpg' ) ? 'image/jpeg' : 'image/webp';                                                                 // What: MIME Type String. Why: An output named .jpg is a JPEG, and any other is WebP. How: This picks the format from the output's extension.
	const souUrlStr = `data:image/${ imaRecObj.souStr.endsWith( '.jpg' ) ? 'jpeg' : 'png' };base64,${ readFileSync( souPatStr ).toString( 'base64' ) }`; // What: Source URL String. Why: A canvas drawn from a file URL can't be read back, while one drawn from data can. How: This hands the original to the page as a data URL.


	const encResStr = await encPagObj.evaluate( async ( [ souUrlStr, boxRecObj, mimTypStr ] ) => { // What: Encode Result String. Why: The browser scales and encodes the image. How: This decodes the original, draws it onto a canvas at the fitted size, and returns the encoded data.


		const souImaEle = new Image(); // What: Source Image Element. Why: The original has to be decoded before it's drawn. How: This creates an image to load it into.


		souImaEle.src = souUrlStr; // What: Source Address Assignment. Why: The image loads the original's data. How: This sets its source.


		await souImaEle.decode(); // What: Source Decode Wait. Why: Drawing an undecoded image draws nothing. How: This waits until it's ready.


		const souHeiNum = souImaEle.naturalHeight;                                                               // What: Source Height Number. Why: The fit is measured against the original. How: This reads its height.
		const souWidNum = souImaEle.naturalWidth;                                                                // What: Source Width Number. Why: The fit is measured against the original. How: This reads its width.
		const scaValNum = Math.min( 1, Math.max( boxRecObj.widNum / souWidNum, boxRecObj.heiNum / souHeiNum ) ); // What: Scale Value Number. Why: The image covers its box, as object-fit cover shows it, but is never enlarged. How: This takes the larger of the two fits, capped at 1.
		const draHeiNum = Math.round( souHeiNum * scaValNum );                                                   // What: Drawn Height Number. Why: The original is drawn at the fitted size. How: This scales its height.
		const draWidNum = Math.round( souWidNum * scaValNum );                                                   // What: Drawn Width Number. Why: The original is drawn at the fitted size. How: This scales its width.
		const outHeiNum = boxRecObj.cutBoo ? boxRecObj.heiNum : draHeiNum;                                       // What: Output Height Number. Why: A cut image is exactly its box, and any other is its fitted size. How: This picks between them.
		const outWidNum = boxRecObj.cutBoo ? boxRecObj.widNum : draWidNum;                                       // What: Output Width Number. Why: A cut image is exactly its box, and any other is its fitted size. How: This picks between them.
		const outCanEle = document.createElement( 'canvas' );                                                    // What: Output Canvas Element. Why: The image is redrawn at its new size. How: This creates the canvas.


		outCanEle.height = outHeiNum; // What: Canvas Height Assignment. Why: The canvas has to match the output size. How: This sets its height.
		outCanEle.width  = outWidNum; // What: Canvas Width Assignment. Why: The canvas has to match the output size. How: This sets its width.


		const outConObj = outCanEle.getContext( '2d' )!; // What: Output Context Object. Why: Drawing goes through the canvas's 2D context. How: This reads it. // What: Non-Null Note. Why: getContext can return null for an unsupported type. How: Every browser supports a 2D context.


		outConObj.imageSmoothingQuality = 'high'; // What: Smoothing Quality Assignment. Why: A large downscale should stay sharp without jagged edges. How: This asks for the browser's best resampling.


		outConObj.drawImage( souImaEle, ( outWidNum - draWidNum ) / 2, ( outHeiNum - draHeiNum ) / 2, draWidNum, draHeiNum ); // What: Image Draw Call. Why: A cut image keeps its center, the way object-fit cover crops it. How: This draws the scaled original centered on the canvas, which crops nothing unless the box is cut.



		return outCanEle.toDataURL( mimTypStr, boxRecObj.quaNum ).split( ',' )[ 1 ]; // What: Encoded Data Return. Why: Only text crosses back from the page. How: This encodes the canvas at its kind's quality and keeps the base64 data after the data URL's comma.


	}, [ souUrlStr, boxRecObj, mimTypStr ] as const ); // What: Encode Arguments. Why: The page can't read this script's variables. How: This passes the original, its box with its quality, and the format in. // What: Type Assertion Note. Why: Without it the array widens to one mixed type, so the page function's destructured parameters lose their own types. How: as const keeps it a readonly tuple, so each parameter is typed by its position.


	const outPatStr = `${ ROO_DIR_STR }${ imaRecObj.outStr }`; // What: Output Path String. Why: The image is written where the site reads it. How: This joins the project root and the output path.
	const outBufObj = Buffer.from( encResStr, 'base64' );      // What: Output Buffer Object. Why: The file is written as bytes. How: This decodes the base64 data.


	mkdirSync( outPatStr.slice( 0, outPatStr.lastIndexOf( '/' ) ), { recursive : true } ); // What: Output Folder Creation. Why: A fresh checkout may lack the folder. How: This creates it, doing nothing when it exists.

	writeFileSync( outPatStr, outBufObj ); // What: Image Write Call. Why: The site reads the encoded image. How: This saves it.


	aftBytNum += outBufObj.length;           // What: After Bytes Increase. Why: The total covers every encoded image. How: This adds this file's size.
	befBytNum += statSync( souPatStr ).size; // What: Before Bytes Increase. Why: The total covers every original. How: This adds this original's size.
	wriCouNum += 1;                          // What: Written Count Increase. Why: The total counts every image written. How: This adds one.


}



await broInsObj.close(); // What: Browser Close Call. Why: The script should exit once every image is written. How: This shuts Chromium down.



console.log( `Wrote ${ wriCouNum } images, ${ Math.round( befBytNum / 1024 ).toLocaleString( 'en-US' ) } KB down to ${ Math.round( aftBytNum / 1024 ).toLocaleString( 'en-US' ) } KB.` ); // What: Result Log Call. Why: The run should say what it wrote. How: This prints the count and the sizes before and after.

// #endregion Module Init


