import { Barlow } from 'next/font/google'

// Drawn after road signs and number plates, so it suits the street in the first screen. latin-ext carries ș, ț and ă.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700', '800'], variable: '--f-sans', display: 'swap' })
