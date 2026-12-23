import { Jost } from 'next/font/google'

// latin-ext carries the ă of Daia Română.
export const sans = Jost({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '700'], variable: '--f-sans', display: 'swap' })
