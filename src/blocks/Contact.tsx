import React from 'react'
import { Buttons } from '@/components/Md'
import { FactList } from '@/components/FactList'
import { getBar } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Address and numbers of the bar, from bar.json. */
export async function Contact({ actions, ...section }: SectionProps & { actions?: Action[] }) {
  const c = (await getBar()).contact
  return (
    <Section {...section}>
      <FactList
        items={[
          { label: 'Telefon și fax', value: `[${c.phone}](${c.phoneHref})` },
          { label: 'E-mail', value: `[${c.email}](mailto:${c.email})` },
          { label: 'Adresă', value: `${c.address}\n[Caută adresa pe hartă](${c.map})` },
          { label: 'Program', value: '**De completat:** zilele și orele de lucru cu publicul. Site-ul oficial nu le publică.' },
        ]}
      />
      <Buttons actions={actions} />
    </Section>
  )
}
