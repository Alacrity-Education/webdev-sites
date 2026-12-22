import React from 'react'
import { Calendar } from './Calendar'
import { CountyMap, CraftMap } from './CraftMap'
import { getCraft, getEvents, getNews, getSite } from './content'
import { formatDate } from './dates'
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
        <Picture image={image} />
        {caption && <figcaption>{keep(caption)}</figcaption>}
      </figure>
    )}
  </div>
)

async function CalendarBlock({ intro, short, links }: Of<'calendar'>) {
  const [events, site] = await Promise.all([getEvents(), getSite()])
  return (
    <>
      <Intro text={intro} />
      <Calendar events={events} checked={site.checked} short={short} />
      <Actions links={links} />
    </>
  )
}

async function News({ intro, limit, links }: Of<'news'>) {
  const news = (await getNews()).slice(0, limit)
  return (
    <>
      <Intro text={intro} />
      <ol className="news">
        {news.map((n) => (
          <li key={n.id}>
            <div>
              <time dateTime={n.date}>{formatDate(n.date)}</time>
              <h3>
                <A href={n.href}>{keep(n.title)}</A>
              </h3>
              <p>
                <Inline text={n.text} />
              </p>
            </div>
            {n.image && !limit && (
              <figure>
                <Picture image={n.image} />
                {n.caption && <figcaption>{keep(n.caption)}</figcaption>}
              </figure>
            )}
          </li>
        ))}
      </ol>
      <Actions links={links} />
    </>
  )
}

const Harta = async () => <CraftMap data={await getCraft()} />

async function HartaPreview({ heading, body, links }: Of<'hartaPreview'>) {
  const craft = await getCraft()
  return (
    <div className="split">
      <div className="prose">
        <h2>{heading}</h2>
        <p>
          <Inline text={body} />
        </p>
        <Actions links={links} />
      </div>
      <CountyMap>
        {craft.places.map((p) => (
          <circle key={p.name} cx={p.x} cy={p.y} style={{ '--r': 11 + 5 * Math.sqrt(p.people.length) } as React.CSSProperties} />
        ))}
      </CountyMap>
    </div>
  )
}

async function Contact() {
  const s = await getSite()
  return (
    <dl className="contact">
      <div>
        <dt>Adresa</dt>
        <dd>
          {s.address}, {s.postal} <A href={s.map}>Vezi pe hartă</A>
        </dd>
      </div>
      <div>
        <dt>Telefon</dt>
        <dd>
          <a href={s.phoneHref}>{s.phone}</a>
        </dd>
      </div>
      <div>
        <dt>Fax</dt>
        <dd>{s.fax}</dd>
      </div>
      <div>
        <dt>E-mail</dt>
        <dd>
          <a href={`mailto:${s.email}`}>{s.email}</a>
        </dd>
      </div>
      <div>
        <dt>Rețele sociale</dt>
        <dd>
          <A href={s.facebook}>Facebook</A> <A href={s.instagram}>Instagram</A>
        </dd>
      </div>
    </dl>
  )
}

const Archive: React.FC<{ groups: { label: string; items: LinkItem[] }[] }> = ({ groups }) => (
  <dl className="archive">
    {groups.map((g) => (
      <div key={g.label}>
        <dt>{g.label}</dt>
        <dd>
          <ul>
            {g.items.map((l) => (
              <li key={l.href}>
                <A href={l.href} plain>
                  {l.label}
                </A>
                {l.note && <span className="note"> {l.note}</span>}
              </li>
            ))}
          </ul>
        </dd>
      </div>
    ))}
  </dl>
)

const render = (b: Block) => {
  switch (b.blockType) {
    case 'prose':
      return <Prose {...b} />
    case 'calendar':
      return <CalendarBlock {...b} />
    case 'news':
      return <News {...b} />
    case 'harta':
      return <Harta />
    case 'hartaPreview':
      return <HartaPreview {...b} />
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
                {c.image && <Picture image={c.image} alt="" />}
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
    case 'archive':
      return (
        <>
          <Intro text={b.intro} />
          <Archive groups={b.groups} />
          {b.more && (
            <details>
              <summary>{b.more.label}</summary>
              <Archive groups={b.more.groups} />
            </details>
          )}
        </>
      )
    case 'gallery':
      return (
        <>
          <Intro text={b.intro} />
          <ul className={`gallery${b.fit ? ' is-contain' : ''}`}>
            {b.items.map((g) => (
              <li key={g.image.id}>
                <figure>
                  <Picture image={g.image} alt={g.href ? '' : undefined} />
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
      <section key={i} id={b.anchor} className={`block block-${b.blockType}${b.tint ? ' is-tint' : ''}${i > 0 && !b.heading ? ' is-more' : ''}`}>
        <div className="wrap">
          {b.heading && b.blockType !== 'prose' && b.blockType !== 'hartaPreview' && <h2>{keep(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)
