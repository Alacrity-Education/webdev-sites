import React from 'react'
import { FactList } from '@/components/FactList'
import { Buttons } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact as ContactData } from '@/types'
import { Section, type SectionProps } from './Section'

/** Address, phones and e-mail in short, for the end of the home page. */
export async function Contact(section: SectionProps) {
  const c = await getGlobal<ContactData>('contact')
  return (
    <Section {...section}>
      <FactList
        items={[
          { label: 'Adresă', value: c.address },
          { label: 'Telefon', value: `[${c.phone}](${c.phoneHref})` },
          { label: 'Mobil', value: c.mobiles.map((m) => `[${m.label}](${m.href})`).join('\n') },
          { label: 'Comenzi', value: `[${c.orders}](mailto:${c.orders})` },
        ]}
      />
      <Buttons actions={[{ label: 'Toate datele de contact', href: '/contact' }]} />
    </Section>
  )
}
