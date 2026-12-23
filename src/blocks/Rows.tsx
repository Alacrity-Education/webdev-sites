import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Labels and values, one line each. */
export const Rows: React.FC<SectionProps & { items: { label: string; value: string; note?: string }[]; narrow?: boolean }> = ({ items, narrow, ...section }) => (
  <Section {...section}>
    <dl className={narrow ? 'lines lines-narrow' : 'lines'}>
      {items.map((f, i) => (
        <div key={i}>
          <dt>{f.label}</dt>
          <dd>
            <Md>{f.value}</Md>
          </dd>
          {f.note && (
            <dd>
              <Md>{f.note}</Md>
            </dd>
          )}
        </div>
      ))}
    </dl>
  </Section>
)
