import Link from 'next/link'
import React from 'react'
import type { Model } from '@/types'
import { nb, size } from '@/utilities/models'

const COLUMNS: { key: keyof Model; label: string; show?: (s: string) => string }[] = [
  { key: 'load', label: 'Sarcină (kg)', show: nb },
  { key: 'weight', label: 'Greutate (kg)' },
  { key: 'wheel', label: 'Roți Ø (mm)' },
  { key: 'plate', label: 'Placă de bază L × l (mm)', show: size },
  { key: 'height', label: 'Înălțime (mm)' },
  { key: 'axle', label: 'Distanță între axe (mm)' },
  { key: 'width', label: 'Lățime (mm)' },
  { key: 'extension', label: 'Extindere (mm)' },
]

/** Technical data. Columns without any value are left out; on phones each model becomes a small card. */
export const ModelTable: React.FC<{ models: Model[]; caption: string; /** Domain letter → page; the table then compares all domains and drops the columns only one of them has. */ links?: Record<string, string> }> = ({ models, caption, links }) => {
  const columns = COLUMNS.filter((c) => models.some((m) => m[c.key]) && !(links && (c.key === 'width' || c.key === 'extension')))
  return (
    <table className="table">
      <caption className="sr">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Model</th>
          <th scope="col">Cod produs</th>
          {columns.map((c) => (
            <th key={c.key} scope="col">
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {models.map((m) => (
          <tr key={m.domains + m.code}>
            <th scope="row">{links ? <Link href={links[m.domains[0]!]!}>{m.name}</Link> : m.name}</th>
            <td className="code" data-label="Cod produs">
              {nb(m.code)}
            </td>
            {columns.map((c) => {
              const v = m[c.key] as string | undefined
              return (
                <td data-empty={!v || undefined} data-label={c.label} key={c.key}>
                  {v ? (c.show ? c.show(v) : v) : <><span aria-hidden="true">-</span><span className="sr">nespecificat</span></>}
                  {c.key === 'wheel' && m.type && ` ${m.type}`}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
