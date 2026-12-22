import React from 'react'
import type { Doc } from '../facts'
import { Ext } from './ui'

/** Groups of links to documents on the official website. */
export const Docs = ({ groups }: { groups: { id: string; title: string; items: Doc[] }[] }) => (
  <>
    {groups.map((g) => (
      <section id={g.id} key={g.id}>
        <h2>{g.title}</h2>
        <ul className="rows">
          {g.items.map(([label, href, note]) => (
            <li key={href}>
              <Ext href={href}>{label}</Ext>
              {note && <span className="note">{note}</span>}
            </li>
          ))}
        </ul>
      </section>
    ))}
  </>
)
