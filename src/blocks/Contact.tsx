import React from 'react'
import { A } from '@/components/Md'
import { getFirm } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** `full` adds the registration numbers, for the contact page. */
export const Contact: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const { address, email, legal, phone, register, taxId } = await getFirm()
  const facts: [string, React.ReactNode][] = [
    [
      'Telefon',
      <a className="big nb" href={tel(phone)} key="t">
        {phone}
      </a>,
    ],
    [
      'E-mail',
      <a className="big" href={`mailto:${email}`} key="e">
        {email}
      </a>,
    ],
    [
      'Adresă',
      <React.Fragment key="a">
        <address>
          {address.street}, {address.town}
        </address>
        <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address.street}, ${address.town}`)}`}>
          Caută adresa pe hartă
        </A>
      </React.Fragment>,
    ],
  ]
  if (full) facts.push(['Denumire', legal], ['CIF', taxId], ['Nr. Reg. Com.', register])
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
