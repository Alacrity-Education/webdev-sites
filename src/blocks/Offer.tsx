import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** What to write when asking for an offer; the button opens an e-mail with the same headings. */
export async function Offer({ items, ...section }: SectionProps & { items: string[] }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <ul className="list bullets">
        {items.map((i) => (
          <li key={i}>{joined(i)}</li>
        ))}
      </ul>
      <Buttons actions={[{ label: 'Scrieți e-mailul', href: c.mail }]} />
    </Section>
  )
}
