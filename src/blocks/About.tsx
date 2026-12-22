import React from 'react'
import { Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Accreditation } from '@/types'
import { Missing, Section, type SectionProps, Source } from './Section'

type Props = SectionProps & { staffTitle: string; staff: string[]; accreditationTitle: string; source: string }

/** Front page: who works in the laboratory, and its accreditation as published. */
export const About: React.FC<Props> = async ({ staffTitle, staff, accreditationTitle, source, ...section }) => {
  const a = await getGlobal<Accreditation>('accreditation')
  return (
    <Section {...section}>
      <div className="split split-top">
        <div>
          <h3>{staffTitle}</h3>
          <ul className="rows rows-one after-title">
            {staff.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{accreditationTitle}</h3>
          <dl className="facts after-title">
            {a.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
          <div className="after">
            <Missing>
              <Md>{a.missing}</Md>
            </Missing>
          </div>
        </div>
      </div>
      <Source>
        <Md>{source}</Md>
      </Source>
    </Section>
  )
}
