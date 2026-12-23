import { Jost } from 'next/font/google'

// One family, with the geometric letters of the company's logo. latin-ext carries ș, ț, ő and ű.
export const sans = Jost({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
