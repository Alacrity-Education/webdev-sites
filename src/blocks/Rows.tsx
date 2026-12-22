import React from 'react'
import { Md } from '@/components/Md'
import type { Action } from '@/types'
import { Buttons } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Name and detail, one pair per row; on phones the detail stands under the name. */
export const Rows: React.FC<SectionProps & { items: [string, string][]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <dl className="rows">
      {items.map(([name, detail]) => (
        <div key={name}>
          <dt>
            <Md>{name}</Md>
          </dt>
          <dd>
            <Md>{detail}</Md>
          </dd>
        </div>
      ))}
    </dl>
    <Buttons actions={actions} />
  </Section>
)
