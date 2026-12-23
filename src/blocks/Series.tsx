import React from 'react'
import { A, joined } from '@/components/Md'
import { getSeries } from '@/data/site'
import type { Series } from '@/types'
import { Section, type SectionProps } from './Section'

const ASK = 'la cerere'
const ROWS: [string, (s: Series) => string][] = [
  ['Lățime toc și cercevea', (s) => s.depth],
  ['Camere', (s) => s.chambers],
  ['Rânduri de garnituri', (s) => s.seals ?? ASK],
  ['Transfer termic, Uf', (s) => s.uf ?? ASK],
  ['Geam termopan', (s) => s.glass],
]

/** The PVC series side by side, one row for each. On phones each row becomes a small block. */
export async function SeriesTable(section: SectionProps) {
  const list = await getSeries()
  return (
    <Section {...section}>
      <table className="compare">
        <thead>
          <tr>
            <th scope="col">Serie</th>
            {ROWS.map(([label]) => (
              <th key={label} scope="col">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {list.map((s) => (
            <tr key={s.id}>
              <th scope="row">
                <A href={s.href}>{joined(s.name)}</A>
              </th>
              {ROWS.map(([label, get]) => (
                <td data-label={label} key={label}>
                  <span>{joined(get(s))}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
}

/** The figures of one series, on its own page. */
export async function SeriesSheet({ series, ...section }: SectionProps & { series: string }) {
  const s = (await getSeries()).find((x) => x.id === series)
  if (!s) throw new Error(`content/globals/series.json: no series "${series}"`)
  const rows = [...ROWS.map(([label, get]) => ({ label, value: get(s) })), { label: 'Pachete de sticlă', value: s.packs }, ...(s.extra ?? [])].filter((r) => r.value !== ASK)
  return (
    <Section {...section}>
      <dl className="facts">
        {rows.map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd>{joined(r.value)}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
