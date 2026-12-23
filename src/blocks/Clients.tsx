import React from 'react'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, Lang } from '@/types'
import { Section, type SectionProps } from './Section'

type Client = { name: string; en?: string; ro?: string }
type Data = { short: Client[]; owners: Client[]; offshore: Client[] }

/** Names from content/globals/clients.json, with the city or country where the company gives one. */
export async function Clients({ group, more, lang, ...section }: SectionProps & { group: keyof Data; more?: Action; lang: Lang }) {
  const clients = (await getGlobal<Data>('clients'))[group]
  return (
    <Section {...section}>
      <ul className={`clients clients-${group}`}>
        {clients.map((c) => (
          <li key={c.name}>
            <strong>{joined(c.name)}</strong>
            {c[lang] && <span>{c[lang]}</span>}
          </li>
        ))}
      </ul>
      {more && (
        <p>
          <A className="more" href={more.href}>
            {more.label}
          </A>
        </p>
      )}
    </Section>
  )
}
