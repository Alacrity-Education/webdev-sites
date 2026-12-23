import { Overpass } from 'next/font/google'

// Drawn after road signs, for a company that also works on cars and taxis. latin-ext carries ș, ț and ă.
export const sans = Overpass({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
