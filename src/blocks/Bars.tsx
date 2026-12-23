import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** A few published quantities as bars on one scale. */
export const Bars: React.FC<SectionProps & { items: { label: string; value: number; unit: string }[] }> = ({ items, ...section }) => {
  const max = Math.max(...items.map((i) => i.value))
  return (
    <Section {...section}>
      <dl className="bars">
        {items.map((i) => (
          <div key={i.label}>
            <dt>{joined(i.label)}</dt>
            <dd>
              <span aria-hidden="true" style={{ width: `${(i.value / max) * 100}%` }} />
              <strong>
                {i.value}
                {'\u00A0'}
                {i.unit}
              </strong>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
