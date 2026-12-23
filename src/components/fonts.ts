import { Asap } from 'next/font/google'

// One family, with slightly rounded corners like the lettering of the logo. latin-ext carries ș and ț.
export const sans = Asap({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
