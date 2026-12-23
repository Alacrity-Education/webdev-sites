import React from 'react'
import { Md, Paragraphs } from '@/components/Md'
import { Part, type PartName } from '@/components/Parts'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

type Group = { id: string; title: string; drawing: PartName; text?: string[]; list?: string[]; brands?: string; image?: Media }

/** The product groups, one row each: drawing, text and, where there is one, a photo of the shelf. */
export const Groups: React.FC<{ items: Group[] }> = ({ items }) => (
  <div className="wrap groups">
    {items.map((g) => (
      <section className={g.image ? 'group has-photo' : 'group'} id={g.id} key={g.id}>
        <div className="group-drawing">
          <Part name={g.drawing} />
        </div>
        <div className="prose">
          <h2>{g.title}</h2>
          <Paragraphs text={g.text} />
          {g.list && (
            <ul className="bullets">
              {g.list.map((l) => (
                <li key={l}>
                  <Md>{l}</Md>
                </li>
              ))}
            </ul>
          )}
          {g.brands && (
            <p className="brands-line">
              <strong>Mărci:</strong> {g.brands}
            </p>
          )}
        </div>
        {g.image && <Picture media={g.image} />}
      </section>
    ))}
  </div>
)
