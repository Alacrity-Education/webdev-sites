import { Fira_Sans_Condensed, Source_Sans_3 } from 'next/font/google'

// latin-ext carries ș and ț. Cuprum, the heading font of the existing site, has neither, so headings
// use another narrow sans.
export const heading = Fira_Sans_Condensed({ subsets: ['latin', 'latin-ext'], weight: '600', variable: '--f-heading', display: 'swap' })
export const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
