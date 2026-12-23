import { Encode_Sans } from 'next/font/google'

// latin-ext carries ș and ț. The width axis is for the headings, set wider, like the logo.
export const sans = Encode_Sans({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
