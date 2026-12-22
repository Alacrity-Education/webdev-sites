import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from '../Section/Component'

export const TimelineBlock: React.FC<SectionProps & { items: { year: string; title: string; text?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="timeline">
      {items.map((i) => (
        <li key={i.year + i.title}>
          <span className="timeline-year">{i.year}</span>
          <div>
            <h3>{i.title}</h3>
            {i.text && (
              <p>
                <Md>{i.text}</Md>
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  </Section>
)
