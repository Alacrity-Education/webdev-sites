import type { Model } from '@/types'

/** Codes and sizes never break across lines. */
export const nb = (s: string) => s.replace(/ (?=[\dx×/])|(?<=[\dx×/]) /g, '\u00a0')
/** Sizes in the catalogue are written "245 x 220". */
export const size = (s: string) => s.split(' / ').map((p) => nb(p.replace(' x ', ' × '))).join(' / ')
export const loads = (m: Model) => m.load.split(' / ').map(Number)
export const maxLoad = (m: Model) => Math.max(...loads(m))
export const wheels = (m: Model) => `${nb(`${m.wheel} mm`)}${m.type ? `, ${m.type}` : ''}`

/** "150-300 kg" for the models of one domain. */
export const loadRange = (models: Model[]) => {
  const all = models.flatMap(loads)
  const [a, b] = [Math.min(...all), Math.max(...all)]
  return a === b ? `${a}\u00a0kg` : `${a}-${b}\u00a0kg`
}
