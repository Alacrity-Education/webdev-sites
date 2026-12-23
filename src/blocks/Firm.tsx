import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { getFirm } from '@/data/site'
import { T } from '@/i18n'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** Short statements, each with its title. */
export const Points: React.FC<SectionProps & { items: { label: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="statements">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{joined(i.label)}</dt>
          <dd>
            <Md lang={section.lang}>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

/** `full` adds the fax and registration numbers, for the contact page. */
export const Contact: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const firm = await getFirm()
  const { lang } = section
  const t = T[lang]
  return (
    <Section {...section}>
      <dl className="contact">
        <div>
          <dt>{t.phone}</dt>
          <dd>
            <a className="big" href={tel(firm.phone)}>
              {firm.phone}
            </a>
            {full && (
              <span className="nowrap">
                {t.fax}: {firm.fax}
              </span>
            )}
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
            <A href={firm.map} lang={lang}>
              {t.map}
            </A>
          </dd>
        </div>
        {full && (
          <div>
            <dt>{firm.legal}</dt>
            <dd>
              <span>
                {t.taxId}: {firm.taxId}
              </span>
              <span>
                {t.register}: {firm.register}
              </span>
            </dd>
          </div>
        )}
      </dl>
    </Section>
  )
}

/** Links with one line about each: newsletters, files. */
export const Links: React.FC<SectionProps & { items: { label: string; href?: string; text?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="links">
      {items.map((i) => (
        <li key={i.label}>
          {i.href ? (
            <A href={i.href} lang={section.lang}>
              {joined(i.label)}
            </A>
          ) : (
            <strong>{joined(i.label)}</strong>
          )}
          {i.text && <span>{joined(i.text)}</span>}
        </li>
      ))}
    </ul>
  </Section>
)
