/** Lower case, without diacritics: "Bacău" and "bacau" match. */
export const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

const MONTHS = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie']
export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m! - 1]} ${y}`
}

/** 1 membru, 2 membri, 20 de membri */
export const count = (n: number, one: string, many: string) => {
  const r = n % 100
  return n === 1 ? `1 ${one}` : `${n} ${n > 0 && (r === 0 || r > 19) ? 'de ' : ''}${many}`
}
