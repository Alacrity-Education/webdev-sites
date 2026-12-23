import React from 'react'
import { Buttons, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Supplier = { name: string; id?: string; logo: Media; text: string[]; actions?: Action[] }

/** The represented manufacturers, one per row, with the logos as the company's own site shows them. */
export const Suppliers: React.FC<SectionProps & { items: Supplier[]; actions?: Action[] }> = ({ items, actions, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="suppliers">
        {items.map((s) => (
          <li id={s.id} key={s.name}>
            <span className="supplier-logo">
              <Picture media={s.logo} />
            </span>
            <div className="prose">
              <H>{s.name}</H>
              <Paragraphs text={s.text} />
              <Buttons actions={s.actions} />
            </div>
          </li>
        ))}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}
