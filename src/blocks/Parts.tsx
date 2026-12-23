import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { getFirm } from '@/data/site'
import { T } from '@/i18n'
import type { Media } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

type Row = { label: string; text: string }

const Rows: React.FC<{ rows: [string, React.ReactNode][] }> = ({ rows }) => (
  <dl className="facts">
    {rows.map(([label, value]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
)

/** Pairs of a name and its value. */
export const Facts: React.FC<SectionProps & { items: Row[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <Rows rows={items.map((i) => [i.label, <Md key="v" lang={section.lang}>{i.text}</Md>])} />
  </Section>
)

/** The application file: a numbered list, with the photo and the answer time beside it. */
export const Documents: React.FC<SectionProps & { items: string[]; note: string; photo?: Media; photoAlt?: string }> = ({ items, note, photo, photoAlt, ...section }) => (
  <Section {...section}>
    <div className={photo ? 'documents with-photo' : 'documents'}>
      <ol>
        {items.map((i) => (
          <li key={i}>
            <span>
              <Md lang={section.lang}>{i}</Md>
            </span>
          </li>
        ))}
      </ol>
      <div className="stack">
        {photo && <img alt={photoAlt ?? photo.alt} height={photo.height} src={photo.url} width={photo.width} />}
        <p className="note">
          <Md lang={section.lang}>{note}</Md>
        </p>
      </div>
    </div>
  </Section>
)

export const Points: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="points">
      {items.map((i) => (
        <li key={i}>
          <Md lang={section.lang}>{i}</Md>
        </li>
      ))}
    </ul>
  </Section>
)

/** Two dates on the road from the parent company to the Romanian one. */
export const Years: React.FC<SectionProps & { items: { year: string; title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="years">
      {items.map((i) => (
        <li key={i.year}>
          <p className="year">{joined(i.year)}</p>
          <h3>{joined(i.title)}</h3>
          <p>
            <Md lang={section.lang}>{i.text}</Md>
          </p>
        </li>
      ))}
    </ol>
  </Section>
)

type Partner = { name: string; role?: string; address: string; phone?: string; href: string; site: string; logo: Media }

export const Partners: React.FC<SectionProps & { items: Partner[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="partners">
      {items.map((p) => (
        <li key={p.name}>
          <div className="partner-logo">
            <img alt="" height={p.logo.height} src={p.logo.url} width={p.logo.width} />
          </div>
          <h2>{p.name}</h2>
          {p.role && <p className="role">{p.role}</p>}
          <address>{joined(p.address)}</address>
          {p.phone && (
            <p>
              {T[section.lang].phone}:{' '}
              <a className="nowrap" href={tel(p.phone)}>
                {p.phone}
              </a>
            </p>
          )}
          <p className="site">
            <A href={p.href} lang={section.lang}>
              {p.site}
            </A>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Phone, e-mail and address; `full` adds the fax and the registration numbers, for the contact page. */
export const Contact: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const firm = await getFirm()
  const { lang } = section
  const t = T[lang]
  return (
    <Section {...section}>
      <Rows
        rows={[
          [
            t.phone,
            <a className="nowrap big" href={tel(firm.phone)} key="v">
              {firm.phone}
            </a>,
          ],
          ...(full ? ([[t.fax, <span className="nowrap" key="v">{firm.fax}</span>]] as [string, React.ReactNode][]) : []),
          [
            t.email,
            <a href={`mailto:${firm.email}`} key="v">
              {firm.email}
            </a>,
          ],
          [
            t.address,
            <React.Fragment key="v">
              <address>{joined(firm.address[lang])}</address>
              <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(firm.mapQuery)}`} lang={lang}>
                {t.map}
              </A>
            </React.Fragment>,
          ],
        ]}
      />
    </Section>
  )
}

/** The persons the firm names on its own contact page. */
export const People: React.FC<SectionProps & { items: { name: string; role: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <Rows rows={items.map((p) => [p.role, p.name])} />
  </Section>
)

/** Registration numbers and bank accounts. */
export const Company: React.FC<SectionProps & { items: Row[] }> = async ({ items, ...section }) => {
  const firm = await getFirm()
  const t = T[section.lang]
  return (
    <Section {...section}>
      <Rows rows={[[t.taxId, firm.taxId], [t.register, firm.register], ...items.map((i): [string, React.ReactNode] => [i.label, i.text])]} />
    </Section>
  )
}
