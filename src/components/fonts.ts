import { IBM_Plex_Sans } from 'next/font/google'

// Goes with the striped lettering of the company's logo. latin-ext carries ș, ț and ă.
export const sans = IBM_Plex_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '700'], variable: '--f-sans', display: 'swap' })
