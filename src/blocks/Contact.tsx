import React from 'react'
import { Buttons } from '@/components/Md'
import { FactList } from '@/components/FactList'
import { getBar } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Address, hours and numbers of the office, from bar.json. */
export async function Contact({ actions, ...section }: SectionProps & { actions?: Action[] }) {
  const c = (await getBar()).contact
  return (
    <Section {...section}>
      <FactList
        items={[
          { label: 'Program de lucru', value: `${c.hours}\n**De completat:** zilele săptămânii. Site-ul oficial publică doar orele.` },
          { label: 'Telefon', value: `[${c.phone}](${c.phoneHref})` },
          { label: 'E-mail', value: `[${c.email}](mailto:${c.email})` },
          { label: 'Adresă', value: `${c.address}\n[Caută adresa pe hartă](${c.map})` },
          { label: 'Fax', value: c.fax },
        ]}
      />
      <Buttons actions={actions} />
    </Section>
  )
}
