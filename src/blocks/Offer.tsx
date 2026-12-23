import React from 'react'
import { A, joined } from '@/components/Md'
import { getFirm } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Body, Section, type SectionProps } from './Section'

const MAIL = `?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(
  [
    'Nume:',
    'Telefon:',
    'Tipul activității:',
    'Număr de angajați:',
    'Număr de facturi pe lună:',
  ].join('\r\n'),
)}`

/** What to tell the firm, beside the ways to reach it. */
export const Offer: React.FC<SectionProps & { items: string[]; full?: boolean }> = async ({
  items,
  full,
  tone,
  id,
  title,
  text,
}) => {
  const firm = await getFirm()
  const { address } = firm
  return (
    <Section id={id} tone={tone}>
      <div className="offer">
        <Body text={text} title={title}>
          <ul className="points">
            {items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </Body>
        <div className="reach">
          <a className="big-phone" href={tel(firm.phone)}>
            {firm.phone}
          </a>
          <p>
            <a href={`mailto:${firm.email}${MAIL}`}>{firm.email}</a>
          </p>
          <address>
            {full && <strong>{firm.legal}</strong>}
            {joined(address.street)}
            <br />
            {address.town}
          </address>
          <ul>
            {full && (
              <li>
                <A
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.map)}`}
                >
                  Caută adresa pe hartă
                </A>
              </li>
            )}
            <li>
              <A href={firm.meeting}>Programează o discuție telefonică gratuită de {joined('15 minute')}</A>
            </li>
            <li>
              <A href={firm.form}>Formular pentru ofertă</A>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  )
}
