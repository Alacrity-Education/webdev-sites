import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Way = { title: string; text: string[]; actions?: Action[] }

/** The ways to order, side by side. */
export const Ways: React.FC<SectionProps & { items: Way[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="ways">
      {items.map((w) => (
        <div key={w.title}>
          <h3>{joined(w.title)}</h3>
          <Paragraphs lang={section.lang} text={w.text} />
          <Buttons actions={w.actions?.slice(0, 2)} lang={section.lang} />
        </div>
      ))}
    </div>
  </Section>
)
