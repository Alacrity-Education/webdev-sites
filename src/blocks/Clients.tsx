import React from 'react'
import { joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Portfolio } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { kind?: string; names?: string[]; more: string }

/** Part of the portfolio: the clients of one kind of system, or the ones named. */
export async function Clients({ kind, names, more, ...section }: Props) {
  const { clients } = await getGlobal<Portfolio>('portfolio')
  const shown = names ? names.map((n) => clients.find((c) => c.name === n)!) : clients.filter((c) => c.kinds.includes(kind!)).slice(0, 12)
  return (
    <Section {...section}>
      <div>
        <ul className={names ? 'clients clients-full' : 'clients'}>
          {shown.map((c) => (
            <li key={c.name}>
              <strong>{joined(c.name)}</strong>
              {names && <span>{joined(c.systems)}</span>}
            </li>
          ))}
        </ul>
        <p className="more">
          <Md>{more}</Md>
        </p>
      </div>
    </Section>
  )
}
