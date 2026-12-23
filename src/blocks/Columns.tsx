import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Column = { title: string; lead?: string; items: string[]; mark?: string; action?: Action }

/** Lists side by side: offset beside digital on the front page, or the two halves of a service. */
export const Columns: React.FC<SectionProps & { items: Column[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {items.map((c) => (
        <div className={c.mark ? `marked mark-${c.mark}` : undefined} key={c.title}>
          <h3>{c.title}</h3>
          {c.lead && (
            <p>
              <Md>{c.lead}</Md>
            </p>
          )}
          <ul className="bullets">
            {c.items.map((i) => (
              <li key={i}>
                <Md>{i}</Md>
              </li>
            ))}
          </ul>
          <Buttons actions={c.action && [c.action]} quiet />
        </div>
      ))}
    </div>
  </Section>
)
