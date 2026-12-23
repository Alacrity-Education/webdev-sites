import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Step = { title: string; text: string }

export const StepList: React.FC<{ items: Step[]; level?: 'h3' | 'h4' }> = ({ items, level: H = 'h3' }) => (
  <ol className="steps">
    {items.map((s) => (
      <li key={s.title}>
        <H>{joined(s.title)}</H>
        <p>
          <Md>{s.text}</Md>
        </p>
      </li>
    ))}
  </ol>
)

/** Work done in a fixed order. */
export const Steps: React.FC<SectionProps & { items: Step[]; more?: string }> = ({ items, more, ...section }) => (
  <Section {...section}>
    <StepList items={items} />
    {more && (
      <p>
        <Md>{more}</Md>
      </p>
    )}
  </Section>
)
