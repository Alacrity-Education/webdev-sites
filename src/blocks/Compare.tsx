import Link from 'next/link'
import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Action, Crane } from '@/types'
import { Section, type SectionProps } from './Section'

const ro = (n: number) => String(n).replace('.', ',')

/** The two cranes side by side. Three columns, so the table also fits a phone. */
export async function Compare({ actions, ...section }: SectionProps & { actions?: Action[] }) {
  const { items } = await getGlobal<{ items: Crane[] }>('cranes')
  const rows: [string, (c: Crane) => string][] = [
    ['Sarcină maximă', (c) => `${ro(c.near.load)} t la raza de ${c.near.radius} m`],
    ['Sarcină la raza maximă', (c) => `${ro(c.far.load)} t la raza de ${c.far.radius} m`],
    ['Lungime braț', (c) => `${c.boom} m`],
    ['Gabarit, L x l x h', (c) => c.size],
  ]
  return (
    <Section {...section}>
      <table className="compare">
        <thead>
          <tr>
            <td />
            {items.map((c) => (
              <th key={c.id} scope="col">
                <Picture media={c.image} />
                <Link href={`/utilaje#${c.id}`}>{c.name}</Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {items.map((c) => (
                <td key={c.id}>{joined(value(c))}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Buttons actions={actions} />
    </Section>
  )
}
