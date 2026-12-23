import { Saira, Saira_Stencil_One } from 'next/font/google'

// latin-ext carries ș, ț and ă. The stencil face echoes the logo; it is used for titles only.
export const sans = Saira({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
export const stencil = Saira_Stencil_One({ weight: '400', subsets: ['latin', 'latin-ext'], variable: '--f-stencil', display: 'swap' })
