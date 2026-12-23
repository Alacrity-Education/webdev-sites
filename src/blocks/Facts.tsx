import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, Md } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

export const Facts: React.FC<SectionProps & { items: Fact[]; note?: string; actions?: Action[]; beside?: boolean; photo?: Photo }> = ({
  items,
  note,
  actions,
  photo,
  ...section
}) => (
  <Section {...section} aside={photo && <Captioned photo={photo} />}>
    <div className="stack-s">
      <FactList items={items} />
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </div>
  </Section>
)
