import { Golos_Text } from 'next/font/google'

// latin-ext carries ș and ț.
export const sans = Golos_Text({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
