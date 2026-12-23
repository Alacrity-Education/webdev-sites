import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { getFirm } from '@/data/site'
import { T } from '@/i18n'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

type Row = { label: string; text: string }

/** Pairs of a name and its value. */
export const Facts: React.FC<SectionProps & { items: Row[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{i.label}</dt>
          <dd>
            <Md lang={section.lang}>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

/** `full` adds the registration numbers, for the contact page. */
export const Contact: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const firm = await getFirm()
  const { lang } = section
  const t = T[lang]
  return (
    <Section {...section}>
      <dl className="facts">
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
            <a href={`mailto:${firm.email}`}>{firm.email}</a>
          </dd>
        </div>
        <div>
          <dt>{t.address}</dt>
          <dd>
            <address>{joined(firm.address[lang])}</address>
            <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(firm.mapQuery)}`} lang={lang}>
              {t.map}
            </A>
          </dd>
        </div>
        {full &&
          ([
            [t.legal, firm.legal],
            [t.register, firm.register],
            [t.taxId, firm.taxId],
            [t.capital, firm.capital[lang]],
          ] as const).map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{joined(value)}</dd>
            </div>
          ))}
      </dl>
    </Section>
  )
}

/** The contact persons the firm names on its own site. */
export const People: React.FC<SectionProps & { items: { name: string; roles: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="people">
      {items.map((p) => (
        <li key={p.name}>
          <h3>{p.name}</h3>
          <ul>
            {p.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </Section>
)

/** Links with one line about each: documents, institutions. */
export const Links: React.FC<SectionProps & { items: { label: string; href: string; text?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="links">
      {items.map((i) => (
        <li key={i.href + i.label}>
          <A href={i.href} lang={section.lang}>
            {joined(i.label)}
          </A>
          {i.text && <span>{joined(i.text)}</span>}
        </li>
      ))}
    </ul>
  </Section>
)
