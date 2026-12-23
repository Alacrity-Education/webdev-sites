import { Sofia_Sans, Sofia_Sans_Condensed } from 'next/font/google'

// Sofia Sans was drawn for the signs of a city's public transport. latin-ext carries ș and ț.
const text = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-text', display: 'swap' })
const head = Sofia_Sans_Condensed({ subsets: ['latin', 'latin-ext'], variable: '--f-head', display: 'swap' })
export const fonts = `${text.variable} ${head.variable}`
