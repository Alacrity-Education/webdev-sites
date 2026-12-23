import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Photo } from '@/types'

type Group = { title: string; items: string[] }
type Props = {
  title: string
  id?: string
  kind?: string
  text?: string[]
  groups?: Group[]
  facts?: Fact[]
  factsTitle?: string
  photos?: Photo[]
  wide?: boolean
  actions?: Action[]
  tone?: 'pale'
}

/** One product: pictures at their own size on the left, what it is, what it is for and its figures on the right. */
export const Product: React.FC<Props> = ({ title, id, kind, text, groups, facts, factsTitle, photos, wide, actions, tone }) => (
  <section className={`band product-band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap product">
      <div className={wide ? 'product-photos product-wide' : 'product-photos'}>
        {photos?.map((p) => (
          <figure key={p.image.id}>
            <Picture media={p.image} />
            {p.caption && <figcaption>{joined(p.caption)}</figcaption>}
          </figure>
        ))}
      </div>
      <div className="product-text">
        <h2>{joined(title)}</h2>
        {kind && <p className="kind">{joined(kind)}</p>}
        <Paragraphs text={text} />
        {groups?.map((g) => (
          <React.Fragment key={g.title}>
            <h3>{joined(g.title)}</h3>
            <ul className={g.items.length > 5 && g.items.every((i) => i.length < 32) ? 'bullets bullets-two' : 'bullets'}>
              {g.items.map((i) => (
                <li key={i}>
                  <Md>{i}</Md>
                </li>
              ))}
            </ul>
          </React.Fragment>
        ))}
        {facts && (
          <>
            {factsTitle && <h3>{joined(factsTitle)}</h3>}
            <FactList items={facts} />
          </>
        )}
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
