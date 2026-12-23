import { Overpass } from 'next/font/google'

// Drawn after the lettering of road signs. latin-ext carries ș, ț and ă.
export const sans = Overpass({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
