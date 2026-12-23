import React from 'react'

import { Scales } from '@/components/Logo/Scales'
import { getFooter, type Img, type LinkItem } from '@/components/site/content'
import { type Lawyer, Register as RegisterList } from '@/components/site/Register'
import { A, Buttons, Missing, nb, Photo, type Piece, Pieces, Rich, Section, type Common } from '@/components/site/ui'

/** Brown panel with the search for a lawyer; beside it the scales from the bar's seal, the site's one motif. */
export const HomeHero: React.FC<{ title: string; lead: string; links: LinkItem[] }> = (p) => (
  <section className="home-hero">
    <div className="wrap">
      <div className="home-hero__text">
        <h1>{nb(p.title)}</h1>
        <p className="lead">{nb(p.lead)}</p>
        <form className="home-hero__search" action="/avocati" role="search">
          <label htmlFor="nume">Nume, stradă sau localitate</label>
          <div>
            <input id="nume" name="nume" type="search" autoComplete="off" />
            <button className="button" type="submit">
              Căutați
            </button>
          </div>
        </form>
        <p className="home-hero__links">
          {p.links.map((l) => (
            <A key={l.href} href={l.href}>
              {l.label}
            </A>
          ))}
        </p>
      </div>
      <Scales className="home-hero__scales" />
    </div>
  </section>
)

export const PageHero: React.FC<{ title: string; lead?: string; parent?: LinkItem; image?: Img }> = (p) => (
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
        <Photo image={p.image} eager />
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
          <Photo image={image} />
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

/** White boxes with facts: accounts, branches. */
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
                <A href={d.href}>{nb(d.label)}</A>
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
          <Photo image={m} />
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
          <dt>Telefon</dt>
          {c.phones.map((p) => (
            <dd key={p.href}>
              <a href={p.href}>{p.label}</a>
            </dd>
          ))}
        </div>
        <div>
          <dt>E-mail</dt>
          {c.emails.map((e) => (
            <dd key={e}>
              <a href={`mailto:${e}`}>{e}</a>
            </dd>
          ))}
        </div>
        <div>
          <dt>Sediul</dt>
          <dd>
            <address>
              {c.address.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
            </address>
          </dd>
        </div>
      </dl>
    </Section>
  )
}

/** Names in columns, under small headings. */
export const People: React.FC<Common & { groups: { title: string; names: string[]; wide?: boolean }[] }> = ({
  groups,
  ...rest
}) => (
  <Section {...rest}>
    <div className="people">
      {groups.map((g) => (
        <div key={g.title} className={g.wide ? 'people__wide' : undefined}>
          <h3>{nb(g.title)}</h3>
          <ul>
            {g.names.map((n) => (
              <li key={n}>{nb(n)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

/** Numbered steps. */
export const Steps: React.FC<Common & { items: string[] }> = ({ items, ...rest }) => (
  <Section {...rest}>
    <ol className="steps">
      {items.map((t) => (
        <li key={t}>
          <Rich text={t} />
        </li>
      ))}
    </ol>
  </Section>
)

export const Register: React.FC<Common & { people: Lawyer[]; firms: Lawyer[] }> = ({ people, firms, ...rest }) => (
  <Section {...rest}>
    <RegisterList people={people} firms={firms} />
  </Section>
)
