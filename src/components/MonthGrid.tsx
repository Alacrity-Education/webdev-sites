import type { Row } from '@/site/concerts'
import type { Lang } from '@/site/routes'

const DAYS = {
  ro: [['L', 'luni'], ['Ma', 'marți'], ['Mi', 'miercuri'], ['J', 'joi'], ['V', 'vineri'], ['S', 'sâmbătă'], ['D', 'duminică']],
  hu: [['H', 'hétfő'], ['K', 'kedd'], ['Sze', 'szerda'], ['Cs', 'csütörtök'], ['P', 'péntek'], ['Szo', 'szombat'], ['V', 'vasárnap']],
} as const

/** A month as a calendar; days with a concert link to it. */
export function MonthGrid({ month, rows, lang }: { month: string; rows: Row[]; lang: Lang }) {
  const [y, m] = month.split('-').map(Number)
  const count = new Date(Date.UTC(y, m, 0)).getUTCDate()
  const lead = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7
  const cells = [...Array(lead).fill(0), ...Array.from({ length: count }, (_, i) => i + 1)]
  while (cells.length % 7) cells.push(0)
  const mine = rows.filter((r) => r.month === month)
  return (
    <table className="cal">
      <caption>{mine[0]?.monthLabel}</caption>
      <thead><tr>{DAYS[lang].map(([a, b]) => <th key={b} scope="col"><abbr title={b}>{a}</abbr></th>)}</tr></thead>
      <tbody>
        {Array.from({ length: cells.length / 7 }, (_, w) => (
          <tr key={w}>
            {cells.slice(w * 7, w * 7 + 7).map((d, i) => {
              const r = mine.find((x) => Number(x.day) === d)
              return (
                <td key={i}>
                  {r ? (
                    <a href={r.href} data-group={r.group} data-cancelled={r.cancelled || undefined}>
                      {d}<span className="sr"> {r.monthLabel}: {r.title}</span>
                    </a>
                  ) : d || ''}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
