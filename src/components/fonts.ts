import { Chivo } from 'next/font/google'

// One family. latin-ext carries ș and ț.
export const sans = Chivo({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
