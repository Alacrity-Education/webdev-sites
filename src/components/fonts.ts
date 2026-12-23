import { Cabin } from 'next/font/google'

// A warm humanist sans with lining figures. latin-ext carries ș and ț for the Romanian names.
export const sans = Cabin({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
