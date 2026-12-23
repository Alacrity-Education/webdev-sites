import React from 'react'
import { Buttons, joined, Md, Phone } from '@/components/Md'
import { getCompany } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Head office: address, secretariat, accounts. */
export async function Office({ actions, addressLabel, ...section }: SectionProps & { actions?: Action[]; addressLabel: string }) {
  const { name, office } = await getCompany()
  return (
    <Section {...section}>
      <dl className="facts">
        <div>
          <dt>{addressLabel}</dt>
          <dd>{name}</dd>
          <dd>{joined(office.address[section.locale])}</dd>
        </div>
        {office.rows.map((r) => (
          <div key={r.label.ro}>
            <dt>{r.label[section.locale]}</dt>
            {r.lines.map((l) => (
              <dd key={l}>{/^0[\d ]+$/.test(l) ? <Phone n={l} /> : <Md>{l}</Md>}</dd>
            ))}
          </div>
        ))}
      </dl>
      <Buttons actions={actions} />
    </Section>
  )
}
