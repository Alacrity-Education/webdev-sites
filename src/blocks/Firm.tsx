import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { getFirm } from '@/data/site'
import { T } from '@/i18n'
import type { Media } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** Pairs of a name and its value. */
export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[] }> = ({ items, ...section }) => (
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

/** The three numbers by role, with the e-mail address; `full` adds the fax and the postal address. */
export const Contact: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const firm = await getFirm()
  const { lang } = section
  const t = T[lang]
  return (
    <Section {...section}>
      <ul className="phones">
        {firm.phones.map((p) => (
          <li key={p.number}>
            <span>{p.role[lang]}</span>
            <a className="nowrap" href={tel(p.number)}>
              {p.number}
            </a>
          </li>
        ))}
      </ul>
      <dl className="facts">
        <div>
          <dt>{t.email}</dt>
          <dd>
            <a href={`mailto:${firm.email}`}>{firm.email}</a>
          </dd>
        </div>
        {full && (
          <div>
            <dt>{t.fax}</dt>
            <dd className="nowrap">{firm.fax}</dd>
          </div>
        )}
        <div>
          <dt>{t.address}</dt>
          <dd>
            <address>{joined(firm.address[lang])}</address>
            {full && (
              <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(firm.mapQuery)}`} lang={lang}>
                {t.map}
              </A>
            )}
          </dd>
        </div>
      </dl>
    </Section>
  )
}

/** Plain names in a row: the clients. */
export const Names: React.FC<SectionProps & { items: { name: string; place: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {items.map((i) => (
        <li key={i.name}>
          <strong>{i.name}</strong> {i.place}
        </li>
      ))}
    </ul>
  </Section>
)

/** A scanned document, whole, beside what it says. The picture opens the enlarged original. */
export const Document: React.FC<SectionProps & { items: { label: string; text: string }[]; scan: Media }> = ({ items, scan, ...section }) => {
  const { lang, id, title, text, tone } = section
  return (
    <section className={tone ? `band ${tone}` : 'band'} id={id}>
      <div className="wrap document">
        <a className="scan" href={scan.url}>
          <img alt={lang === 'en' ? scan.altEn : scan.alt} height={scan.height} loading="lazy" src={scan.url} width={scan.width} />
          <span>{T[lang].enlarge}</span>
        </a>
        <div className="flow">
          <h2>{joined(title!)}</h2>
          {text?.map((p, i) => (
            <p className="prose-width" key={i}>
              <Md lang={lang}>{p}</Md>
            </p>
          ))}
          <dl className="facts">
            {items.map((i) => (
              <div key={i.label}>
                <dt>{i.label}</dt>
                <dd>
                  <Md lang={lang}>{i.text}</Md>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
