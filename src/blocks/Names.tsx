import React from 'react'
import { Section } from './Section'

/** The titles of the collection, by category. */
export const Names: React.FC<{ groups: { title: string; list: string[] }[] }> = ({ groups }) => (
  <Section>
    {groups.map((g) => (
      <div className="topic" key={g.title}>
        <h2>
          {g.title} <span className="count">{g.list.length}</span>
        </h2>
        <ul className="names">
          {g.list.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    ))}
  </Section>
)
