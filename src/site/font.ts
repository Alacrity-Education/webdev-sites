import { Asap } from 'next/font/google'

// Soft corners like the letters of the company's logo; latin-ext carries ș, ț and ă.
export const font = Asap({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
