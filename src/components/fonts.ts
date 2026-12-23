import { Barlow } from 'next/font/google'

// A plain sans drawn after road signs, for a company that builds roads. latin-ext carries ș, ț and ă.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--f-sans', display: 'swap' })
