import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { getFirm } from '@/data/site'
import { T } from '@/i18n'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** Pairs of a name and what belongs to it; the second may be empty. */
export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="facts">
      {items.map((i) => (
        <li key={i.label + i.text}>
          <strong>{joined(i.label)}</strong>
          {i.text && (
            <span>
              <Md lang={section.lang}>{i.text}</Md>
            </span>
          )}
        </li>
      ))}
    </ul>
  </Section>
)

/** A plain list. */
export const Points: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="points">
      {items.map((i) => (
        <li key={i}>{joined(i)}</li>
      ))}
    </ul>
  </Section>
)

/** The kinds of clients, on the dark of the logo. */
export const Clients: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section} tone="dark">
    <ul className="points clients">
      {items.map((i) => (
        <li key={i}>{joined(i)}</li>
      ))}
    </ul>
  </Section>
)

/** `full` adds the registration numbers and the account, for the contact page. */
export const Contact: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const firm = await getFirm()
  const { lang } = section
  const t = T[lang]
  return (
    <Section {...section}>
      <div className="contact">
        <dl>
          <div>
            <dt>{t.phone}</dt>
            <dd>
              <a className="nowrap big" href={tel(firm.phone)}>
                {firm.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt>{t.email}</dt>
            <dd>
              <a className="big" href={`mailto:${firm.email}`}>
                {firm.email}
              </a>
            </dd>
          </div>
          <div>
            <dt>{t.address}</dt>
            <dd>
              <address>
                {firm.address[lang].map((l) => (
                  <span key={l}>{joined(l)}</span>
                ))}
              </address>
              <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(firm.mapQuery)}`} lang={lang}>
                {t.map}
              </A>
            </dd>
          </div>
        </dl>
        {full && (
          <dl className="numbers">
            {(
              [
                [t.legal, firm.legal],
                [t.licence, firm.licence[lang]],
                [t.register, firm.register],
                [t.taxId, firm.taxId],
                [t.bank, firm.bank[lang]],
                [t.iban, firm.iban],
              ] as const
            ).map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{joined(value)}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </Section>
  )
}
