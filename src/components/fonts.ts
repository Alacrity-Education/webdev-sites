import { Archivo } from 'next/font/google'

// One family; headings use its wider cut. latin-ext carries ș, ț and ă.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
