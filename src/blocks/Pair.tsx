import React from 'react'
import { joined, Md } from '@/components/Md'
import type { SectionProps } from './Section'

/** Two short subjects side by side, each with its own link. */
export const Pair: React.FC<Pick<SectionProps, 'tone'> & { items: { title: string; text: string[] }[] }> = ({ tone, items }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap pair">
      {items.map((i) => (
        <div className="stack-s" key={i.title}>
          <h2>{joined(i.title)}</h2>
          {i.text.map((p) => (
            <p key={p}>
              <Md>{p}</Md>
            </p>
          ))}
        </div>
      ))}
    </div>
  </section>
)
