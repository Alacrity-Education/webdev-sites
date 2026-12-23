import React from 'react'
import { joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { text: string; items?: string[]; note?: string }

/** The three ways to ask for an offer, each as one card; on the contact page also what to write. */
export async function Offer({ text, items, note, ...section }: Props) {
  const c = await getGlobal<Contact>('contact')
  const cards = [
    { title: 'Telefon', text: c.sales.label, ...c.sales.phones[0]! },
    { title: 'WhatsApp', text: 'Mesaj scris', ...c.whatsapp },
    { title: 'E-mail', text: c.sales.label, label: c.sales.email, href: c.sales.mail },
  ]
  return (
    <Section {...section}>
      <p>{joined(text)}</p>
      {items && (
        <ul className="bullets">
          {items.map((i) => (
            <li key={i}>{joined(i)}</li>
          ))}
        </ul>
      )}
      <ul className="cards">
        {cards.map((k) => (
          <li key={k.title}>
            <a className="card" href={k.href}>
              <h3>{k.title}</h3>
              <span>{k.text}</span>
              <strong>{k.label}</strong>
            </a>
          </li>
        ))}
      </ul>
      {note && <p className="note">{joined(note)}</p>}
    </Section>
  )
}
