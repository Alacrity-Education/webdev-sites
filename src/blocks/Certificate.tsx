import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The scan beside its data. */
export const Certificate: React.FC<SectionProps & { items: Fact[]; scan: Media; note: string; actions?: Action[] }> = ({ items, scan, note, actions, ...section }) => (
  <Section {...section}>
    <div className="certificate">
      <div>
        <p className="note">
          <Md>{note}</Md>
        </p>
        <FactList items={items} />
        <Buttons actions={actions} />
      </div>
      <Picture media={scan} />
    </div>
  </Section>
)
