import React from 'react'
import { joined, List } from '@/components/Md'
import { getContact } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** What to send for an offer. The e-mail opens with these points already written, ready to fill in. */
export async function Order({ list, subject, body, ...section }: SectionProps & { list: string[]; subject: string; body: string[] }) {
  const { email, phones } = await getContact()
  const mail = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.join('\r\n'))}`
  return (
    <Section {...section}>
      <div className="prose">
        <List items={list} />
        <p className="actions">
          <a className="btn" href={mail}>
            Scrieți un e-mail
          </a>
          {phones.map((t) => (
            <a className="btn btn-line" href={t.href} key={t.href}>
              {joined(t.label)}
            </a>
          ))}
        </p>
      </div>
    </Section>
  )
}
