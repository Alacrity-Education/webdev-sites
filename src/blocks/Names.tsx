import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

/** The company's list of clients, in its own order. */
export const Names: React.FC<{ names: string[]; after?: string[] }> = ({ names, after }) => (
  <section className="band">
    <div className="wrap">
      <ul className="names">
        {names.map((n) => (
          <li key={n}>{joined(n)}</li>
        ))}
      </ul>
      <div className="names-after">
        <Paragraphs text={after} />
      </div>
    </div>
  </section>
)
