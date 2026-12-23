import { Archivo } from 'next/font/google'

// One family. Its width axis gives the headings the broad letters of the logo; latin-ext carries ș, ț and ă.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
