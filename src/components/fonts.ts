import { Archivo } from 'next/font/google'

// The width axis gives the headings the broad letters of the company's name in its logo. latin-ext carries ș and ț.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
