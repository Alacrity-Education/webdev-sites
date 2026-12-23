import { Commissioner } from 'next/font/google'

// One family. Its flare axis gives the headings the cut of letters cast in relief. latin-ext carries ș and ț.
export const sans = Commissioner({ subsets: ['latin', 'latin-ext'], axes: ['FLAR'], variable: '--f-sans', display: 'swap' })
