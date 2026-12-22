import React from 'react'
import { getSite } from './content'
import type { Block, LinkItem } from './types'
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
        <Picture image={image} sizes="(min-width: 960px) 34rem, 100vw" />
        {caption && <figcaption>{keep(caption)}</figcaption>}
      </figure>
    )}
  </div>
)

async function Contact() {
  const s = await getSite()
  return (
    <div className="contact">
      <dl>
        <div>
          <dt>Adresa</dt>
          <dd>
            {keep(s.address)}, {s.postal}
            <br />
            <A href={s.map}>Vezi strada pe OpenStreetMap</A>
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
      </dl>
      <div>
        <h3>Conducere</h3>
        <dl>
          {s.people.map((p) => (
            <div key={p.name}>
              <dt>{p.role}</dt>
              <dd>{p.name}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

const render = (b: Block) => {
  switch (b.blockType) {
    case 'prose':
      return <Prose {...b} />
    case 'contact':
      return <Contact />
    case 'list': {
      const List = b.ordered ? 'ol' : 'ul'
      return (
        <>
          <Intro text={b.intro} />
          <List className="plain-list">
            {b.items.map((t) => (
              <li key={t}>
                <Inline text={t} />
              </li>
            ))}
          </List>
          <Actions links={b.link && [b.link]} />
        </>
      )
    }
    case 'cards':
      return (
        <>
          <Intro text={b.intro} />
          <ul className={`cards${b.items.some((c) => c.image) ? '' : ' is-text'}`}>
            {b.items.map((c) => (
              <li className="card" key={c.title}>
                {c.image && <Picture image={c.image} alt="" sizes="(min-width: 960px) 24rem, (min-width: 640px) 50vw, 100vw" />}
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
          <Actions links={b.link && [b.link]} />
        </>
      )
    case 'entries':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="entries">
            {b.items.map((e) => (
              <li key={e.anchor} id={e.anchor}>
                <div className="prose">
                  <h3>{keep(e.title)}</h3>
                  <p className="kind">{keep(e.kind)}</p>
                  {e.body && <Paragraphs body={e.body} />}
                  <Actions links={e.links} />
                </div>
                {e.image && <Picture image={e.image} sizes="(min-width: 720px) 18rem, 100vw" />}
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
        </>
      )
    case 'facts':
      return (
        <>
          <Intro text={b.intro} />
          <dl className="facts">
            {b.items.map(([k, v]) => (
              <div key={k}>
                <dt>{keep(k)}</dt>
                <dd>
                  <Inline text={v} />
                </dd>
              </div>
            ))}
          </dl>
          {b.note && (
            <p className="note">
              <Inline text={b.note} />
            </p>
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
                  <Picture image={g.image} sizes="(min-width: 960px) 26rem, (min-width: 560px) 50vw, 100vw" />
                  <figcaption>{keep(g.caption)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <Actions links={b.link && [b.link]} />
        </>
      )
    case 'dates':
      return (
        <>
          <Intro text={b.intro} />
          <ol className="dates">
            {b.items.map((d) => (
              <li key={d.title}>
                <p className="when">{keep(d.when)}</p>
                <h3>
                  <A href={d.href}>{keep(d.title)}</A>
                </h3>
                <p>
                  <Inline text={d.text} />
                </p>
              </li>
            ))}
          </ol>
          <Actions links={b.link && [b.link]} />
        </>
      )
    case 'program':
      return (
        <>
          <Intro text={b.intro} />
          <nav className="months" aria-label="Lunile programului">
            <ul>
              {b.months.map((m) => (
                <li key={m.name}>
                  <a href={`#${m.name}`}>{m.name}</a>
                </li>
              ))}
            </ul>
          </nav>
          {b.months.map((m) => (
            <section key={m.name} className="month" id={m.name}>
              <h3>{m.name}</h3>
              <ul>
                {m.items.map((e) => (
                  <li key={e.title}>
                    <p className="when">{keep(e.when ?? 'în cursul lunii')}</p>
                    <div>
                      <h4>{keep(e.title)}</h4>
                      {e.note && <p>{keep(e.note)}</p>}
                    </div>
                    {e.place && <p className="place">{keep(e.place)}</p>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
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
                    <th scope="row">{keep(r[0]!)}</th>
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
      <section key={i} id={b.anchor} className={`block block-${b.blockType}${b.tint ? ' is-tint' : ''}`}>
        <div className="wrap">
          {b.heading && b.blockType !== 'prose' && <h2>{keep(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)
