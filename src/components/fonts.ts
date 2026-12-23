import { Archivo } from 'next/font/google'

// latin-ext carries ș and ț. The width axis gives the headings the broad stance of the logo's letters.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
