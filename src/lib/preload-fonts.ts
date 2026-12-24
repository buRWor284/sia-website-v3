import { preload } from "react-dom";

// Tells the browser to fetch the main fonts early. The @font-face rules are in
// src/app/fonts.css and src/app/fonts-ar.css; keep the file names in step.
const LATIN = [
  "/fonts/site/newsreader-latin.2a69ec1c.woff2",
  "/fonts/site/newsreader-italic-latin.19a83cc7.woff2",
  "/fonts/site/archivo-latin.7150c0ec.woff2",
  "/fonts/site/jetbrains-mono-latin.2c32b9b3.woff2",
];

const ARABIC = [
  "/fonts/site/amiri-400-arabic.4c2750cf.woff2",
  "/fonts/site/amiri-700-arabic.1313bcd0.woff2",
  "/fonts/site/plex-arabic-400-arabic.4ed189e8.woff2",
  "/fonts/site/plex-arabic-500-arabic.bf2b68e7.woff2",
  "/fonts/site/plex-arabic-600-arabic.0ccee444.woff2",
  "/fonts/site/plex-arabic-700-arabic.c6e0419c.woff2",
];

const load = (files: string[]) =>
  files.forEach((href) => preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" }));

export const preloadLatinFonts = () => load(LATIN);
export const preloadArabicFonts = () => load(ARABIC);
