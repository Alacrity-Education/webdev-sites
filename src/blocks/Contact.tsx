import React from 'react'
import { A, joined } from '@/components/Md'
import { getFirm } from '@/data/site'
import { quote, T } from '@/i18n'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** The office and the laboratory, each with its address and numbers. */
export const Places: React.FC<SectionProps> = async (section) => {
  const { places } = await getFirm()
  const { lang } = section
  const t = T[lang]
  return (
    <Section {...section}>
      <div className="places">
        {places.map((p) => (
          <div key={p.key}>
            <h3>{p.title[lang]}</h3>
            <address>{joined(p.address[lang])}</address>
            <p>
              <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.mapQuery)}`} lang={lang}>
                {t.map}
              </A>
            </p>
            <ul className="phones">
              {p.phones.map((n) => (
                <li key={n.number}>
                  <span>{n.label[lang]}</span>
                  <a href={tel(n.number)}>{n.number}</a>
                </li>
              ))}
              <li>
                <span>{t.email}</span>
                <a href={`mailto:${p.email}`}>{p.email}</a>
              </li>
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

/** A request for a quote: the prepared e-mail and the main number. */
export const Quote: React.FC<SectionProps> = async (section) => {
  const { email, phone } = await getFirm()
  const { lang } = section
  const t = T[lang]
  return (
    <Section
      {...section}
      actions={[
        { label: t.quote, href: quote(lang, email) },
        { label: `${t.call} ${phone}`, href: tel(phone) },
      ]}
    />
  )
}
