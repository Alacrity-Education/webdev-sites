import React from 'react'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal, getLab } from '@/data/site'
import type { Accreditation } from '@/types'
import { Section, type SectionProps, Source } from './Section'

/** Certificate number, standard and dates, then every page of the document, whole. */
export const AccreditationBlock: React.FC<SectionProps> = async (section) => {
  const [{ facts = [], documents = [], source }, { checked }] = await Promise.all([getGlobal<Accreditation>('accreditation'), getLab()])
  return (
    <Section {...section}>
      <div className="certificate">
      <div>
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
      </div>
      {documents.map((d) => d.image && <Picture key={d.href} media={d.image} />)}
      </div>
      {source && <Source>
        Documente de pe <A href={source}>pagina oficială de acreditări</A>, citită la {checked}.
      </Source>}
    </Section>
  )
}
