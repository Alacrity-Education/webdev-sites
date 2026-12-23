import React from 'react'
import { A, joined } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getFirm } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** Phone, address and what the firm still has to supply. */
export const Contact: React.FC<SectionProps> = async (section) => {
  const { address, legal } = await getFirm()
  const facts: [string, React.ReactNode][] = [
    ['Telefon și fax', <Phones key="t" />],
    [
      'Adresă',
      <React.Fragment key="a">
        <address>{joined(`${address.street}, ${address.town}`)}</address>
        <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address.street}, ${address.town}`)}`}>
          Caută adresa pe hartă
        </A>
      </React.Fragment>,
    ],
    [
      'E-mail',
      <p className="placeholder" key="m">
        <strong>De completat:</strong> adresa de e-mail
      </p>,
    ],
    ['Denumire', legal],
  ]
  return (
    <Section {...section}>
      <dl className="facts">
        {facts.map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
