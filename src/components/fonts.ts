import { Rubik } from 'next/font/google'

// latin-ext carries ș, ț and ă. The rounded corners go with the bends of the pipes in the drawing.
export const sans = Rubik({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
