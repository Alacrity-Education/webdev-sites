import { Prompt } from 'next/font/google'

// The company's own typeface, one family for the whole site.
export const sans = Prompt({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600'], variable: '--f-sans', display: 'swap' })
