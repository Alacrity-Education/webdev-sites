import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal, getLab } from '@/data/site'
import type { Accreditation } from '@/types'
import { Missing, Section, Source } from './Section'

/** One section for each document: number and dates, links to the files, a picture of the whole page, what is missing. */
export const AccreditationBlock: React.FC = async () => {
  const [{ groups = [], source }, { checked }] = await Promise.all([getGlobal<Accreditation>('accreditation'), getLab()])
  return groups.map((g, i) => (
    <Section id={g.id} key={g.id} title={g.title} tone={i % 2 ? 'pale' : undefined}>
      <div className="certificate">
        <div>
          <dl className="facts">
            {g.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{joined(f.text)}</dd>
              </div>
            ))}
          </dl>
          <ul className="documents">
            {g.documents.map((d) => (
              <li key={d.href}>
                <A href={d.href}>{d.label}</A>
              </li>
            ))}
          </ul>
          <Missing>
            <Md>{g.missing}</Md>
          </Missing>
          {source && (
            <Source>
              Document de pe <A href={source}>pagina oficială de acreditări</A>, citită la {checked}.
            </Source>
          )}
        </div>
        <Picture media={g.image} />
      </div>
    </Section>
  ))
}
