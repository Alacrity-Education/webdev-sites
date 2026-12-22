import React from 'react'

import type { Img, LinkItem } from '@/components/arte/content'
import { Button, Links, Missing, nb, Photo, Rich, Section, type Common } from '@/components/arte/ui'

/** Three short facts side by side. */
export const Facts: React.FC<
  Common & { items: { title: string; text: string; links?: LinkItem[] }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="facts">
      {items.map((f) => (
        <li key={f.title}>
          <h3>{nb(f.title)}</h3>
          <p>
            <Rich text={f.text} />
          </p>
          <Links items={f.links} />
        </li>
      ))}
    </ul>
  </Section>
)

export const Prose: React.FC<
  Omit<Common, 'link' | 'lead'> & {
    paragraphs: string[]
    image?: Img
    caption?: string
    /** The picture is a poster: show it whole. */
    poster?: boolean
    links?: LinkItem[]
  }
> = ({ id, tint, heading, paragraphs, image, caption, poster, links, missing }) => (
  <section id={id} className={tint ? 'section section--tint' : 'section'}>
    <div className={image ? 'wrap split' : 'wrap'}>
      <div className="prose">
        {heading && <h2 className="heading">{nb(heading)}</h2>}
        {paragraphs.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
        <Missing text={missing} />
        {links && (
          <p className="buttons">
            {links.map((l) => (
              <Button key={l.href} link={l} line />
            ))}
          </p>
        )}
      </div>
      {image && (
        <figure className={poster ? 'figure figure--poster' : 'figure'}>
          <Photo image={image} sizes={poster ? '24rem' : '(max-width: 900px) 100vw, 600px'} />
          {caption && <figcaption>{nb(caption)}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)

/** Two columns: a subject and what belongs to it. */
export const Rows: React.FC<
  Common & {
    items: { title: string; id?: string; text?: string[]; list?: string[]; links?: LinkItem[]; missing?: string }[]
  }
> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="rows">
      {items.map((r) => (
        <div key={r.title} id={r.id}>
          <h3>{nb(r.title)}</h3>
          <div>
            {r.text?.map((p) => (
              <p key={p}>
                <Rich text={p} />
              </p>
            ))}
            {r.list && (
              <ul className="bullets">
                {r.list.map((l) => (
                  <li key={l}>
                    <Rich text={l} />
                  </li>
                ))}
              </ul>
            )}
            <Links items={r.links} />
            <Missing text={r.missing} />
          </div>
        </div>
      ))}
    </div>
  </Section>
)

/** Classes and their number of places. */
export const Places: React.FC<
  Common & { columns: string[]; items: string[][]; total?: string[]; note?: string }
> = ({ columns, items, total, note, ...section }) => (
  <Section {...section}>
    <table className="places">
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c} scope="col">
              {nb(c)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {items.map(([first, ...rest]) => (
          <tr key={first}>
            <th scope="row">{nb(first!)}</th>
            {rest.map((c, i) => (
              <td key={i} data-label={columns[i + 1]}>
                {nb(c)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      {total && (
        <tfoot>
          <tr>
            <th scope="row">{total[0]}</th>
            {total.slice(1).map((c, i) => (
              <td key={i} data-label={columns[i + 1]}>
                {nb(c)}
              </td>
            ))}
          </tr>
        </tfoot>
      )}
    </table>
    {note && (
      <p className="small places__note">
        <Rich text={note} />
      </p>
    )}
  </Section>
)

/** Programmes and contests: a title, a few sentences, links and sometimes a poster. */
export const Articles: React.FC<
  Common & {
    items: {
      id: string
      title: string
      meta?: string
      paragraphs: string[]
      links?: LinkItem[]
      image?: Img
      missing?: string
    }[]
  }
> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="articles">
      {items.map((a) => (
        <article key={a.id} id={a.id} className={a.image ? 'article article--poster' : 'article'}>
          <header>
            <h3>{nb(a.title)}</h3>
            {a.meta && <p className="small">{nb(a.meta)}</p>}
          </header>
          <div>
            {a.paragraphs.map((p) => (
              <p key={p}>
                <Rich text={p} />
              </p>
            ))}
            <Missing text={a.missing} />
            <Links items={a.links} />
          </div>
          {a.image && <Photo image={a.image} sizes="(max-width: 700px) 60vw, 220px" />}
        </article>
      ))}
    </div>
  </Section>
)

export const Gallery: React.FC<Common & { images: { image: Img; caption: string }[] }> = ({
  images,
  ...section
}) => (
  <Section {...section}>
    <div className="gallery">
      {images.map(({ image, caption }) => (
        <figure key={image.id} className="figure">
          <Photo image={image} sizes="(max-width: 700px) 100vw, 600px" />
          <figcaption>{nb(caption)}</figcaption>
        </figure>
      ))}
    </div>
  </Section>
)
