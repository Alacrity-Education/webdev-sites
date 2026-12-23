import { Open_Sans } from 'next/font/google'

// The family the company's own website asks for. latin-ext carries ș, ț and ă.
export const sans = Open_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
