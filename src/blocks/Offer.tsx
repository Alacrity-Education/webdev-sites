import React from 'react'
import { joined, List } from '@/components/Md'
import { getContact } from '@/data/site'
import { Section, type SectionProps } from './Section'

type Item = { title: string; ask: string[]; subject: string; lines: string[] }

/** What to write for each product group, with an e-mail already started. */
export async function Offer({ items, ...section }: SectionProps & { items: Item[] }) {
  const { email } = await getContact()
  const mail = (i: Item) =>
    `mailto:${email}?subject=${encodeURIComponent(i.subject)}&body=${encodeURIComponent(
      ['Bună ziua,', '', 'Vă rog să îmi trimiteți o ofertă pentru:', ...i.lines.map((l) => `${l}: `), '', 'Firma: ', 'Telefon: ', ''].join('\n'),
    )}`
  return (
    <Section {...section}>
      <ul className="offer">
        {items.map((i) => (
          <li key={i.title}>
            <h3>{joined(i.title)}</h3>
            <List items={i.ask} />
            <a className="btn btn-line" href={mail(i)}>
              Scrieți e-mail<span className="sr"> pentru {i.title.toLowerCase()}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
