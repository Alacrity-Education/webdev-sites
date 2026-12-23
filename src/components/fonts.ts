import { Livvic } from 'next/font/google'

// Soft, slightly leaf-like strokes; latin-ext carries ș and ț.
export const sans = Livvic({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
