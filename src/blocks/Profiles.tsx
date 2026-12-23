import React from 'react'
import { Buttons } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, Profile } from '@/types'
import { Section, type SectionProps } from './Section'

type File = { items: Profile[] }

/** Every profile with its tests. Each has its own address, #id. */
export const Profiles: React.FC<SectionProps> = async (section) => {
  const { items } = await getGlobal<File>('profiles')
  return (
    <Section {...section}>
      <ul className="profiles">
        {items.map((p) => (
          <li className="card" id={p.id} key={p.id}>
            <h2>{p.name}</h2>
            <ul className="dots">
              {p.tests.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** Front page: only the names, each a link to its profile. */
export const ProfilesTeaser: React.FC<SectionProps & { href: string; actions?: Action[] }> = async ({ href, actions, ...section }) => {
  const { items } = await getGlobal<File>('profiles')
  return (
    <Section {...section}>
      <ul className="names">
        {items.map((p) => (
          <li key={p.id}>
            <a href={`${href}#${p.id}`}>{p.name}</a>
          </li>
        ))}
      </ul>
      <div className="after">
        <Buttons actions={actions} />
      </div>
    </Section>
  )
}
