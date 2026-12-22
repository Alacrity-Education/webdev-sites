import { Jost } from 'next/font/google'

// A geometric sans like the lettering of the company's name on its site. latin-ext carries ș and ț.
export const sans = Jost({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
