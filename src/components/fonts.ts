import { Commissioner } from 'next/font/google'

// One family. Its FLAR axis widens the ends of the strokes, like the carved letters of the company's logo:
// headings use it (globals.css), text does not. latin-ext carries ș and ț.
export const sans = Commissioner({ subsets: ['latin', 'latin-ext'], axes: ['FLAR'], variable: '--f-sans', display: 'swap' })
