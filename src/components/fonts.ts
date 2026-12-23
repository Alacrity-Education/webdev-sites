import { Asap } from 'next/font/google'

// One family, two widths: condensed for headings and the menu, normal for text. latin-ext carries ș, ț and ă.
export const sans = Asap({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
