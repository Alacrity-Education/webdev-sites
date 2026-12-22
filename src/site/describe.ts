import { DAYS } from './dates'
import type { Hours } from './dates'

export const hour = (t: string) => t.replace(/^0/, '')
/** "luni–vineri, 7:30–15:00" from the usual week. All open days are consecutive and share the same hours. */
export const describe = (h: Hours) => {
  const open = DAYS.filter((_, i) => h.week[i])
  const [from, to] = h.week.find(Boolean)!
  return `${open[0]}⁠–⁠${open.at(-1)}, ${hour(from)}⁠–⁠${hour(to)}`
}
