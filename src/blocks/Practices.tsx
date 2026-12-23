import Link from 'next/link'
import React from 'react'
import { Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Practices } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** The medical practices from practices.json. `short`: only their names, each a link to its place on the page `href`. */
export const PracticesBlock: React.FC<SectionProps & { short?: boolean; href?: string }> = async ({ short, href = '', ...section }) => {
  const { items = [] } = await getGlobal<Practices>('practices')
  if (short)
    return (
      <Section {...section}>
        <ul className="groups">
          {items.map((p) => (
            <li key={p.id}>
              <Link href={`${href}#${p.id}`}>{p.title}</Link>
            </li>
          ))}
        </ul>
      </Section>
    )
  return (
    <Section {...section}>
      <ul className="practices">
        {items.map((p) => (
          <li className="card" id={p.id} key={p.id}>
            <h2>{p.title}</h2>
            {p.people?.map((x) => (
              <p key={x.name}>
                <strong>{x.name}</strong>
                {x.role && <span className="line">{x.role}</span>}
              </p>
            ))}
            {p.time && (
              <p>
                Program: <strong>{p.time}</strong>
              </p>
            )}
            {p.note && (
              <p>
                <Md>{p.note}</Md>
              </p>
            )}
            {p.phone && (
              <p className="big">
                <a href={tel(p.phone)}>{p.phone}</a>
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}
