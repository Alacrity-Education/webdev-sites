import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The address as a blue road sign, beside the phone numbers. */
export const Sign: React.FC<SectionProps & { place: string; lines: string[]; items: Fact[]; actions?: Action[] }> = ({ place, lines, items, actions, ...section }) => (
  <Section {...section}>
    <div className="where">
      <address className="sign">
        <strong>{place}</strong>
        {lines.map((l) => (
          <span key={l}>{joined(l)}</span>
        ))}
      </address>
      <div>
        <FactList items={items} />
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)
