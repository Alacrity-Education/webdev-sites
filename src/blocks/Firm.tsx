import React from 'react'
import { A, Md } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getFirm } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** `full` adds the registration numbers, for the contact page. */
export const Contact: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const { address, email, legal, register, taxId } = await getFirm()
  const facts: [string, React.ReactNode][] = [
    ['Telefon', <Phones key="t" />],
    [
      'E-mail',
      <a href={`mailto:${email}`} key="e">
        {email}
      </a>,
    ],
    [
      'Adresă',
      <React.Fragment key="a">
        <address>
          <Md>{address.street}</Md>, {address.town}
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

export const People: React.FC<SectionProps & { items: { name: string; role: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="people">
      {items.map(({ name, role }) => (
        <li key={name}>
          <h3>{name}</h3>
          <p>{role}</p>
        </li>
      ))}
    </ul>
  </Section>
)

type Event = { date: string; label: string; text?: string }

export const Timeline: React.FC<SectionProps & { items: Event[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="timeline">
      {items.map(({ date, label, text }) => (
        <li key={date}>
          <p className="when">{date}</p>
          <h3>{label}</h3>
          {text && (
            <p>
              <Md>{text}</Md>
            </p>
          )}
        </li>
      ))}
    </ol>
  </Section>
)

type Quote = { quote: string; name: string; role?: string }

export const Testimonials: React.FC<SectionProps & { groups: { label: string; items: Quote[] }[] }> = ({ groups, ...section }) => (
  <Section {...section} wide>
    <div className="quotes">
      {groups.map(({ label, items }) => (
        <div key={label}>
          <h3>{label}</h3>
          {items.map(({ quote, name, role }) => (
            <figure key={name}>
              <blockquote>
                <Md>{`„${quote}”`}</Md>
              </blockquote>
              <figcaption>
                <strong>{name}</strong>
                {role && <span>{role}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      ))}
    </div>
  </Section>
)
