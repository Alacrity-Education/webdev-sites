import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'

type Item = { title: string; list: string[]; after?: string[] }

/** Two short lists side by side, each with its heading. */
export const Pair: React.FC<{ tone?: 'pale'; items: Item[] }> = ({ tone, items }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`}>
    <div className="wrap pair">
      {items.map((i) => (
        <div className="prose" key={i.title}>
          <h2>{joined(i.title)}</h2>
          <ul className="bullets">
            {i.list.map((l) => (
              <li key={l}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
          <Paragraphs text={i.after} />
        </div>
      ))}
    </div>
  </section>
)
