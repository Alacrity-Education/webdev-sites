import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Bullets } from './Bullets'
import { Section, type SectionProps } from './Section'

type Column = { id?: string; title: string; text?: string[]; list?: string[]; facts?: { label: string; value: string }[] }

/** Two or three short texts side by side. Under a section title their own titles are one level lower. */
export const Columns: React.FC<SectionProps & { items: Column[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className={`columns columns-${items.length}`}>
        {items.map((i) => (
          <div id={i.id} key={i.title}>
            <H>{joined(i.title)}</H>
            {i.facts && (
              <dl className="figures">
                {i.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{joined(f.value)}</dd>
                  </div>
                ))}
              </dl>
            )}
            <Bullets items={i.list} />
            <Paragraphs text={i.text} />
          </div>
        ))}
      </div>
    </Section>
  )
}
