import { Barlow } from 'next/font/google'

// Plain sign lettering beside the company's Art Deco logo. latin-ext carries ș, ț and ă.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '700'], variable: '--f-sans', display: 'swap' })
