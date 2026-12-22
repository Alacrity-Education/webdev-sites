import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

type Entry = { id: string; title: string; text?: string[]; list?: string[]; image?: Media }

/** Services one under the other: name and photo on the left, what it covers on the right. */
export const Entries: React.FC<{ items: Entry[] }> = ({ items }) => (
  <div className="wrap entries">
    {items.map((e) => (
      <section id={e.id} key={e.id}>
        <div>
          <h2>{joined(e.title)}</h2>
          {e.image && <Picture media={e.image} />}
        </div>
        <div className="prose">
          <Paragraphs text={e.text} />
          {e.list && (
            <ul className="bullets">
              {e.list.map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </ul>
          )}
        </div>
      </section>
    ))}
  </div>
)
