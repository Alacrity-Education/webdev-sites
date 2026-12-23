import { PT_Sans } from 'next/font/google'

// The family the company already uses for its headings. latin-ext carries ș, ț and ă.
export const sans = PT_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '700'], variable: '--f-sans', display: 'swap' })
