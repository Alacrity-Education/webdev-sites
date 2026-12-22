import { Fira_Sans } from 'next/font/google'

// Close to the lettering of the logo. latin-ext carries ș and ț.
export const sans = Fira_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
