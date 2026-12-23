import { Ysabeau_Office } from 'next/font/google'

// A light humanist sans with lining figures; the script of the logo stays in the logo. latin-ext carries ș and ț.
export const sans = Ysabeau_Office({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--f-sans', display: 'swap' })
