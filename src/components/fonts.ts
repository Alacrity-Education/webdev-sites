import { Archivo } from 'next/font/google'

// Close to the heavy grotesque of the company's own lettering. The width axis sets the wide headings; latin-ext carries ș and ț.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
