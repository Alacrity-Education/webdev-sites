import { Encode_Sans } from 'next/font/google'

// The width axis gives the condensed headings, close to the company's logo. latin-ext carries ș, ț and ă.
export const sans = Encode_Sans({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
