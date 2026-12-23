import type { Product } from '@/types'

/** 1199.8 → "1.199,80 lei" */
export const lei = (n: number) => {
  const [whole, cents] = n.toFixed(2).split('.') as [string, string]
  return `${whole.replace(/\B(?=(\d{3})+$)/g, '.')},${cents}\u00a0lei`
}
export const STOCK = ['Fără stoc', 'Stoc limitat', 'Stoc suficient'] as const
/** "1 produs", "8 produse", "50 de produse" */
export const count = (n: number) => (n === 1 ? '1 produs' : `${n}${n % 100 > 19 || (n % 100 === 0 && n) ? ' de' : ''} produse`)

export const IMAGES = 'https://www.oftamedica.ro/imagini/'

/** An order or a question about one product, ready to send from the visitor's own e-mail program. */
export const orderMail = (email: string, p: Pick<Product, 'name' | 'code'>) =>
  `mailto:${email}?subject=${encodeURIComponent(`Comandă: ${p.name} (cod ${p.code})`.replace(/\u00a0/g, ' '))}&body=${encodeURIComponent(
    `Bună ziua,\n\nDoresc să comand:\n${p.name}, cod ${p.code}\nCantitate: \n\nDate de facturare: \nAdresa de livrare: \nTelefon: \n`.replace(/\u00a0/g, ' '),
  )}`
