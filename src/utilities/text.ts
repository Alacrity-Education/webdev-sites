/** Lower case, without diacritics: "Bacău" and "bacau" match. */
export const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** 1 postare, 2 postări, 20 de postări */
export const count = (n: number, one: string, many: string) => {
  const r = n % 100
  return n === 1 ? `1 ${one}` : `${n} ${n > 0 && (r === 0 || r > 19) ? 'de ' : ''}${many}`
}
