import { Archivo } from 'next/font/google'

// One family. Headings use its wide cut, like the lettering on the company's building. latin-ext carries ș and ț.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
