import { Andada_Pro, Red_Hat_Text } from 'next/font/google'

// latin-ext carries ș, ț and ă.
export const sans = Red_Hat_Text({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
/** Only for the company's name, which its own wordmark sets in a serif. */
export const name = Andada_Pro({ subsets: ['latin'], weight: '700', variable: '--f-name', display: 'swap' })
