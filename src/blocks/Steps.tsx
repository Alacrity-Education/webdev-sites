import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export const Steps: React.FC<SectionProps & { items: { title: string; text: string }[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ol className="steps">
        {items.map((s) => (
          <li key={s.title}>
            <H>{s.title}</H>
            <p>
              <Md lang={section.lang}>{s.text}</Md>
            </p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
