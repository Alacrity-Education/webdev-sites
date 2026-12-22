import React from 'react'
import { getEvents, getMuseum, getSections } from './content'
import { EventDate, OpenNow, Seasons } from './Live'
import type { Block, EventDoc, Pair } from './types'
import { A, Actions, Card, Inline, Paragraphs, Picture, tidy } from './ui'

const Pairs: React.FC<{ items: Pair[] }> = ({ items }) => (
  <dl className="pairs">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{tidy(f.label)}</dt>
        <dd>
          <Inline text={f.value} />
        </dd>
      </div>
    ))}
  </dl>
)

async function Visit() {
  const [m, sections] = await Promise.all([getMuseum(), getSections()])
  return (
    <div className="visit">
      <div>
        <h2>Program</h2>
        <OpenNow />
        <Seasons />
        <p>
          Miercuri–duminică, la toate secțiile deschise. Luni și marți este închis, cu excepția zilelor în care au loc
          manifestări culturale.
        </p>
      </div>
      <div>
        <h2>Bilete</h2>
        <Pairs items={m.prices.slice(0, 4)} />
        <p>
          <A href="/program-si-bilete#tarife">Toate tarifele și gratuitățile</A>
        </p>
      </div>
      <div>
        <h2>Unde</h2>
        <ul className="where">
          {sections
            .filter((s) => s.open)
            .map((s) => (
              <li key={s.id}>
                <A href={`/sectii/${s.slug}`}>{s.name}</A>
                <span>{tidy(s.address)}</span>
              </li>
            ))}
        </ul>
      </div>
    </div>
  )
}

async function Prices() {
  const m = await getMuseum()
  return (
    <div className="columns">
      <div>
        <h3>Vizitare</h3>
        <Pairs items={m.prices} />
      </div>
      <div>
        <h3>Fotografiere și filmare</h3>
        <Pairs items={m.photo} />
        <p className="small">Persoanele juridice cer în scris aprobarea conducerii muzeului.</p>
      </div>
      <div>
        <h3>Intrare liberă</h3>
        <ul className="bullets">
          {m.free.map((f) => (
            <li key={f}>
              <Inline text={f} />
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Închirieri și servicii</h3>
        <Pairs items={m.services} />
      </div>
    </div>
  )
}

async function Sections({ state }: { state: 'open' | 'closed' }) {
  const list = (await getSections()).filter((s) => s.open === (state === 'open'))
  return (
    <ul className={`cards${list.length === 4 ? ' is-four' : ''}`}>
      {list.map((s) => (
        <Card key={s.id} title={s.name} href={`/sectii/${s.slug}`} label={s.open ? s.address : s.closed} text={s.summary} image={s.image} />
      ))}
    </ul>
  )
}

const EventRow: React.FC<{ e: EventDoc }> = ({ e }) => (
  <li>
    <EventDate start={e.start} end={e.end} />
    <div>
      <h3>
        <A href={e.body ? `/evenimente/${e.slug}` : e.source}>{tidy(e.title)}</A>
      </h3>
      <p>{tidy([e.kind, e.place].filter(Boolean).join(', '))}</p>
    </div>
  </li>
)

async function Events({ limit }: { limit?: number }) {
  const events = await getEvents()
  if (limit)
    return (
      <ol className="rows">
        {events
          .filter((e) => e.body)
          .slice(0, limit)
          .map((e) => (
            <EventRow key={e.id} e={e} />
          ))}
      </ol>
    )
  const years = [...new Set(events.map((e) => e.start.slice(0, 4)))].filter((y) => y > '2024')
  return (
    <>
      {years.map((y) => (
        <section key={y} className="year" id={`an-${y}`} aria-labelledby={`titlu-${y}`}>
          <h2 id={`titlu-${y}`}>{y}</h2>
          <ol className="rows">
            {events
              .filter((e) => e.start.startsWith(y))
              .map((e) => (
                <EventRow key={e.id} e={e} />
              ))}
          </ol>
        </section>
      ))}
    </>
  )
}

const render = (b: Block) => {
  switch (b.blockType) {
    case 'visit':
      return <Visit />
    case 'prices':
      return <Prices />
    case 'sections':
      return <Sections state={b.state} />
    case 'cards':
      return (
        <ul className="cards">
          {b.items.map((c) => (
            <Card key={c.title} {...c} />
          ))}
        </ul>
      )
    case 'feature':
      return (
        <div className="feature">
          <Picture image={b.image} />
          <div>
            <h2>{tidy(b.heading ?? '')}</h2>
            <Paragraphs body={b.body} />
            <Actions links={b.link && [b.link]} />
          </div>
        </div>
      )
    case 'prose':
      return (
        <div className="prose">
          <Paragraphs body={b.body} />
          {b.image && (
            <figure style={{ maxWidth: b.image.width }}>
              <Picture image={b.image} sizes="(min-width: 900px) 44rem, 100vw" />
              {b.caption && <figcaption>{tidy(b.caption)}</figcaption>}
            </figure>
          )}
        </div>
      )
    case 'pictures':
      return (
        <ul className={`pictures${b.whole ? ' is-whole' : ''}`}>
          {b.items.map((g) => (
            <li key={g.image.id}>
              <figure>
                <div className={`frame${b.whole ? ' is-whole' : ''}`}>
                  <Picture image={g.image} sizes="(min-width: 1000px) 25rem, (min-width: 600px) 50vw, 100vw" />
                </div>
                <figcaption>{tidy(g.caption)}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )
    case 'events':
      return <Events limit={b.limit} />
    case 'timeline':
      return (
        <ol className="rows is-timeline">
          {b.items.map((t) => (
            <li key={t.date}>
              <strong>{tidy(t.date)}</strong>
              <p>
                <Inline text={t.text} />
              </p>
            </li>
          ))}
        </ol>
      )
    case 'list':
      return (
        <ul className="bullets">
          {b.items.map((t) => (
            <li key={t}>
              <Inline text={t} />
            </li>
          ))}
        </ul>
      )
    case 'links':
      return (
        <ul className={`link-list${b.items.every((l) => l.label.length < 10 && !l.note) ? ' is-years' : ''}`}>
          {b.items.map((l) => (
            <li key={l.href + l.label}>
              <A href={l.href}>{tidy(l.label)}</A>
              {l.note && <span>{tidy(l.note)}</span>}
            </li>
          ))}
        </ul>
      )
    case 'pairs':
      return <Pairs items={b.items} />
    case 'missing':
      return (
        <p className="todo">
          <strong>De completat de muzeu:</strong> <Inline text={b.body} />
        </p>
      )
    default:
      // A misspelt blockType must not silently drop content.
      throw new Error(`unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

/** Reading blocks have their title in a column at the left; lists of cards and pictures use the full width. */
const FULL = ['visit', 'cards', 'sections', 'pictures', 'feature']

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => {
      const own = b.blockType === 'feature' || (b.blockType === 'events' && !b.limit)
      return (
        <section key={i} id={b.anchor} className={`block block-${b.blockType}`}>
          <div className={`wrap${FULL.includes(b.blockType) || own ? '' : ' split'}`}>
            {!own && (b.heading || b.intro) && (
              <header>
                {b.heading && <h2>{tidy(b.heading)}</h2>}
                {b.intro && (
                  <p>
                    <Inline text={b.intro} />
                  </p>
                )}
              </header>
            )}
            <div className="content">
              {render(b)}
              {b.blockType !== 'feature' && <Actions links={b.link && [b.link]} />}
            </div>
          </div>
        </section>
      )
    })}
  </>
)
