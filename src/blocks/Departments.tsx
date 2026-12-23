import React from 'react'
import { Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact, Dept } from '@/types'
import { Section, type SectionProps } from './Section'

/** The sales contacts, one column per material. */
export async function Departments(section: SectionProps) {
  const { departments } = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <ul className="departments">
        {(Object.keys(departments) as Dept[]).map((k) => {
          const d = departments[k]
          return (
            <li key={k}>
              <h3>{d.title}</h3>
              <p>
                <Md>{`[${d.phone}](${d.phoneHref})`}</Md>
              </p>
              {d.emails.map((e) => (
                <p key={e}>
                  <Md>{`[${e}](mailto:${e})`}</Md>
                </p>
              ))}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
