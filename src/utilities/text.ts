/** Lower case, without diacritics: "Glicozilată" and "glicozilata" match. */
export const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** 1 analiză, 2 analize, 20 de analize */
export const count = (n: number, one: string, many: string) => {
  const r = n % 100
  return n === 1 ? `1 ${one}` : `${n} ${n > 0 && (r === 0 || r > 19) ? 'de ' : ''}${many}`
}

/** Everyday words that lists of tests write differently: "sânge" finds "sanguin", "hemo…", "serică", "glicemie". Without diacritics. */
const BLOOD = ['sang', 'hemo', 'hemato', 'seric', 'emie']
export const alternatives = (word: string) => (/^sang(e|ele|elui)?$/.test(word) ? BLOOD : [word.replace('pilori', 'pylori')])
