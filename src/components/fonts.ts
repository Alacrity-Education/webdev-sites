import { Chakra_Petch, Hanken_Grotesk } from 'next/font/google'

/** Headings: square letters, like those of the logo. */
export const head = Chakra_Petch({ subsets: ['latin', 'latin-ext'], weight: ['600', '700'], variable: '--f-head' })
export const sans = Hanken_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--f-sans' })
