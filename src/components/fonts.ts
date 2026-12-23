import { Archivo } from 'next/font/google'

// latin-ext carries ș and ț. The width axis gives the headings a wider cut of the same family.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
