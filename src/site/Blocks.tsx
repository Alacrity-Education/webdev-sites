import React from 'react'
import { getEvents, getSite } from './content'
import { EventCards, EventList } from './EventList'
import { Documents } from './Documents'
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
        <Picture image={image} sizes="(min-width: 960px) 36rem, 100vw" />
        {caption && <figcaption>{keep(caption)}</figcaption>}
      </figure>
    )}
  </div>
)

async function Events({ intro, limit, link }: Of<'events'>) {
  const [events, site] = await Promise.all([getEvents(), getSite()])
  return (
    <>
      <Intro text={intro} />
      {limit ? (
        <EventCards events={events} checked={site.checked} limit={limit} />
      ) : (
        <EventList events={events} checked={site.checked} />
      )}
      <Actions links={link && [link]} />
    </>
  )
}

async function Contact() {
  const s = await getSite()
  return (
    <dl className="contact">
      <div>
        <dt>Adresa</dt>
        <dd>
          {s.address}
          <br />
          <A href={s.map}>Vezi punctul pe hartă</A>
        </dd>
      </div>
      <div>
        <dt>Telefon</dt>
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
        <dt>Audiențe la conducere</dt>
        <dd>{keep(s.audiences)}</dd>
      </div>
      <div>
        <dt>Program cu publicul</dt>
        <dd>
          <span className="is-missing">De completat de instituție: orele de lucru cu publicul</span>
          <br />
          {keep('Regulamentul intern din 2019 prevede: secretariat luni–vineri, 8:00–16:00; acces în clădire, 8:00–22:00.')}{' '}
          <A href="https://ccs-tm.ro/wp-content/uploads/2021/05/Regulament-intern-CCST.pdf">Regulament intern</A>
        </dd>
      </div>
      <div>
        <dt>Rețele sociale</dt>
        <dd className="inline-links">
          <A href={s.facebook}>Facebook</A> <A href={s.instagram}>Instagram</A>
        </dd>
      </div>
    </dl>
  )
}

const render = (b: Block) => {
  switch (b.blockType) {
    case 'prose':
      return <Prose {...b} />
    case 'events':
      return <Events {...b} />
    case 'documents':
      return <Documents groups={b.groups} />
    case 'facts':
      return (
        <>
          <Intro text={b.intro} />
          <dl className="contact">
            {b.items.map((f) => (
              <div key={f.label}>
                <dt>{keep(f.label)}</dt>
                <dd className={f.missing ? 'is-missing' : undefined}>
                  <Inline text={f.value} />
                </dd>
              </div>
            ))}
          </dl>
        </>
      )
    case 'logos':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="logos">
            {b.items.map((l) => (
              <li key={l.id}>
                <Picture image={l} />
              </li>
            ))}
          </ul>
        </>
      )
    case 'contact':
      return <Contact />
    case 'list':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="plain-list">
            {b.items.map((t) => (
              <li key={t}>
                <Inline text={t} />
              </li>
            ))}
          </ul>
          <Actions links={b.link && [b.link]} />
        </>
      )
    case 'cards':
      return (
        <>
          <Intro text={b.intro} />
          <ul className={`cards${b.items.some((c) => c.image) ? '' : ' is-text'}`}>
            {b.items.map((c) => (
              <li className="card" key={c.title}>
                {c.image && <Picture image={c.image} alt="" sizes="(min-width: 960px) 24rem, 100vw" />}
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
    case 'timeline':
      return (
        <ol className="timeline">
          {b.items.map((t) => (
            <li key={t.when}>
              <strong>{keep(t.when)}</strong>
              <div>
                <h3>{keep(t.title)}</h3>
                {t.text && (
                  <p>
                    <Inline text={t.text} />
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      )
    case 'gallery':
      return (
        <>
          <Intro text={b.intro} />
          <ul className={`gallery${b.fit ? ' is-contain' : ''}`}>
            {b.items.map((g) => (
              <li key={g.image.id}>
                <figure>
                  <Picture image={g.image} sizes="(min-width: 960px) 24rem, 50vw" alt={g.href ? '' : undefined} />
                  <figcaption>{g.href ? <A href={g.href}>{keep(g.caption)}</A> : keep(g.caption)}</figcaption>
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
            <table className={`cols-${b.head.length}`}>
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
                      <td key={i} data-label={b.head[i + 1]} className={c === '–' ? 'is-empty' : undefined}>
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
      <section key={i} id={b.anchor} className={`block block-${b.blockType}${b.tint ? ' is-tint' : ''}${'side' in b && b.side ? ' is-side' : ''}`}>
        <div className="wrap">
          {b.heading && b.blockType !== 'prose' && <h2>{keep(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)
