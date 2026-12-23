import React from 'react'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Accreditation } from '@/types'
import { Section, type SectionProps } from './Section'

/** Certificate number, standard and dates, then links to the documents. */
export const AccreditationBlock: React.FC<SectionProps> = async (section) => {
  const { facts = [], documents = [] } = await getGlobal<Accreditation>('accreditation')
  return (
    <Section {...section}>
      {facts.length > 0 && <dl className="facts">
        {facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.text}</dd>
          </div>
        ))}
      </dl>}
      {documents.length > 0 && <ul className="documents">
        {documents.map((d) => (
          <li key={d.href}>
            <A href={d.href}>{d.label}</A>
          </li>
        ))}
      </ul>}
    </Section>
  )
}
