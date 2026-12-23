import type { Minimum } from '@/types'

/** "1 cafea", "15 cafele", "25 de cafele", "105 cafele". */
export const cups = (n: number) => {
  if (n === 1) return '1\u00a0cafea'
  const r = n % 100
  return n > 0 && (r === 0 || r >= 20) ? `${n}\u00a0de\u00a0cafele` : `${n}\u00a0cafele`
}
export const per = (m: Minimum) => (m.per === 'zi' ? 'pe zi' : 'pe lună')
export const minimum = (m: Minimum) => `de la ${cups(m.n)} ${per(m)}`
