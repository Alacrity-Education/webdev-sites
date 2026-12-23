import React from 'react'
import { Gap, joined, Paragraphs } from '@/components/Md'
import { getCompany } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** Every number in large type; beside them the fax, the area and what is still missing. */
export const Contact: React.FC<SectionProps> = async ({ id, title, text, tone }) => {
  const { contact, area, missing } = await getCompany()
  return (
    <Section id={id} tone={tone}>
      <div className="split split-top">
        <div className="stack">
          {title ? <h2>{title}</h2> : <h2 className="sr">Telefoane</h2>}
          <Paragraphs text={text} />
          <p className="urgent">
            În caz de urgență, sunați la <a href="tel:112">112</a>.
          </p>
          <ul className="numbers">
            {contact.phones.map((p) => (
              <li key={p}>
                <a href={tel(p)}>{p}</a>
              </li>
            ))}
          </ul>
        </div>
        <dl className="facts">
          <div>
            <dt>Zonă</dt>
            <dd>{area}</dd>
          </div>
          <div>
            <dt>Fax</dt>
            <dd>{contact.fax}</dd>
          </div>
          {missing.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>
                <Gap>{m.text}</Gap>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

/** The end of every inner page: which number to call. */
export const Call: React.FC<{ title: string; text: string }> = async ({ title, text }) => {
  const { contact } = await getCompany()
  return (
    <section className="call">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{joined(text)}</p>
        </div>
        <p className="number">
          <a href={tel(contact.phone)}>{contact.phone}</a>
        </p>
      </div>
    </section>
  )
}
