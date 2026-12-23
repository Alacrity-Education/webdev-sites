import React from 'react'
import { FactList } from '@/components/FactList'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** Registration data; with addresses and contact details unless `short`. */
export async function Firm({ short, ...section }: SectionProps & { short?: boolean }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <FactList
        items={[
          { label: 'Firma', value: c.company },
          { label: 'Cod fiscal', value: c.taxId },
          { label: 'Registrul comerțului', value: c.register },
          ...(short
            ? []
            : [
                ...c.places.map((p) => ({ label: p.name, value: `${p.address}, ${p.town}` })),
                { label: 'Telefon', value: `[${c.phone}](${c.phoneHref})` },
                { label: 'E-mail', value: c.emails.map((e) => `[${e}](mailto:${e})`).join('\n') },
              ]),
        ]}
      />
    </Section>
  )
}
