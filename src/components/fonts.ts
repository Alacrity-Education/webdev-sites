import { Commissioner } from 'next/font/google'

// Carries ș, ț, ő, ű and Cyrillic. The FLAR axis flares the strokes: the headings use it to echo
// the chiselled letters of the logo, the text does not.
export const sans = Commissioner({ subsets: ['latin', 'latin-ext'], axes: ['FLAR'], variable: '--f-sans', display: 'swap' })
