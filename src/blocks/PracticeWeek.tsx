import React from 'react'
import { A } from '@/components/Md'
import { getLab } from '@/data/site'
import { Section, type SectionProps, Source } from './Section'

/** The family practice's week: hours at the practice and on home visits. */
export const PracticeWeek: React.FC<SectionProps> = async (section) => {
  const { practice, checked } = await getLab()
  return (
    <Section {...section}>
      <table className="practice-week">
        <thead>
          <tr>
            <th scope="col">Ziua</th>
            <th scope="col">La cabinet</th>
            <th scope="col">Pe teren</th>
          </tr>
        </thead>
        <tbody>
          {practice.week.map(([day, office, visits]) => (
            <tr key={day}>
              <th scope="row">{day}</th>
              <td>{office}</td>
              <td>{visits}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Source>
        Programul, adresa și numărul {practice.phone} sunt de pe <A href={practice.source}>pagina oficială de contact a cabinetului</A>, citită la {checked}.
      </Source>
    </Section>
  )
}
