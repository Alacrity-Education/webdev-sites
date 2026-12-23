import React from 'react'
import { getMuseum } from './content'
import { OpenNow } from './OpenNow'
import type { Block } from './types'
import { A, Actions, Inline, Missing, Paragraphs, Picture, Tel, keep } from './ui'

/** Address, phone and hours of every place. */
async function Places() {
  const m = await getMuseum()
  return (
    <ul className="places">
      {m.places.map((p) => (
        <li key={p.name} className={p.closed ? 'is-closed' : undefined}>
          <h3>{keep(p.name)}</h3>
          <p>
            {keep(p.address)}
            {p.map && (
              <>
                <br />
                <A href={p.map}>Vezi pe hartă</A>
              </>
            )}
          </p>
          <p>{p.phone ? <>Telefon: <Tel n={p.phone} /></> : <span className="soft">Telefon: sunați la muzeu, <Tel n="0262-211924" />.</span>}</p>
          {p.closed ? (
            <p className="closed-label">
              <strong>Închis temporar.</strong> {keep(p.closed)}
            </p>
          ) : (
            <dl>
              {p.hours.map((h) => (
                <div key={h.days}>
                  <dt>{keep(h.days)}</dt>
                  <dd>{keep(h.time)}</dd>
                </div>
              ))}
            </dl>
          )}
          {p.note && <p>{keep(p.note)}</p>}
          {p.live && (
            <p>
              <OpenNow hours={p.live} />
            </p>
          )}
        </li>
      ))}
    </ul>
  )
}

async function Contact() {
  const m = await getMuseum()
  return (
    <dl className="facts">
      <div>
        <dt>Adresă</dt>
        <dd>{keep(m.address)}</dd>
      </div>
      <div>
        <dt>Telefon</dt>
        <dd>
          <Tel n={m.phone} />
        </dd>
      </div>
      <div>
        <dt>Fax</dt>
        <dd className="nowrap">{m.fax}</dd>
      </div>
      <div>
        <dt>E-mail</dt>
        <dd>
          <a href={`mailto:${m.email}`}>{m.email}</a>
        </dd>
      </div>
      <div>
        <dt>Facebook</dt>
        <dd>
          <A href={m.facebook}>maramures.muzeu</A>
        </dd>
      </div>
    </dl>
  )
}

const render = (b: Block) => {
  // Headings inside a block sit one level under the block's own heading.
  const H = b.heading ? 'h3' : 'h2'
  switch (b.blockType) {
    case 'places':
      return <Places />
    case 'contact':
      return <Contact />
    case 'split':
      return (
        <div className="split">
          <figure>
            <Picture image={b.image} sizes="(min-width: 960px) 40rem, 100vw" />
            {b.caption && <figcaption>{keep(b.caption)}</figcaption>}
          </figure>
          <div className="prose">
            <h2>{keep(b.title)}</h2>
            <Paragraphs body={b.body} level="h3" />
            {b.missing && <Missing text={b.missing} />}
            <Actions links={b.links} />
          </div>
        </div>
      )
    case 'cards':
      return (
        <ul className={`cards of-${b.items.length}${b.whole ? ' is-whole' : ''}`}>
          {b.items.map((c) => (
            <li key={c.title} className="card">
              <Picture image={c.image} sizes="(min-width: 960px) 26rem, (min-width: 640px) 50vw, 100vw" />
              <H>
                <A href={c.href}>{keep(c.title)}</A>
              </H>
              {c.text && <p>{keep(c.text)}</p>}
            </li>
          ))}
        </ul>
      )
    case 'articles':
      return (
        <div className="articles">
          {b.items.map((a) => (
            <article key={a.anchor} id={a.anchor} className={a.image ? undefined : 'no-image'}>
              {a.image && <Picture image={a.image} sizes="(min-width: 960px) 34rem, 100vw" />}
              <div className="prose">
                <H>{keep(a.title)}</H>
                <Paragraphs body={a.body} />
                <Actions links={a.links} />
              </div>
            </article>
          ))}
        </div>
      )
    case 'rows':
      return (
        <ul className="rows">
          {b.items.map((r) => (
            <li key={r.date + r.title}>
              <p className="row-date">{keep(r.date)}</p>
              <div>
                <H>{r.href ? <A href={r.href}>{keep(r.title)}</A> : keep(r.title)}</H>
                <p>
                  <Inline text={r.text} />
                </p>
                {r.place && <p className="soft">{keep(r.place)}</p>}
              </div>
              {r.image && <Picture image={r.image} />}
            </li>
          ))}
        </ul>
      )
    case 'books':
      return (
        <ul className="books">
          {b.items.map((k) => (
            <li key={k.title}>
              <div className="cover">
                {k.image ? <Picture image={k.image} /> : <span>Fără copertă</span>}
              </div>
              <H>{keep(k.title)}</H>
              {k.year && <p className="soft">{keep(k.year)}</p>}
              {k.note && <p>{keep(k.note)}</p>}
              {k.price && (
                <p>
                  <strong>{keep(k.price)}</strong>
                </p>
              )}
              <ul className="book-links">
                {k.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{keep(l.label)}</A>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )
    case 'prose':
      return (
        <div className="prose">
          <Paragraphs body={b.body} level={H} />
        </div>
      )
    case 'columns':
      return (
        <div className="columns">
          {b.items.map((c) => (
            <section key={c.title} className="prose">
              <H>{keep(c.title)}</H>
              <Paragraphs body={c.body} />
              {c.missing && <Missing text={c.missing} />}
              <Actions links={c.links} />
            </section>
          ))}
        </div>
      )
    case 'table':
      return (
        <>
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
                  <th scope="row">{keep(r[0]!)}</th>
                  <td>{keep(r[1]!)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {b.note && (
            <p className="source">
              <Inline text={b.note} />
            </p>
          )}
        </>
      )
    case 'links':
      return (
        <ul className="links">
          {b.items.map((l) => (
            <li key={l.label}>
              {l.href ? <A href={l.href}>{keep(l.label)}</A> : keep(l.label)}
              {l.note && <small>{keep(l.note)}</small>}
            </li>
          ))}
        </ul>
      )
    case 'missing':
      return <Missing text={b.body} />
    default:
      // A misspelt blockType must not silently drop content.
      throw new Error(`unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => (
      <section key={i} id={b.anchor} className={`block${b.tone ? ' tone-tint' : ''}`}>
        <div className="wrap">
          {b.heading && <h2 className="block-heading">{keep(b.heading)}</h2>}
          {b.intro && (
            <p className="intro">
              <Inline text={b.intro} />
            </p>
          )}
          {render(b)}
          <Actions links={b.more} />
        </div>
      </section>
    ))}
  </>
)
