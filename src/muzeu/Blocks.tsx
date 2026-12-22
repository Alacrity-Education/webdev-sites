import React from 'react'
import { getEvents, getMuseum } from './content'
import { formatRange } from './dates'
import type { Block, EventDoc } from './types'
import { A, Actions, Card, Inline, Paragraphs, Picture, keepRanges } from './ui'
import { Video } from './Video'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Intro: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="intro">
      <Inline text={text} />
    </p>
  ) : null

const Prose: React.FC<Of<'prose'>> = ({ heading, body, figures, links }) => (
  <div className={figures ? 'prose-grid' : undefined}>
    <div className="prose">
      {heading && <h2 className="block-heading">{heading}</h2>}
      <Paragraphs body={body} />
      <Actions links={links} />
    </div>
    {figures && (
      <div className="prose-side">
        {figures.map((f) => (
          // The published photographs are small: never stretch one far beyond its own size.
          <figure key={f.image.id} style={{ maxWidth: Math.round(f.image.width * 1.35) }}>
            <Picture image={f.image} sizes="(min-width: 960px) 32rem, 100vw" />
            {f.caption && <figcaption>{keepRanges(f.caption)}</figcaption>}
          </figure>
        ))}
      </div>
    )}
  </div>
)

const FeeList: React.FC<{ items: { label: string; note?: string; price: string }[] }> = ({
  items,
}) => (
  <dl className="fees">
    {items.map((f) => (
      <div key={f.label}>
        <dt>
          {f.label}
          {f.note && <small>{f.note}</small>}
        </dt>
        <dd>{f.price}</dd>
      </div>
    ))}
  </dl>
)

async function Visit() {
  const m = await getMuseum()
  return (
    <div className="visit">
      <div>
        <h2>Acum: închis</h2>
        <Paragraphs body={m.closure.text} />
      </div>
      <div>
        <h2>Program obișnuit</h2>
        <p>
          {m.hours.days}: <strong>{m.hours.time}</strong>
          <br />
          Ultima intrare: {m.hours.lastEntry}
          <br />
          {m.hours.closed}
        </p>
        <p className="note">Valabil înainte de închidere. Programul de după redeschidere nu este publicat.</p>
      </div>
      <div>
        <h2>Întrebări</h2>
        <p>
          <a href={m.phoneHref}>{m.phone}</a>
          <br />
          <a href={`mailto:${m.email}`}>{m.email}</a>
        </p>
        <p>{m.address}</p>
      </div>
    </div>
  )
}

async function Fees() {
  const m = await getMuseum()
  return (
    <>
      <div className="two">
        <div>
          <h3>Vizitare</h3>
          <FeeList items={m.fees} />
        </div>
        <div>
          <h3>În spațiile interioare</h3>
          <FeeList items={m.otherFees} />
        </div>
      </div>
      <details className="fold">
        <summary>Cine intră gratuit</summary>
        <ul className="plain-list">
          {m.free.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </details>
      <p className="note">
        Tarife aprobate prin <A href={m.feesSource}>Hotărârea Consiliului Județean Cluj nr. 163/2022</A>,
        verificate pe {m.checked}. După redeschidere se pot schimba.
      </p>
    </>
  )
}

/** The people of the house, each in an arch of the Castle's loggia. */
async function Residents({ intro, current, links }: Of<'residents'>) {
  const m = await getMuseum()
  return (
    <>
      <Intro text={intro} />
      <ul className={`loggia${current ? ' is-small' : ''}`}>
        {m.residents
          .filter((r) => r.slug !== current)
          .map((r) => (
            <li key={r.slug}>
              <Picture image={r.image} alt="" sizes="16rem" />
              <h3>
                <A href={r.href}>{r.name}</A>
              </h3>
              <p className="years">{keepRanges(r.years)}</p>
              <p>{keepRanges(r.text)}</p>
            </li>
          ))}
      </ul>
      <Actions links={links} />
    </>
  )
}

export const eventHref = (e: EventDoc) => (e.body ? `/${e.list}/${e.slug}` : e.source)

async function Events({ intro, list, limit, except, links }: Of<'events'>) {
  const events = (await getEvents())
    .filter((e) => (!list || e.list === list) && e.id !== except)
    .slice(0, limit)
  return (
    <>
      <Intro text={intro} />
      <ol className="cards">
        {events.map((e) => (
          <Card
            key={e.id}
            title={e.title}
            href={eventHref(e)}
            label={
              <>
                <time dateTime={e.start}>{keepRanges(formatRange(e.start, e.end))}</time> · {e.kind}
              </>
            }
            text={e.summary}
            image={e.image}
          />
        ))}
      </ol>
      <Actions links={links} />
    </>
  )
}

async function LocationMap() {
  const { map, address } = await getMuseum()
  return (
    <>
      <iframe
        className="map"
        title={`Hartă: ${address}`}
        src={map.embed}
        loading="lazy"
        referrerPolicy="no-referrer"
      />
      <Actions
        links={[
          { label: 'Deschide în Google Maps', href: map.google },
          { label: 'Deschide în OpenStreetMap', href: map.osm },
        ]}
      />
    </>
  )
}

const render = (b: Block) => {
  switch (b.blockType) {
    case 'prose':
      return <Prose {...b} />
    case 'visit':
      return <Visit />
    case 'fees':
      return <Fees />
    case 'residents':
      return <Residents {...b} />
    case 'events':
      return <Events {...b} />
    case 'map':
      return <LocationMap />
    case 'cards':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="cards">
            {b.items.map((c) => (
              <Card key={c.title} {...c} />
            ))}
          </ul>
          <Actions links={b.links} />
        </>
      )
    case 'facts':
      return (
        <dl className="facts">
          {b.items.map((f) => (
            <div key={f.label}>
              <dt>
                {f.label}
                {f.source && (
                  <small>
                    Sursa: <A href={f.source.href}>{f.source.label}</A>
                  </small>
                )}
              </dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      )
    case 'timeline':
      return (
        <>
          <Intro text={b.intro} />
          <ol className="timeline">
            {b.items.map((t) => (
              <li key={t.date + t.text}>
                <p className="t-date">{keepRanges(t.date)}</p>
                <p>
                  <Inline text={t.text} />
                </p>
              </li>
            ))}
          </ol>
        </>
      )
    case 'works':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="works">
            {b.items.map((w) => (
              <li key={w.image.id}>
                <figure>
                  <Picture image={w.image} sizes="(min-width: 960px) 24rem, (min-width: 600px) 50vw, 100vw" />
                  <figcaption>
                    <strong>{w.title}</strong>
                    {w.author}
                    {w.details && <span>{w.details}</span>}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <Actions links={b.links} />
        </>
      )
    case 'videos':
      return (
        <ul className="cards">
          {b.items.map((v) => (
            <Video key={v.id} {...v} />
          ))}
        </ul>
      )
    case 'quote':
      return (
        <figure className="quote">
          <blockquote>
            {b.lines.map((l) => (
              <p key={l}>{keepRanges(l)}</p>
            ))}
          </blockquote>
          <figcaption>{b.source}</figcaption>
        </figure>
      )
    case 'links':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="link-list">
            {b.items.map((l) => (
              <li key={l.href + l.label}>
                <A href={l.href}>{l.label}</A>
                {l.note && <span className="note">{l.note}</span>}
              </li>
            ))}
          </ul>
        </>
      )
    case 'missing':
      return (
        <div className="todo">
          <p>
            <strong>De completat de muzeu</strong>
          </p>
          <ul className="plain-list">
            {b.items.map((t) => (
              <li key={t}>{keepRanges(t)}</li>
            ))}
          </ul>
        </div>
      )
    default:
      // A misspelt blockType must not silently drop content.
      throw new Error(`unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => (
      <section key={i} id={b.anchor} className={b.tone ? `block tone-${b.tone}` : 'block'}>
        <div className="wrap">
          {b.heading && b.blockType !== 'prose' && <h2 className="block-heading">{b.heading}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)
