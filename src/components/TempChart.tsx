import React from 'react'
import { type Lang, T } from '@/i18n'
import type { Category } from '@/types'

const LABEL = { ro: 'Temperatură', de: 'Temperatur' }
const numbers = (s: string) => [...s.matchAll(/([+−])?(\d+)(?= °C)/g)].map((m) => (m[1] === '−' ? -1 : 1) * Number(m[2]))

/** The working temperatures of a category as bars on one scale, hottest first. The figures are those of the products. */
export const TempChart: React.FC<{ category: Category; lang: Lang }> = ({ category, lang }) => {
  const t = T[lang].chart
  const rows = category.groups
    .flatMap((g) => g.items)
    .flatMap((p) => {
      const value = p.specs.find(([k]) => k === LABEL[lang])?.[1]
      if (!value) return []
      const [a, b] = numbers(value)
      const open = /^(până|bis)/.test(value)
      return [{ id: p.id, name: p.name, value, min: open ? undefined : a!, max: open ? a! : b! }]
    })
    .sort((x, y) => y.max - x.max || (x.min ?? 0) - (y.min ?? 0))
  const step = Math.max(...rows.map((r) => r.max)) > 500 ? 200 : 50
  const low = Math.floor(Math.min(0, ...rows.map((r) => r.min ?? 0)) / step) * step
  const high = Math.ceil(Math.max(...rows.map((r) => r.max)) / step) * step
  const at = (v: number) => `${((v - low) / (high - low)) * 100}%`
  return (
    <ul className="temps">
      {rows.map((r) => (
        <li key={r.id}>
          <a href={`#p${r.id}`}>{r.name}</a>
          <span aria-hidden="true" className="temps-bar" style={{ '--zero': at(0) } as React.CSSProperties}>
            <span data-open={r.min === undefined || undefined} style={{ left: at(r.min ?? low), right: `calc(100% - ${at(r.max)})` }} />
          </span>
          <span className="temps-value">
            {r.value}
            {r.min === undefined && <span className="sr"> ({t.from})</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}
