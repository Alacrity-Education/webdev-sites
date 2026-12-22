import type { Hall, Kind } from './content'

export const HALL: Record<Hall, string> = { mare: 'Sala Mare', studio: 'Sala Studio „Liviu Ciulei”' }
export const KIND: Record<Kind, string> = { teatru: 'Teatru', revista: 'Revistă', copii: 'Pentru copii' }
export const ageLabel = (age?: number) =>
  age === undefined ? null : age === 0 ? 'fără limită de vârstă' : `de la ${age}${age > 19 ? ' de' : ''} ani`
export const count = (n: number) => (n === 1 ? 'un spectacol' : `${n}${n > 19 ? ' de' : ''} spectacole`)
