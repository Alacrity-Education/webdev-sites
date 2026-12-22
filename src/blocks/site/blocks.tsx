import React from 'react'

import { getFooter, type Img, type LinkItem } from '@/components/site/content'
import { A, Buttons, Missing, nb, Photo, type Piece, Pieces, Rich, Section, T, type Common } from '@/components/site/ui'

type Lang = { lang?: string }

/** Wide photo, then a blue band. The dashed line between them is the site's one motif: a road marking. */
export const HomeHero: React.FC<Lang & { title: string; lead: string; links: LinkItem[]; image: Img }> = (p) => (
  <section className="home-hero">
    <div className="home-hero__photo">
      <Photo image={p.image} eager lang={p.lang} />
    </div>
    <div className="home-hero__band">
      <div className="wrap">
        <h1>{nb(p.title)}</h1>
        <div>
          <p className="lead">{nb(p.lead)}</p>
          <Buttons links={p.links} />
        </div>
      </div>
    </div>
  </section>
)

export const PageHero: React.FC<Lang & { title: string; lead?: string; parent?: LinkItem; image?: Img }> = (p) => (
  <section className="page-hero">
    <div className="wrap">
      {p.parent && (
        <p className="page-hero__parent">
          <A href={p.parent.href}>{p.parent.label}</A>
        </p>
      )}
      <h1>{nb(p.title)}</h1>
      {p.lead && (
        <p className="lead">
          <Rich text={p.lead} />
        </p>
      )}
    </div>
    {p.image && (
      <div className="page-hero__photo">
        <Photo image={p.image} eager lang={p.lang} />
      </div>
    )}
  </section>
)

/** Running text, with an optional picture beside it. */
export const Prose: React.FC<
  Common & { body: Piece[]; image?: Img; caption?: string; portrait?: boolean }
> = ({ body, image, caption, portrait, ...rest }) => {
  if (!image)
    return (
      <Section {...rest}>
        <div className="prose">
          <Pieces items={body} />
        </div>
      </Section>
    )
  // The buttons stay in the text column, next to what they belong to.
  const { links, missing, ...section } = rest
  return (
    <Section {...section}>
      <div className={portrait ? 'split split--portrait' : 'split'}>
        <div>
          <div className="prose">
            <Pieces items={body} />
          </div>
          <Missing text={missing} />
          <Buttons links={links} line />
        </div>
        <figure>
          <Photo image={image} lang={rest.lang} />
          {caption && <figcaption>{nb(caption)}</figcaption>}
        </figure>
      </div>
    </Section>
  )
}

/** Links to pages with one sentence each. */
export const Directory: React.FC<Common & { items: { title: string; text: string; href: string }[] }> = ({
  items,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="directory">
      {items.map((c) => (
        <li key={c.title}>
          <h3>
            <A href={c.href}>{nb(c.title)}</A>
          </h3>
          <p>{nb(c.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** White boxes with facts: branches, awards of a year. */
export const Cards: React.FC<
  Common & { items: { title: string; facts: { label: string; value: string }[] }[] }
> = ({ items, ...rest }) => (
  <Section {...rest}>
    <ul className="cards">
      {items.map((c) => (
        <li key={c.title} className="card">
          <h3>{nb(c.title)}</h3>
          <dl>
            {c.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  <Rich text={f.value} />
                </dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  </Section>
)

/** Label on the left, content on the right. */
export const Rows: React.FC<
  Common & { items: { title: string; meta?: string; body?: Piece[]; links?: LinkItem[] }[] }
> = ({ items, ...rest }) => (
  <Section {...rest}>
    <div className="rows">
      {items.map((r) => (
        <article key={r.title + r.meta} className="row">
          <div>
            <h3>{nb(r.title)}</h3>
            {r.meta && <p className="small">{nb(r.meta)}</p>}
          </div>
          <div className="prose">
            <Pieces items={r.body} />
            <Buttons links={r.links} line />
          </div>
        </article>
      ))}
    </div>
  </Section>
)

/** A table; on phones every row becomes a block and each cell names its column. */
export const Table: React.FC<Common & { columns: string[]; rows: string[][] }> = ({ columns, rows, ...rest }) => (
  <Section {...rest}>
    <table className="table">
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.join()}>
            {r.map((cell, i) =>
              i === 0 ? (
                <th key={i} scope="row">
                  <Rich text={cell} />
                </th>
              ) : (
                <td key={i} data-label={columns[i]}>
                  <Rich text={cell} />
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
)

/** PDF files on the official site, by year. `open` shows the first group unfolded. */
export const Docs: React.FC<
  Common & { short?: boolean; fold?: boolean; groups: { title: string; items: LinkItem[] }[] }
> = ({ groups, short, fold, ...rest }) => (
  <Section {...rest}>
    <div className="docs">
      {groups.map((g, i) => {
        const list = (
          <ul className={short ? 'docs__short' : 'docs__long'}>
            {g.items.map((d) => (
              <li key={d.href}>
                <a href={d.href} rel="noopener">
                  {nb(d.label)}
                </a>
              </li>
            ))}
          </ul>
        )
        return fold ? (
          <details key={g.title} open={i === 0}>
            <summary>
              <h3>{g.title}</h3>
            </summary>
            {list}
          </details>
        ) : (
          <div key={g.title} className="docs__group">
            <h3>{g.title}</h3>
            {list}
          </div>
        )
      })}
    </div>
  </Section>
)

export const Gallery: React.FC<Common & { images: Img[] }> = ({ images, ...rest }) => (
  <Section {...rest}>
    <ul className="gallery">
      {images.map((m) => (
        <li key={m.id}>
          <Photo image={m} lang={rest.lang} />
        </li>
      ))}
    </ul>
  </Section>
)

/** Address, telephone, e-mail. From footer.json, so the details are written once. */
export const Contact: React.FC<Common> = async (rest) => {
  const c = await getFooter()
  return (
    <Section {...rest}>
      <dl className="contact">
        <div>
          <dt>
            <T ro="Telefon" en="Telephone" />
          </dt>
          <dd>
            <a href={c.phoneHref}>{nb(c.phone)}</a>
          </dd>
          <dt>Fax</dt>
          <dd>{nb(c.fax)}</dd>
        </div>
        <div>
          <dt>
            <T ro="E-mail" en="Email" />
          </dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>
            <T ro="Adresă" en="Address" />
          </dt>
          <dd>
            <address>
              {c.address.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
            </address>
            <A href={c.map}>
              <T ro="Caută bulevardul pe hartă" en="Find the street on a map" />
            </A>
          </dd>
        </div>
      </dl>
    </Section>
  )
}
