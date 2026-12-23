import { Asap } from 'next/font/google'

// Rounded ends, like the cable in the company's logo. The width axis gives the narrower headings.
// latin-ext carries ș, ț and ă.
export const sans = Asap({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
