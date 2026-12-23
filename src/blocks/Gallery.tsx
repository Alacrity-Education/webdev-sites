import React from 'react'
import { joined, Md } from '@/components/Md'
import { Photos } from '@/components/Photos'
import type { Media } from '@/types'
import { Bullets } from './Bullets'

type Group = { name: string; id: string; list?: string[]; text?: string; images: Media[] }

/** One section per kind of machine: name, facts or a line of text if there are any, photos. */
export const Gallery: React.FC<{ items: Group[] }> = ({ items }) => (
  <div className="band wrap gallery">
    {items.map((g) => (
      <section id={g.id} key={g.id}>
        <h2>{joined(g.name)}</h2>
        <div>
          {g.list && <Bullets items={g.list} />}
          {g.text && (
            <p>
              <Md>{g.text}</Md>
            </p>
          )}
          {g.images.length > 0 && <Photos photos={g.images.map((image) => ({ image }))} />}
        </div>
      </section>
    ))}
  </div>
)
