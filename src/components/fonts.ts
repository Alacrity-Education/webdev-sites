import { Open_Sans } from 'next/font/google'

// One family, close to the lettering of the logo. Headings use its condensed width. latin-ext carries ș and ț.
export const sans = Open_Sans({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
