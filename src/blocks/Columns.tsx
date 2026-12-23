import React from 'react'
import { joined, Md } from '@/components/Md'

/** Short texts side by side. */
export const Columns: React.FC<{ items: { title: string; text: string }[] }> = ({ items }) => (
  <section className="band">
    <div className="wrap columns">
      {items.map((i) => (
        <div key={i.title}>
          <h2>{joined(i.title)}</h2>
          <p>
            <Md>{i.text}</Md>
          </p>
        </div>
      ))}
    </div>
  </section>
)
