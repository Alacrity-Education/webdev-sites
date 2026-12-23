import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Delivery = { days: { day: string; short: string; until: string; places: string[] }[] }

/** Delivery days from content/globals/livrare.json: the day, the last hour for orders, the localities. */
export const Week = async ({ after, actions, ...section }: SectionProps & { after?: string[]; actions?: Action[] }) => {
  const { days } = await getGlobal<Delivery>('livrare')
  return (
    <Section {...section}>
      <ol className="week">
        {days.map((d) => (
          <li key={d.day}>
            <div className="day">
              <span aria-hidden="true">{d.short}</span>
              <h3>{d.day}</h3>
            </div>
            <p className="places">{d.places.map((p) => p.replaceAll(' ', '\u00a0')).join(', ')}</p>
            <p className="until">
              Comenzi primite până <strong>{joined(d.until)}</strong>
            </p>
          </li>
        ))}
      </ol>
      {after && (
        <div className="prose">
          <Paragraphs text={after} />
        </div>
      )}
      <Buttons actions={actions} />
    </Section>
  )
}
