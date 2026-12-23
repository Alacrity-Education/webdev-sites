import { Hanken_Grotesk, Lora } from 'next/font/google'

export const sans = Hanken_Grotesk({ subsets: ['latin'], variable: '--f-sans', display: 'swap' })
/** Only for the company's name, which is written in Lora on its own site. */
export const mark = Lora({ subsets: ['latin'], weight: '600', variable: '--f-mark', display: 'swap' })
