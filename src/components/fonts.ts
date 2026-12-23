import { Barlow, Barlow_Semi_Condensed } from 'next/font/google'

// Narrow headings, after the lettering of the company's wordmark. latin-ext carries ș, ț and ă.
export const text = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '700'], variable: '--f-text', display: 'swap' })
export const heading = Barlow_Semi_Condensed({ subsets: ['latin', 'latin-ext'], weight: ['600'], variable: '--f-head', display: 'swap' })
