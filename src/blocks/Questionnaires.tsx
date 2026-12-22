import React from 'react'
import { Buttons } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Questionnaire } from '@/types'
import { Section, type SectionProps } from './Section'

/** What each questionnaire asks and a link to it. The answers are sent from the official website only. */
export const Questionnaires: React.FC<SectionProps & { only?: string[] }> = async ({ only, ...section }) => {
  const all = await getGlobal<{ items?: Questionnaire[] }>('questionnaires')
  const items = (all.items ?? []).filter((q) => !only || only.includes(q.id))
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="cards">
        {items.map((q) => (
          <li className="card" id={q.id} key={q.id}>
            <H>{q.title}</H>
            <p>{q.text}</p>
            {q.topics && (
              <ul className="dots">
                {q.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
            {q.after && <p>{q.after}</p>}
            <Buttons actions={[q.action]} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
