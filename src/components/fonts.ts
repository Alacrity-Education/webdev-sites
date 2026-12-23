import { Commissioner } from 'next/font/google'

// FLAR widens the ends of the strokes, like the letters of the logo; headings use it, text does not.
export const sans = Commissioner({ subsets: ['latin', 'latin-ext'], axes: ['FLAR'], variable: '--f-sans', display: 'swap' })
