/**
 * webFonts.web.ts serves Nunito from the app's own host (public/fonts) instead of Google Fonts,
 * so the web app makes no request to a server that mainland China blocks. Hanzi use the system's
 * Chinese font. Importing this module once installs the @font-face rules; the single-file builds
 * inline the font themselves (style[data-inline-fonts]) and are left alone.
 */
const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212';
const LATIN_EXT =
  'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0';

if (
  typeof document !== 'undefined' &&
  !document.querySelector('style[data-inline-fonts]') &&
  location.protocol.startsWith('http')
) {
  const faces = [700, 800, 900].flatMap((weight) =>
    [
      ['latin', LATIN],
      ['latin-ext', LATIN_EXT],
    ].map(
      ([subset, range]) =>
        `@font-face{font-family:Nunito;font-weight:${weight};font-display:swap;src:url(/fonts/nunito-${subset}-${weight}-normal.woff2) format('woff2');unicode-range:${range}}`,
    ),
  );
  const style = document.createElement('style');
  style.textContent = faces.join('');
  document.head.appendChild(style);
}

export {};
