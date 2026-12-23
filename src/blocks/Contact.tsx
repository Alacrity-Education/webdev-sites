import React from 'react'
import { joined, Md } from '@/components/Md'
import { getCompany } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section } from './Section'

/** Front page, last section: the number in large type, the other ways to write, and what is still missing. */
export const Contact: React.FC<{ id?: string; title: string; text: string[] }> = async ({ id, title, text }) => {
  const { contact, city, missing } = await getCompany()
  return (
    <Section id={id}>
      <div className="split split-top">
        <div className="stack">
          <h2>{title}</h2>
          {text.map((p) => (
            <p key={p}>
              <Md>{p}</Md>
            </p>
          ))}
          <p className="number">
            <a href={tel(contact.phone)}>{contact.phone}</a>
          </p>
        </div>
        <dl className="facts">
          <div>
            <dt>E-mail</dt>
            <dd>
              {contact.emails.map((e) => (
                <a className="phone" href={`mailto:${e}`} key={e}>
                  {e}
                </a>
              ))}
            </dd>
          </div>
          <div>
            <dt>Fax</dt>
            <dd>{contact.fax}</dd>
          </div>
          <div>
            <dt>Oraș</dt>
            <dd>{city}</dd>
          </div>
          {missing.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>
                <span className="gap">De completat: {joined(m.text)}</span>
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
