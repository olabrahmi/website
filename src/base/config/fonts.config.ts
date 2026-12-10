import { DM_Sans, Geist, JetBrains_Mono } from 'next/font/google';

/*
 * display: 'optional', so nothing moves when a font arrives. All three are preloaded. If a font is not there within
 * about 100ms of first use (slow first visit), that page view keeps the fallback and never swaps; the font is cached
 * for the next page. With 'swap', a heading or a fact chip that ended a few px from the edge re-wrapped when the real
 * font landed and pushed everything below it down (40px on Takeda at 390px wide).
 *
 * Fallbacks: next/font's automatic ones are sized from average English prose and missed this site's text (tight
 * tracking, bold headings, short labels, digits): DM Sans came out 2% too wide, Geist 4% too narrow and JetBrains Mono
 * 38% too wide. The fallbacks named below are fitted to the site's own text instead (src/base/styles/font-fallbacks.css),
 * so a page view that stays on the fallback keeps the same sizes and line lengths as the real fonts.
 */

/** Every title and heading, hero included. */
export const displayFont = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
  display: 'optional',
  adjustFontFallback: false,
  fallback: ['Geist Fallback Fitted'],
});

/** All other text: body, labels, badges, buttons. */
export const bodyFont = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  display: 'optional',
  adjustFontFallback: false,
  fallback: ['DM Sans Fallback Fitted'],
});

/**
 * Numbers in projects: metrics, dates, read time. Preloaded (it used to be off): metrics sit above the fold on every
 * case study, and without the preload the browser finds the font too late to use it.
 */
export const monoFont = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  display: 'optional',
  adjustFontFallback: false,
  fallback: ['JetBrains Mono Fallback Fitted'],
});
