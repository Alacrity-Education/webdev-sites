/** One day of the timetable: "7:30–14:30", with the mark for consultations under contract with the insurance house. */
export type Day = { t: string[]; cas?: boolean } | null
export const DAYS = ['luni', 'marți', 'miercuri', 'joi', 'vineri']
export const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1)

/** "luni–vineri", "marți, joi", "luni–miercuri, vineri" */
const dayList = (days: number[]) => {
  const runs: number[][] = []
  for (const d of days) {
    const last = runs.at(-1)
    if (last && last.at(-1) === d - 1) last.push(d)
    else runs.push([d])
  }
  return runs.map((r) => (r.length > 2 ? `${DAYS[r[0]!]}–${DAYS[r.at(-1)!]}` : r.map((d) => DAYS[d]).join(', '))).join(', ')
}

/** Days with the same hours together, in the order of the week. */
export const summary = (days: Day[]) => {
  const rows = new Map<string, { days: number[]; t: string[]; cas: boolean }>()
  days.forEach((d, i) => {
    if (!d) return
    const key = `${d.t.join()}${d.cas}`
    if (!rows.has(key)) rows.set(key, { days: [], t: d.t, cas: !!d.cas })
    rows.get(key)!.days.push(i)
  })
  return [...rows.values()].map((r) => ({ days: capital(dayList(r.days)), t: r.t, cas: r.cas }))
}

const minutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number) as [number, number]
  return h * 60 + m
}
/** Where an interval sits between two hours of the day, in percent. */
export const span = (t: string, from: number, to: number) => {
  const [a, b] = t.split('–').map(minutes) as [number, number]
  const scale = 100 / ((to - from) * 60)
  return { left: `${(a - from * 60) * scale}%`, width: `${(b - a) * scale}%` }
}
