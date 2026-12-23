import React from 'react'
import { A, Md } from '@/components/Md'
import { Missing } from '@/components/Missing'
import { Email, Phones } from '@/components/Phones'
import { getFirm } from '@/data/site'
import { Section, type SectionProps } from './Section'

const Rows: React.FC<{ rows: [string, React.ReactNode][] }> = ({ rows }) => (
  <dl className="facts">
    {rows.map(([name, value]) => (
      <div key={name}>
        <dt>{name}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
)

const MapLink: React.FC = async () => {
  const { address } = await getFirm()
  // The flat number confuses the map's search.
  const place = `${address.street.split(',')[0]}, ${address.town}`
  return <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`}>Caută adresa pe hartă</A>
}

type Fact = { label: string; value?: string; missing?: string }

export const Facts: React.FC<SectionProps & { items: Fact[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <Rows rows={items.map(({ label, value, missing }) => [label, value ? <Md key={label}>{value}</Md> : <Missing key={label}>{missing!}</Missing>])} />
  </Section>
)

/** The address in large type. */
export const Address: React.FC<SectionProps> = async (section) => {
  const { address } = await getFirm()
  return (
    <Section {...section}>
      <address className="address">
        <Md>{address.street}</Md>
        <br />
        <Md>{address.town}</Md>
      </address>
      <p>
        <MapLink />
      </p>
    </Section>
  )
}

export const Contact: React.FC<SectionProps> = async (section) => {
  const { address, hours, legal, missing, register, taxId } = await getFirm()
  return (
    <Section {...section}>
      <Rows
        rows={[
          [
            'Adresă',
            <React.Fragment key="a">
              <address>
                <Md>{address.street}</Md>, <Md>{address.town}</Md>
              </address>
              <MapLink />
            </React.Fragment>,
          ],
          ['Telefon', <Phones key="t" />],
          ['E-mail', <Email key="e" />],
          ['Program', hours ?? <Missing key="h">{missing.hours}</Missing>],
          ['Denumire', legal],
          ['Date fiscale', taxId ? [taxId, register].filter(Boolean).join(', ') : <Missing key="c">{missing.taxId}</Missing>],
        ]}
      />
    </Section>
  )
}
