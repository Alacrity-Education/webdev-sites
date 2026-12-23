import React from 'react'
import { joined, Md } from '@/components/Md'
import { StationArt } from '@/components/StationArt'
import type { Art } from '@/types'

type Item = { id: string; art: Art; title: string; text?: string; offer: string[]; benefits?: string[]; note?: string }

const List: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div>
    <h3>{title}</h3>
    <ul className="ticks">
      {items.map((t) => (
        <li key={t}>{joined(t)}</li>
      ))}
    </ul>
  </div>
)

/** One use of water treatment per row: its drawing from the home page, what is offered, what it brings. */
export const Applications: React.FC<{ items: Item[] }> = ({ items }) => (
  <div className="band wrap apps">
    {items.map((a) => (
      <section className="app" id={a.id} key={a.id}>
        <div className="app-art">
          <StationArt art={a.art} />
        </div>
        <div className="stack-s">
          <h2>{joined(a.title)}</h2>
          {a.text && <p>{joined(a.text)}</p>}
          <div className="app-lists">
            <List items={a.offer} title="Ce oferim" />
            {a.benefits && <List items={a.benefits} title="Beneficii" />}
          </div>
          {a.note && (
            <p>
              <Md>{a.note}</Md>
            </p>
          )}
        </div>
      </section>
    ))}
  </div>
)
