import React from 'react'
import { Detail } from '@/components/House'
import { joined } from '@/components/Md'
import type { Art } from '@/types'

type Item = { id: string; title: string; text: string; art: Art }

/** One card for each activity: its drawing, its name, what is done. */
export const Activities: React.FC<{ items: Item[] }> = ({ items }) => (
  <section className="wrap band">
    <ul className="cards">
      {items.map((a) => (
        <li id={a.id} key={a.id}>
          <div className="corner">
            <Detail art={a.art} />
          </div>
          <h2>{joined(a.title)}</h2>
          <p>{joined(a.text)}</p>
        </li>
      ))}
    </ul>
  </section>
)
