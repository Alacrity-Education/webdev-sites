import React from 'react'
import { A, Phone } from '@/components/Md'
import { getCompany } from '@/data/site'
import { type Lang, UI } from '@/i18n'
import type { Action } from '@/types'
import { joined } from '@/utilities/text'
import { Section, type SectionProps } from './Section'

const Details: React.FC<{ lang: Lang; className: string; map?: string }> = async ({ lang, className, map }) => {
  const { contact } = await getCompany(lang)
  const ui = UI[lang]
  return (
    <dl className={className}>
      <div>
        <dt>{ui.phone}</dt>
        <dd>
          <Phone>{contact.phone}</Phone>
        </dd>
      </div>
      <div>
        <dt>{ui.email}</dt>
        <dd>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </dd>
      </div>
      <div>
        <dt>{ui.address}</dt>
        <dd>
          {contact.address.map((l) => (
            <span className="line" key={l}>
              {joined(l)}
            </span>
          ))}
          {map && (
            <span className="line">
              <A href={contact.map} lang={lang}>
                {map}
              </A>
            </span>
          )}
        </dd>
      </div>
    </dl>
  )
}

/** Front page: phone, e-mail and address right under the first screen. */
export const ContactStrip: React.FC<{ lang: Lang }> = ({ lang }) => (
  <section aria-label={UI[lang].contact} className="strip">
    <div className="wrap">
      <Details className="strip-list" lang={lang} />
    </div>
  </section>
)

export const ContactFacts: React.FC<SectionProps & { map: string; actions?: Action[] }> = ({ map, ...section }) => (
  <Section {...section}>
    <Details className="facts" lang={section.lang} map={map} />
  </Section>
)
