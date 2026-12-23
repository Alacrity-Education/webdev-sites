import React from 'react'
import { getLab } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The family practice's week: hours at the practice and on home visits. */
export const PracticeWeek: React.FC<SectionProps> = async (section) => {
  const { practice } = await getLab()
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
    </Section>
  )
}
