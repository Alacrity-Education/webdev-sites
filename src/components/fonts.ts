import { Nunito } from 'next/font/google'

// One family. Its rounded ends follow the letters of the logo. latin-ext carries ș and ț.
export const sans = Nunito({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
