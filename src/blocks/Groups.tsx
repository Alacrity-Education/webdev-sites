import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Group = { title: string; items: { label: string; href: string; text?: string; image?: Media }[] }

/** The two groups of the product range, residential and industrial, as rows of links; with photos on the product page. */
export const Groups: React.FC<SectionProps & { groups: Group[]; actions?: Action[] }> = ({ groups, actions, ...section }) => (
  <Section {...section}>
    {groups.map((g) => (
      <div className="group" key={g.title}>
        {section.title ? <h3>{g.title}</h3> : <h2>{g.title}</h2>}
        <ul className={g.items[0]?.image ? 'cards' : 'group-links'}>
          {g.items.map((i) => (
            <li key={i.href}>
              <A className={i.image ? 'card' : undefined} href={i.href}>
                {i.image && <Picture media={i.image} />}
                <strong>{joined(i.label)}</strong>
                {i.text && <span>{joined(i.text)}</span>}
              </A>
            </li>
          ))}
        </ul>
      </div>
    ))}
    <Buttons actions={actions} />
  </Section>
)
