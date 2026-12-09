import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Brand fonts, bundled in public/fonts so renders never depend on Google Fonts.
export const inter = 'Inter';
export const serif = 'Instrument Serif';

for (const weight of ['500', '800', '900']) {
  loadFont({family: inter, url: staticFile(`fonts/inter-latin-${weight}-normal.woff2`), weight});
}
loadFont({family: serif, url: staticFile('fonts/instrument-serif-latin-400-italic.woff2'), style: 'italic', weight: '400'});
