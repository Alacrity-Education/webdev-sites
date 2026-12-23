import React from 'react'
import { Icon, type IconName } from '@/components/Icon'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { icon: IconName; title: string; text?: string; list?: string[] }

/** Product groups with a drawing: one sentence each on the home page, the full list on the products page. */
export const Groups: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className={items[0]?.list ? 'groups groups-full' : 'groups'}>
      {items.map((i) => (
        <li key={i.title}>
          <Icon name={i.icon} />
          <div>
            <h3>{joined(i.title)}</h3>
            {i.text && <p>{joined(i.text)}</p>}
            {i.list && (
              <ul className="bullets">
                {i.list.map((l) => (
                  <li key={l}>{joined(l)}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
