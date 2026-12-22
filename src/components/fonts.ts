import { Caveat, Noto_Sans } from 'next/font/google'

// latin-ext carries ș and ț. The letters of the logo are close to Noto Sans; the titles of the
// company's pages are handwritten.
export const sans = Noto_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
export const hand = Caveat({ subsets: ['latin', 'latin-ext'], variable: '--f-hand', display: 'swap' })
