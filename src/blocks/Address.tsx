import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** Address, phone and e-mail, one row each. */
export const Address = async (section: SectionProps) => {
  const c = await getContact(section.lang)
  return (
    <Section {...section}>
      <dl className="facts">
        <div>
          <dt>{c.addressLabel}</dt>
          <dd>
            {c.address.map((l) => (
              <span key={l}>{joined(l)}</span>
            ))}
            <A href={c.map.href} lang={section.lang}>
              {c.map.label}
            </A>
          </dd>
        </div>
        <div>
          <dt>{c.phoneLabel}</dt>
          <dd>
            <a href={c.phone.href}>{c.phone.label}</a>
          </dd>
        </div>
        <div>
          <dt>{c.emailLabel}</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
      </dl>
    </Section>
  )
}
