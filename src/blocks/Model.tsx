import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Photo } from '@/types'
import { Sheet } from './Table'

type Props = {
  title: string
  id: string
  tone?: 'pale'
  text: string[]
  photo?: Photo
  facts: Fact[]
  table?: { caption: string; columns: string[]; rows: string[][] }
  more?: { title: string; items: Fact[] }[]
}

/** One product: what matters first, the remaining technical data in a part that opens. */
export const Model: React.FC<Props> = ({ title, id, tone, text, photo, facts, table, more }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap group">
      <div className="section-head">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {photo && (
          <figure className="product">
            <Picture media={photo.image} />
          </figure>
        )}
      </div>
      <div className="stack-s">
        {table && <Sheet {...table} />}
        <FactList items={facts} />
        {more && (
          <details>
            <summary>Toate datele tehnice {title}</summary>
            {more.map((g) => (
              <div className="stack-s" key={g.title}>
                <h3>{g.title}</h3>
                <FactList items={g.items} />
              </div>
            ))}
          </details>
        )}
      </div>
    </div>
  </section>
)
