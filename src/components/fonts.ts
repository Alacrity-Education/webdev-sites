import { Libre_Franklin } from 'next/font/google'

// The logo sets a heavy grotesque beside a light one; this family has both. latin-ext carries ș and ț.
export const sans = Libre_Franklin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
