import { Mona_Sans } from 'next/font/google'

// One family. The width axis gives the headings the broad letters of the logo; latin-ext carries ș, ț and ă.
export const sans = Mona_Sans({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
