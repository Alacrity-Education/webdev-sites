import React from 'react'
import { Drawing, type DrawingName } from '@/components/Drawing'
import { joined, Paragraphs } from '@/components/Md'
import { Placeholder } from './Placeholder'

type Item = { id: string; title: string; drawing: DrawingName; text: string[]; list?: string[]; missing: { title: string; text: string } }

/** The product groups, one row each: drawing, text and what the company still has to supply. */
export const Range: React.FC<{ items: Item[] }> = ({ items }) => (
  <div className="wrap range">
    {items.map((p) => (
      <section id={p.id} key={p.id}>
        <Drawing name={p.drawing} />
        <div className="prose">
          <h2>{joined(p.title)}</h2>
          <Paragraphs list={p.list} text={p.text} />
          <Placeholder {...p.missing} />
        </div>
      </section>
    ))}
  </div>
)
