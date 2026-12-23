import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Labels and values; `note` says where the figures come from. */
export const Facts: React.FC<SectionProps & { items: Fact[]; note?: string; actions?: Action[] }> = ({ items, note, actions, lang, ...section }) => (
  <Section {...section} lang={lang}>
    <FactList lang={lang} items={items} />
    {note && (
      <p className="note">
        <Md lang={lang}>{note}</Md>
      </p>
    )}
    <Buttons lang={lang} actions={actions} />
  </Section>
)
