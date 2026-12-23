import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { id?: string; title: string; text?: string; rows?: [string, string][] }

/** Products of one kind: name and description on the left, technical data on the right. */
export const Specs: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="specs">
      {items.map((i) => (
        <li id={i.id} key={i.title}>
          <div>
            <h3>{joined(i.title)}</h3>
            {i.text && (
              <p>
                <Md>{i.text}</Md>
              </p>
            )}
          </div>
          {i.rows && (
            <dl>
              {i.rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{joined(k)}</dt>
                  <dd>
                    <Md>{v}</Md>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
