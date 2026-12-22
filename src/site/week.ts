import { DAYS, type Hours } from './dates'

/** Zilele la rând cu același program, de exemplu ["marți – vineri", "08:00 – 16:00"]. */
export const weekLines = (week: Hours['week']): [string, string][] => {
  const lines: { from: number; to: number; text: string }[] = []
  week.forEach((h, d) => {
    const text = h ? `${h[0]} – ${h[1]}` : 'închis'
    const last = lines[lines.length - 1]
    if (last?.text === text) last.to = d
    else lines.push({ from: d, to: d, text })
  })
  return lines.map((l) => [
    l.from === l.to ? DAYS[l.from]! : `${DAYS[l.from]} – ${DAYS[l.to]}`,
    l.text,
  ])
}
