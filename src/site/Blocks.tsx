import React from 'react'
import { getSite } from './content'
import type { Block, LinkItem, Row } from './types'
import { A, Actions, Inline, Paragraphs, Picture, keep } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Intro: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="intro">
      <Inline text={text} />
    </p>
  ) : null

const LinkList: React.FC<{ items: LinkItem[] }> = ({ items }) => (
  <ul className="link-list">
    {items.map((l) => (
      <li key={l.href + l.label}>
        <A href={l.href}>{keep(l.label)}</A>
        {l.note && <span className="note">{keep(l.note)}</span>}
      </li>
    ))}
  </ul>
)

const Prose: React.FC<Of<'prose'>> = ({ heading, body, image, caption, links }) => (
  <div className={image ? 'split' : undefined}>
    <div className="prose">
      {heading && <h2>{keep(heading)}</h2>}
      <Paragraphs body={body} />
      <Actions links={links} />
    </div>
    {image && (
      <figure className={image.height > image.width ? 'is-portrait' : undefined}>
        <Picture image={image} />
        {caption && <figcaption>{keep(caption)}</figcaption>}
      </figure>
    )}
  </div>
)

const Rows: React.FC<{ items: Row[] }> = ({ items }) => (
  <ol className="rows">
    {items.map((r) => (
      <li key={r.when + r.title}>
        <p className="when">{keep(r.when)}</p>
        <div>
          <h3>{r.href ? <A href={r.href}>{keep(r.title)}</A> : keep(r.title)}</h3>
          {r.place && <p>{keep(r.place)}</p>}
          {r.text && <p className="note">{keep(r.text)}</p>}
        </div>
      </li>
    ))}
  </ol>
)

async function Contact() {
  const s = await getSite()
  return (
    <dl className="contact">
      <div>
        <dt>Adresa</dt>
        <dd>
          {s.address}, {s.postal}
          <br />
          <A href={s.map}>Vezi pe hartă</A>
        </dd>
      </div>
      <div>
        <dt>Telefon și fax</dt>
        <dd>
          <a href={s.phoneHref}>{s.phone}</a>
        </dd>
      </div>
      <div>
        <dt>E-mail</dt>
        <dd>
          <a href={`mailto:${s.email}`}>{s.email}</a>
        </dd>
      </div>
      <div>
        <dt>Program</dt>
        <dd>{s.hours}</dd>
      </div>
      <div>
        <dt>Facebook</dt>
        <dd>
          <A href={s.facebook}>Pagina Centrului</A>
        </dd>
      </div>
      <div>
        <dt>C.I.F.</dt>
        <dd>{s.cif}</dd>
      </div>
    </dl>
  )
}

const render = (b: Block) => {
  switch (b.blockType) {
    case 'prose':
      return <Prose {...b} />
    case 'rows':
      return (
        <>
          <Intro text={b.intro} />
          <Rows items={b.items} />
          <Actions links={b.links} />
        </>
      )
    case 'contact':
      return <Contact />
    case 'list':
      return (
        <>
          <Intro text={b.intro} />
          <ul className={`plain-list${b.columns ? ' is-columns' : ''}`}>
            {b.items.map((t) => (
              <li key={t}>
                <Inline text={t} />
              </li>
            ))}
          </ul>
          <Actions links={b.links} />
        </>
      )
    case 'cards':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="cards">
            {b.items.map((c) => (
              <li className="card" key={c.title}>
                {c.image && <Picture image={c.image} alt="" sizes="(min-width: 960px) 26rem, (min-width: 640px) 50vw, 100vw" />}
                <div>
                  <h3>{c.href ? <A href={c.href}>{keep(c.title)}</A> : keep(c.title)}</h3>
                  {c.text && (
                    <p>
                      <Inline text={c.text} />
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <Actions links={b.links} />
        </>
      )
    case 'index':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="index">
            {b.items.map((c) => (
              <li key={c.href}>
                <h3>
                  <A href={c.href}>{keep(c.title)}</A>
                </h3>
                <p>{keep(c.text)}</p>
              </li>
            ))}
          </ul>
        </>
      )
    case 'links':
      return (
        <>
          <Intro text={b.intro} />
          <LinkList items={b.items} />
          {b.more && (
            <details>
              <summary>{b.more.label}</summary>
              <LinkList items={b.more.items} />
            </details>
          )}
        </>
      )
    case 'gallery':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="gallery">
            {b.items.map((g) => (
              <li key={g.image.id}>
                <figure>
                  <Picture image={g.image} sizes="(min-width: 860px) 26rem, (min-width: 520px) 50vw, 100vw" />
                  <figcaption>{keep(g.caption)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </>
      )
    case 'table':
      return (
        <>
          <Intro text={b.intro} />
          <div className="scroll" tabIndex={0} role="region" aria-label={b.heading ?? 'Tabel'}>
            <table>
              <thead>
                <tr>
                  {b.head.map((h) => (
                    <th scope="col" key={h}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">
                      <Inline text={r[0]!} />
                    </th>
                    {r.slice(1).map((c, i) => (
                      <td key={i}>
                        <Inline text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.note && (
            <p className="note">
              <Inline text={b.note} />
            </p>
          )}
        </>
      )
    case 'missing':
      return (
        <p className="todo">
          <strong>De completat de instituție:</strong> <Inline text={b.body} />
        </p>
      )
    default:
      // A misspelt blockType must not silently drop content.
      throw new Error(`unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => (
      <section key={i} id={b.anchor} className={`block block-${b.blockType}${b.tint ? ' is-tint' : ''}${i > 0 && !b.heading ? ' is-more' : ''}`}>
        <div className="wrap">
          {b.heading && b.blockType !== 'prose' && <h2>{keep(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)
