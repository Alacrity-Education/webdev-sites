import { Cabin } from 'next/font/google'

// A round humanist sans, near the lettering of the logo. latin-ext carries ă, ș and ț (Overlock lacks them).
export const sans = Cabin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
