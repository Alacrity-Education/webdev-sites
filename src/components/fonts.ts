import { Bebas_Neue, Libre_Franklin } from 'next/font/google'

// Headings: the typeface of the company's own wordmark. Text: a plain sans-serif. latin-ext carries ș and ț.
export const head = Bebas_Neue({ subsets: ['latin', 'latin-ext'], weight: '400', variable: '--f-head', display: 'swap' })
export const sans = Libre_Franklin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
