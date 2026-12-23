import React from 'react'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, Lang } from '@/types'
import { Section, type SectionProps } from './Section'

type Client = { name: string; place?: string; placeEn?: string; main?: boolean }

/** Clients by name and town. `short` keeps the ones marked `main`. */
export async function Clients({ short, more, lang, ...section }: SectionProps & { short?: boolean; more?: Action; lang: Lang }) {
  const clients = (await getGlobal<{ list: Client[] }>('clients')).list.filter((c) => !short || c.main)
  return (
    <Section {...section}>
      <ul className="clients">
        {clients.map((c) => (
          <li key={c.name}>
            <strong>{c.name}</strong>
            {c.place && <span>{(lang === 'en' && c.placeEn) || c.place}</span>}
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
