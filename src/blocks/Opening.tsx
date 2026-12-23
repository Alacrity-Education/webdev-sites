import React from 'react'
import { A, Buttons } from '@/components/Md'
import type { Action } from '@/types'

type Item = { title: string; text: string; href: string }

/**
 * First screen of the home page: a section through a slope, in the colours of the firm's logo.
 * The numbers in the drawing are the ones in the list under it.
 */
export const Opening: React.FC<{
  title: string
  lead: string
  actions: Action[]
  drawingAlt: string
  caption: string
  items: Item[]
}> = ({ title, lead, actions, drawingAlt, caption, items }) => (
  <section>
    <div className="opening">
      <div className="wrap opening-text">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <Buttons actions={actions} />
      </div>
      <picture>
        <source height={680} media="(min-width: 1140px)" srcSet="/images/versant.svg" width={1440} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={drawingAlt} height={490} src="/images/versant-telefon.svg" width={750} />
      </picture>
    </div>
    <div className="wrap">
      <ol className="legend">
        {items.map((i) => (
          <li key={i.href}>
            <h2>
              <A href={i.href}>{i.title}</A>
            </h2>
            <p>{i.text}</p>
          </li>
        ))}
      </ol>
      <p className="caption">{caption}</p>
    </div>
  </section>
)
