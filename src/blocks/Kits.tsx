import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Kit = { title: string; href: string; use: string; parts: string[]; output: string; image: Media }

/** The company's ready-made kits: what each is for, what is in it, what it can produce. */
export const Kits: React.FC<SectionProps & { items: Kit[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="kits">
      {items.map((k) => (
        <li key={k.title}>
          <Picture media={k.image} />
          <h3>
            <A href={k.href}>{k.title}</A>
          </h3>
          <p>{joined(k.use)}</p>
          <ul className="bullets">
            {k.parts.map((p) => (
              <li key={p}>{joined(p)}</li>
            ))}
          </ul>
          <p className="kit-output">{joined(k.output)}</p>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
