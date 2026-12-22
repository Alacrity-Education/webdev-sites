import { Outfit } from 'next/font/google'

// Round letters, like the name in the logo. latin-ext carries ș and ț.
export const sans = Outfit({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
