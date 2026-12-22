import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Place = { name: string; address: string; detail?: string; map: string }

/** The addresses where the company sells, each with a map search. */
export const Places: React.FC<SectionProps & { items: Place[]; mapLabel: string; actions?: Action[] }> = ({ items, mapLabel, actions, ...section }) => (
  <Section {...section}>
    <ul className="places">
      {items.map((p) => (
        <li key={p.address}>
          <h3>{p.name}</h3>
          <p className="address">
            <Md lang={section.lang}>{p.address}</Md>
          </p>
          {p.detail && (
            <p>
              <Md lang={section.lang}>{p.detail}</Md>
            </p>
          )}
          <p>
            <Md lang={section.lang}>{`[${mapLabel}](${p.map})`}</Md>
          </p>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} lang={section.lang} />
  </Section>
)
