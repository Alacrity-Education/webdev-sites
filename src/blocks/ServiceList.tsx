import React from 'react'
import { A, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Bullets } from './Bullets'

type Item = { id: string; title: string; text?: string[]; list?: string[]; links?: Action[] }

/** The services, one ruled row each. */
export const ServiceList: React.FC<{ items: Item[] }> = ({ items }) => (
  <div className="wrap service-list">
    {items.map((i) => (
      <section id={i.id} key={i.id}>
        <h2>{joined(i.title)}</h2>
        <div>
          <Paragraphs text={i.text} />
          {i.list && <Bullets list={i.list} />}
          {i.links?.map((l) => (
            <p key={l.href}>
              <A href={l.href}>{joined(l.label)}</A>
            </p>
          ))}
        </div>
      </section>
    ))}
  </div>
)
