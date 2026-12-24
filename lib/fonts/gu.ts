import localFont from "next/font/local";

/*
 * Hind Vadodara for the Gujarati pages (SIL OFL, licence beside the files). Hind and
 * Hind Vadodara are one design by the Indian Type Foundry in two scripts, so
 * the Hindi and Gujarati sites match. Imported only by that language's layout,
 * so no other page downloads it.
 */
export const indic = localFont({
  src: [
    { path: "./hind-vadodara-gujarati-400-normal.woff2", weight: "400" },
    { path: "./hind-vadodara-gujarati-600-normal.woff2", weight: "600" },
    { path: "./hind-vadodara-gujarati-700-normal.woff2", weight: "700 800" },
  ],
  display: "swap",
  variable: "--font-indic",
  adjustFontFallback: false,
});
