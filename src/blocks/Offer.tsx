import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, Contact } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { text: string; items: string[]; note: string; form: Action }

/** What to write when asking for an offer; the button opens an e-mail with the same headings. */
export async function Offer({ text, items, note, form, ...section }: Props) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <div className="offer">
        <div>
          <p>{joined(text)}</p>
          <ul className="bullets">
            {items.map((i) => (
              <li key={i}>{joined(i)}</li>
            ))}
          </ul>
        </div>
        <div>
          <Buttons actions={[{ label: 'Scrieți e-mailul', href: c.mail }, form]} />
          <p className="note">{joined(note)}</p>
        </div>
      </div>
    </Section>
  )
}
