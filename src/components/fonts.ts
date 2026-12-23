import { Saira, Source_Sans_3 } from 'next/font/google'

// latin-ext carries ș and ț. Saira's squared curves are close to the letters of the logo.
const head = Saira({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-head', display: 'swap' })
const text = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--f-text', display: 'swap' })
export const fonts = `${head.variable} ${text.variable}`
