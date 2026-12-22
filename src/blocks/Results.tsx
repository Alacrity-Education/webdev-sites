import React from 'react'
import { Buttons } from '@/components/Md'
import { getLab } from '@/data/site'
import { Section, type SectionProps } from './Section'

type Audience = { title: string; needs: string }

/**
 * The results stay with the laboratory's own service. Everyone gets the same link to its public page;
 * this site never asks for a code or a password.
 */
export const Results: React.FC<SectionProps & { audiences: Audience[] }> = async ({ audiences, ...section }) => {
  const { results } = await getLab()
  return (
    <Section {...section}>
      <ul className="cards">
        {audiences.map((a) => (
          <li className="card" key={a.title}>
            <h2>{a.title}</h2>
            <p>{a.needs}</p>
            <Buttons actions={[{ label: results.label, href: results.url }]} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
