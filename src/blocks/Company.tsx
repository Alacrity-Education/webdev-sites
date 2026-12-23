import React from 'react'
import { joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** The company's registration data, for invoices and contracts. */
export async function Company(section: SectionProps) {
  const c = await getGlobal<Contact>('contact')
  const rows = [
    ['Denumire', c.name],
    ['CUI', c.cui],
    ['Nr. Reg. Com.', c.register],
    ['Sediu', c.address.join(', ')],
  ]
  return (
    <Section {...section}>
      <dl className="company">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{joined(v!)}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
