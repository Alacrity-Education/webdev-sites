import React from 'react'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Company } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

type Labels = { phone: string; email: string; address: string; route: string; call: string }

/** Phone, e-mail and address from content/globals/company.json, the same on every page that shows them. */
export const Contact: React.FC<SectionProps & { labels: Labels; abroad?: boolean }> = async ({ labels, abroad, ...section }) => {
  const c = await getGlobal<Company>('company')
  return (
    <Section {...section}>
      <dl className="contact">
        <div>
          <dt>{labels.phone}</dt>
          <dd>
            <a className="btn" href={tel(c.phone)}>
              {labels.call} {abroad ? c.phoneAbroad : c.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>{labels.email}</dt>
          {c.emails.map((e) => (
            <dd key={e}>
              <a href={`mailto:${e}`}>{e}</a>
            </dd>
          ))}
        </div>
        <div>
          <dt>{labels.address}</dt>
          <dd>
            {c.name}
            <br />
            {joined(c.street)}
            <br />
            {c.town}
          </dd>
          <dd>
            <A href={c.route}>{labels.route}</A>
          </dd>
        </div>
      </dl>
    </Section>
  )
}
