import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Steps in order, some with a photo. `plain` leaves out the numbers, for a list without an order. */
export const Steps: React.FC<SectionProps & { plain?: boolean; items: { title: string; text: string[]; image?: Media }[] }> = ({ items, plain, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  const List = plain ? 'ul' : 'ol'
  return (
    <Section {...section}>
      <List className="steps">
        {items.map((s, i) => (
          <li key={s.title}>
            <div>
              <H>
                {!plain && <span className="n">{i + 1}. </span>}
                {joined(s.title)}
              </H>
              <Paragraphs text={s.text} />
            </div>
            {s.image && <Picture media={s.image} />}
          </li>
        ))}
      </List>
    </Section>
  )
}
