import React from 'react'

import { Photo, type PhotoDoc } from '@/components/Photo'
import { Actions, Rows, Section, Todo, type Action } from './shared'

/** Heading, text, and optionally a list, a small table, a quotation, a picture or a marked gap. */
export const Prose: React.FC<{
  id?: string
  title: string
  paragraphs?: string[]
  items?: string[]
  rows?: { label: string; value: string; note?: string }[]
  quote?: { text: string; by: string }
  image?: PhotoDoc
  source?: string
  note?: string
  todo?: string
  links?: Action[]
  tone?: 'sky'
}> = ({ id, title, paragraphs, items, rows, quote, image, note, todo, links, tone }) => (
  <Section id={id} title={image ? undefined : title} tone={tone}>
    <div className={image ? 'with-photo' : undefined}>
      <div className="prose-text">
        {image && <h2>{title}</h2>}
        {paragraphs?.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
        {items && (
          <ul className="ticks">
            {items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        )}
        {rows && <Rows rows={rows} />}
        {quote && (
          <blockquote>
            <p>„{quote.text}”</p>
            <footer>{quote.by}</footer>
          </blockquote>
        )}
        {note && <p className="meta">{note}</p>}
        {todo && <Todo>{todo}</Todo>}
        <Actions links={links} quiet />
      </div>
      {image && <Photo media={image} sizes={`${Math.min(image.width, 480)}px`} />}
    </div>
  </Section>
)
