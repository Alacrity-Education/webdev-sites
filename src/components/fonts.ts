import { Archivo } from 'next/font/google'

// The width axis makes the headings wide, like the lettering of the logo. latin-ext carries ș and ț.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
