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

/** An order, or a question about a product that is out of stock, ready to send from the visitor's own e-mail program. */
export const orderMail = (email: string, p: Pick<Product, 'name' | 'code' | 'stock'>) => {
  const [subject, start] = p.stock ? ['Comandă', 'Doresc să comand:'] : ['Întrebare stoc', 'Când revine în stoc produsul:']
  const mail = (s: string) => encodeURIComponent(s.replace(/\u00a0/g, ' '))
  return `mailto:${email}?subject=${mail(`${subject}: ${p.name} (cod ${p.code})`)}&body=${mail(
    `Bună ziua,\n\n${start}\n${p.name}, cod ${p.code}\nCantitate: \n\n${p.stock ? 'Date de facturare: \nAdresa de livrare: \n' : ''}Telefon: \n`,
  )}`
}

/** Sutures and the clearance list: visitors confirm the lot's use-by date before ordering. */
export const CONFIRM_LOT = 'Confirmați termenul de valabilitate al lotului înainte de comandă.'
export const asksLot = (category: string) => category === 'oferte' || category.startsWith('suturi-')
