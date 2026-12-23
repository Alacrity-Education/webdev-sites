import { Jost } from 'next/font/google'

// Round, open capitals like those of "AIDACRIS" in the logo. latin-ext carries ș, ț and ă.
export const sans = Jost({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
