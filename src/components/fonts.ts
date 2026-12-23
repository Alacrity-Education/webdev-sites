import { Saira } from 'next/font/google'

// Square, wide letters, close to the lettering of the logo. latin-ext carries ș and ț.
export const sans = Saira({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
