import Link from 'next/link'
import React from 'react'
import { A } from '@/components/Md'
import { getGlobal, getLab } from '@/data/site'
import type { Doctors } from '@/types'
import { Section, type SectionProps, Source } from './Section'

/** Names and titles as the centre publishes them, by specialty. `of` names the list in doctors.json. */
export const DoctorsBlock: React.FC<SectionProps & { of: 'specialties' | 'investigations'; source?: boolean }> = async ({ of, source, ...section }) => {
  const [d, { checked }] = await Promise.all([getGlobal<Doctors>('doctors'), getLab()])
  const Heading = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="doctors">
        {d[of]?.map((s) => (
          <li id={s.id} key={s.id}>
            <Heading>{s.name}</Heading>
            <ul>
              {s.people.map((p) => (
                <li key={p.name}>
                  <strong>{p.name}</strong>
                  {p.role && <span>{p.role}</span>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      {source && d.source && (
        <Source>
          Lista medicilor este cea de pe <A href={d.source}>pagina oficială „Despre noi”</A>, citită la {checked}. Titlurile și procedurile apar pe fișele de prezentare ale medicilor, unde există.
        </Source>
      )}
    </Section>
  )
}

/** The specialties, each leading to its doctors. */
export const Specialties: React.FC<SectionProps & { href: string; except?: string[] }> = async ({ href, except = [], ...section }) => {
  const { specialties = [] } = await getGlobal<Doctors>('doctors')
  return (
    <Section {...section}>
      <ul className="groups">
        {specialties.filter((s) => !except.includes(s.id)).map((s) => (
          <li key={s.id}>
            <Link href={`${href}#${s.id}`}>{s.name}</Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
