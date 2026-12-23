import { Fira_Sans } from 'next/font/google'

// A humanist sans with a heavy cut, close to the lettering of the company's slogan. latin-ext carries ș, ț and ă.
export const sans = Fira_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '800'], variable: '--f-sans', display: 'swap' })
