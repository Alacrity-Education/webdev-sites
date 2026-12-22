import Link from 'next/link'
import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { getMembers } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Home page: the associations by what they represent, then the companies by name. */
export async function Sectors({ companies, actions, ...section }: SectionProps & { companies: string; actions?: Action[] }) {
  const [assoc, firms] = await Promise.all([getMembers('asociatie'), getMembers('companie')])
  return (
    <Section {...section}>
      <ul className="sectors">
        {[...assoc]
          .sort((a, b) => a.sector.localeCompare(b.sector, 'ro'))
          .map((m) => (
            <li key={m.id}>
              <Link href={`/membri#membru-${m.id}`}>
                <strong>{joined(m.sector)}</strong>
                <span>{joined(m.name)}</span>
              </Link>
            </li>
          ))}
      </ul>
      <div className="firms">
        <h3>{companies}</h3>
        <ul>
          {firms.map((m) => (
            <li key={m.id}>{m.key}</li>
          ))}
        </ul>
      </div>
      <Buttons actions={actions} />
    </Section>
  )
}
