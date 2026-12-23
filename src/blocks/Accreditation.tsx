import React from 'react'
import { A, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Accreditation } from '@/types'
import { Section, type SectionProps } from './Section'

/** Certificate number, standard and dates, then every page of the document, whole. */
export const AccreditationBlock: React.FC<SectionProps> = async (section) => {
  const { facts = [], documents = [] } = await getGlobal<Accreditation>('accreditation')
  return (
    <Section {...section}>
      {facts.length > 0 && <dl className="facts">
        {facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>
              <Md>{f.text}</Md>
            </dd>
          </div>
        ))}
      </dl>}
      {documents.length > 0 && <ul className="documents">
        {documents.map((d) => (
          <li key={d.href}>
            <Picture media={d.image} />
            <A href={d.href}>{d.label}</A>
          </li>
        ))}
      </ul>}
    </Section>
  )
}
