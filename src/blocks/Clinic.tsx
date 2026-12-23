import React from 'react'
import { A } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getClinic } from '@/data/site'
import { Section, type SectionProps } from './Section'

const Address: React.FC = async () => {
  const { address } = await getClinic()
  return (
    <>
      <address>
        {address.street},
        <br />
        {address.corner}
        <br />
        {address.town}
      </address>
      <A href={address.map}>Căutați adresa pe hartă</A>
    </>
  )
}

const Hours: React.FC = async () => {
  const { hours } = await getClinic()
  return (
    <>
      <p>
        {hours.days}: <strong className="nowrap">{hours.time}</strong>
      </p>
      <p>Sunați înainte de a veni.</p>
    </>
  )
}

/** Phones, hours and address side by side, on the front page. */
export const Visit: React.FC<SectionProps> = (section) => (
  <Section {...section} wide>
    <div className="visit">
      <div>
        <h3>Telefon</h3>
        <Phones />
      </div>
      <div>
        <h3>Program</h3>
        <Hours />
      </div>
      <div>
        <h3>Adresă</h3>
        <Address />
      </div>
    </div>
  </Section>
)

export const Contact: React.FC = async () => {
  const { email, facebook } = await getClinic()
  const rows: [string, React.ReactNode][] = [
    ['Telefon', <Phones key="t" />],
    ['E-mail', <a href={`mailto:${email}`} key="e">{email}</a>],
    ['Program', <Hours key="p" />],
    ['Adresă', <Address key="a" />],
    ['Facebook', <A href={facebook} key="f">HDC Dental București</A>],
  ]
  return (
    <Section>
      <dl className="facts">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
