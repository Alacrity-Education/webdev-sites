/** 1235 becomes "1.235 EUR"; text such as "la cerere" stays as it is. */
export const money = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}\u00a0EUR`
export const price = (p: number | string) => (typeof p === 'number' ? money(p) : p)
/** Romanian puts "de" between a number of 20 or more and its noun. */
export const count = (n: number, one: string, many: string) =>
  n === 1 ? one : `${n}${n % 100 > 19 || (n && n % 100 === 0) ? ' de' : ''} ${many}`
