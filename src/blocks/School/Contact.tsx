import React from 'react'

import { Mark } from '@/components/Mark'
import { Photo, type PhotoDoc } from '@/components/Photo'
import { Actions, Rows, Section, SmartLink, Todo, type Action } from './shared'

export const Contact: React.FC<{
  rows: { label: string; value: string; href?: string; note?: string }[]
  image: PhotoDoc
  caption: string
  todo?: string
  links?: Action[]
}> = ({ rows, image, caption, todo, links }) => (
  <Section>
    <div className="with-photo">
      <div>
        <Rows
          rows={rows.map((r) => ({
            label: r.label,
            value: r.href ? <SmartLink label={r.value} href={r.href} /> : r.value,
          }))}
        />
        <Actions links={links} />
        {todo && <Todo>{todo}</Todo>}
      </div>
      <figure>
        <Photo media={image} sizes="269px" />
        <figcaption className="meta">{caption}</figcaption>
      </figure>
    </div>
  </Section>
)

/** The way on from every page. The only place where the monogram is used large. */
export const Closing: React.FC<{ title: string; text?: string; links: Action[] }> = ({
  title,
  text,
  links,
}) => (
  <section className="closing">
    <div className="wrap">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      <Actions links={links} />
      <Mark />
    </div>
  </section>
)
