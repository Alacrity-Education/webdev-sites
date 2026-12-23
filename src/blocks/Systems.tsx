import React from 'react'
import { Hall } from '@/components/Hall'
import { A, joined, Md } from '@/components/Md'
import type { HallView } from '@/types'
import { Section, type SectionProps } from './Section'

/** Groups of products: a part of the hall drawing, the name, what is in the group. */
export const Systems: React.FC<SectionProps & { items: { label: string; href: string; view: HallView; list: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="systems">
      {items.map((i) => (
        <li key={i.href}>
          <Hall view={i.view} />
          <div>
            <h2>
              <A href={i.href}>{joined(i.label)}</A>
            </h2>
            <ul className="bullets">
              {i.list.map((l) => (
                <li key={l}>
                  <Md>{l}</Md>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
