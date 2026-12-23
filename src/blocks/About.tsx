import React from 'react'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Accreditation } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { staffTitle: string; staff: string[]; accreditationTitle: string }

/** Front page: who works in the laboratory, and its accreditation, with the public register. */
export const About: React.FC<Props> = async ({ staffTitle, staff, accreditationTitle, ...section }) => {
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
          <p className="after-title">
            <strong>{a.text}</strong>
          </p>
          <p className="after">
            <A href={a.link.href}>{a.link.label}</A>
          </p>
        </div>
      </div>
      </Section>
  )
}
