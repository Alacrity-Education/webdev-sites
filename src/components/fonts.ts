import { Rubik } from 'next/font/google'

// Soft corners, like the letters of the logo. latin-ext carries ș, ț and ă.
export const sans = Rubik({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
