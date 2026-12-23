import { Mulish } from 'next/font/google'

// Close to the lettering of "Health" in the logo. latin-ext carries ș and ț.
export const sans = Mulish({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
