import { Archivo } from 'next/font/google'

// One family. Its width axis gives headings the broad, technical look of the logo. latin-ext carries ș and ț.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
