import { Commissioner } from 'next/font/google'

// The FLAR axis flares the strokes of the headings, like the lettering on the company's badge. latin-ext carries ș and ț.
export const sans = Commissioner({ subsets: ['latin', 'latin-ext'], axes: ['FLAR'], variable: '--f-sans', display: 'swap' })
