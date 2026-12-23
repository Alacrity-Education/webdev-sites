import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

/** Two texts side by side. */
export const Columns: React.FC<{ items: { title: string; text: string[] }[] }> = ({ items }) => (
  <div className="wrap band band-first columns">
    {items.map((i) => (
      <section key={i.title}>
        <h2>{joined(i.title)}</h2>
        <Paragraphs text={i.text} />
      </section>
    ))}
  </div>
)
