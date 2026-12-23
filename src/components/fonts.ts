import { Lexend } from 'next/font/google'

// Wide, even letters, close to the wide "compact" of the logo. latin-ext carries ș, ț and ă.
export const sans = Lexend({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
