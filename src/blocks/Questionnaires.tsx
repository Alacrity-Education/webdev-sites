import React from 'react'
import { Buttons } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Questionnaire } from '@/types'
import { Section, type SectionProps } from './Section'

/** What one questionnaire asks and a link to it. The answers are sent from the official website only. */
export const Questionnaires: React.FC<SectionProps & { which: string }> = async ({ which, ...section }) => {
  const { items } = await getGlobal<{ items: Questionnaire[] }>('questionnaires')
  const q = items.find((x) => x.id === which)
  if (!q) throw new Error(`content/globals/questionnaires.json: no "${which}"`)
  return (
    <Section {...section}>
      <ul className="dots">
        {q.topics.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="after">
        <Buttons actions={[q.action]} />
      </div>
    </Section>
  )
}
