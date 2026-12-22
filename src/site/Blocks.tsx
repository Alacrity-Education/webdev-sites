import React from 'react'
import { Calendar, Events } from './Events'
import { Gallery } from './Gallery'
import type { Block, LinkItem } from './types'
import { A, Actions, Inline, Paragraphs, Picture, keep } from './ui'
import { VillageMap } from './VillageMap'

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

const Quote: React.FC<{ text: string; by?: string }> = ({ text, by }) => (
  <figure className="quote">
    <blockquote>
      {text.split('\n').map((p, i) => (
        <p key={i}>{keep(p)}</p>
      ))}
    </blockquote>
    {by && <figcaption>{keep(by)}</figcaption>}
  </figure>
)

const Prose: React.FC<Of<'prose'>> = ({ heading, body, image, caption, links }) => (
  <div className={image ? 'split' : undefined}>
    <div className="prose">
      {heading && <h2>{keep(heading)}</h2>}
      <Paragraphs body={body} />
      <Actions links={links} />
    </div>
    {image && (
      <figure>
        <Picture image={image} sizes="(min-width: 960px) 34rem, 100vw" />
        {caption && <figcaption>{keep(caption)}</figcaption>}
      </figure>
    )}
  </div>
)

const Show: React.FC<Of<'show'>> = ({ synopsis, credits, note, poster, video }) => (
  <div className="show">
    <div>
      <div className="synopsis">
        <Paragraphs body={synopsis} />
      </div>
      <Actions links={video ? [{ label: 'Vezi filmul pe YouTube', href: video }] : undefined} />
      <h2>Echipa</h2>
      <dl className="credits">
        {credits.map(([k, v]) => (
          <div key={k}>
            <dt>{keep(k)}</dt>
            {v.map((n) => {
              const [who, part] = n.split(' - ')
              return (
                <dd key={n}>
                  {keep(who!)}
                  {part && <span> {keep(part)}</span>}
                </dd>
              )
            })}
          </div>
        ))}
      </dl>
      {note && <p className="note">{keep(note)}</p>}
    </div>
    {poster && <Picture image={poster} />}
  </div>
)

const render = (b: Block) => {
  switch (b.blockType) {
    case 'prose':
      return <Prose {...b} />
    case 'figure':
      return (
        <figure className="wide">
          <Picture image={b.image} />
          {b.caption && <figcaption>{keep(b.caption)}</figcaption>}
        </figure>
      )
    case 'gallery':
      return <Gallery images={b.images} credit={b.credit} />
    case 'quote':
      return <Quote text={b.text} by={b.by} />
    case 'quotes':
      return (
        <div className="quotes">
          {b.items.map((q) => (
            <Quote key={q.by} {...q} />
          ))}
        </div>
      )
    case 'video':
      return (
        <a className="video" href={b.href}>
          <Picture image={b.image} alt="" />
          <span className="button">{b.label}</span>
        </a>
      )
    case 'show':
      return <Show {...b} />
    case 'events':
      return <Events show={b.show} project={b.project} note={b.note} />
    case 'calendar':
      return <Calendar />
    case 'map':
      return (
        <>
          <Intro text={b.intro} />
          <VillageMap places={b.places} />
          <Actions links={b.links} />
        </>
      )
    case 'season':
      return (
        <div className="season">
          <div>
            <p className="checked">{keep(b.checked)}</p>
            <Paragraphs body={b.body} />
            <dl className="stats">
              {b.stats.map(([n, t]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{n}</dd>
                </div>
              ))}
            </dl>
            <p className="note">Sursa: pagina proiectului pe site-ul oficial, decembrie 2026.</p>
            <Actions links={[b.source]} />
          </div>
          <Picture image={b.image} />
        </div>
      )
    case 'awards':
      return (
        <>
          <dl className="awards">
            {b.items.map(([what, where]) => (
              <div key={what + where}>
                <dt>{keep(what)}</dt>
                <dd>
                  <Inline text={where} />
                </dd>
              </div>
            ))}
          </dl>
          {b.note && <p className="note">{b.note}</p>}
        </>
      )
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
                  <h3>
                    <A href={c.href}>{keep(c.title)}</A>
                  </h3>
                  {c.tag && <p className="tag">{keep(c.tag)}</p>}
                  {c.text && <p>{keep(c.text)}</p>}
                </div>
              </li>
            ))}
          </ul>
          <Actions links={b.links} />
        </>
      )
    case 'team':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="team">
            {b.people.map((p) => (
              <li key={p.name}>
                {p.image && <Picture image={p.image} />}
                <h3>{keep(p.name)}</h3>
                <p className="tag">{keep(p.role)}</p>
                {p.text && <p>{keep(p.text)}</p>}
              </li>
            ))}
          </ul>
        </>
      )
    case 'names':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="names">
            {b.items.map(([n, r]) => (
              <li key={n}>
                <strong>{keep(n)}</strong>
                <span>{keep(r)}</span>
              </li>
            ))}
          </ul>
        </>
      )
    case 'timeline':
      return (
        <>
          <Intro text={b.intro} />
          <ol className="timeline">
            {b.items.map((t) => (
              <li key={t.date + t.title}>
                <p className="when">{t.date}</p>
                <div className="prose">
                  <h3>{keep(t.title)}</h3>
                  <Paragraphs body={t.text} />
                </div>
              </li>
            ))}
          </ol>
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
    case 'columns':
      return (
        <div className="columns">
          {b.items.map((c) => (
            <div key={c.title}>
              <h2>{keep(c.title)}</h2>
              <Paragraphs body={c.body} />
              <Actions links={c.links} />
            </div>
          ))}
        </div>
      )
    case 'logos':
      return (
        <ul className="logos">
          {b.images.map((m) => (
            <li key={m.id}>
              <Picture image={m} />
            </li>
          ))}
        </ul>
      )
    case 'legal':
      return (
        <div className="legal">
          <Paragraphs body={b.body} />
        </div>
      )
    case 'pager':
      return (
        <nav className="pager" aria-label="Alte pagini">
          {b.prev && (
            <A href={b.prev.href}>
              <span>{b.prev.note}</span> {keep(b.prev.label)}
            </A>
          )}
          {b.next && (
            <A href={b.next.href}>
              <span>{b.next.note}</span> {keep(b.next.label)}
            </A>
          )}
        </nav>
      )
    case 'missing':
      return (
        <p className="todo">
          <strong>De completat de asociație:</strong> <Inline text={b.body} />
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
      <section key={i} id={b.anchor} className={`block block-${b.blockType}${b.tone ? ` is-${b.tone}` : ''}`}>
        <div className="wrap">
          {b.heading && b.blockType !== 'prose' && <h2>{keep(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)
