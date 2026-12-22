import React from 'react'
import { getEvents, getSociety } from './content'
import { nowInRomania } from './dates'
import { EventRows, NextEvent } from './Events'
import { fmt } from './fmt'
import type { Block, LinkItem } from './types'
import { A, Actions, Inline, Picture } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Intro: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="intro">
      <Inline text={text} />
    </p>
  ) : null
const More: React.FC<{ link?: LinkItem }> = ({ link }) => <Actions links={link && [link]} />

/** A paragraph, or a small heading when the string starts with "## ". */
const Paragraphs: React.FC<{ body: string[] }> = ({ body }) =>
  body.map((p, i) =>
    p.startsWith('## ') ? (
      <h3 key={i}>{fmt(p.slice(3))}</h3>
    ) : (
      <p key={i}>
        <Inline text={p} />
      </p>
    ),
  )

const Prose: React.FC<Of<'prose'>> = ({ heading, body, image, caption, links, portrait }) => (
  <div className={`prose-grid${image ? '' : ' is-single'}`}>
    <div className="prose">
      {image && heading && <h2 className="block-heading">{fmt(heading)}</h2>}
      <Paragraphs body={body} />
      <Actions links={links} />
    </div>
    {image && (
      <figure className={portrait ? 'is-portrait' : undefined}>
        <Picture image={image} />
        {caption && <figcaption>{fmt(caption)}</figcaption>}
      </figure>
    )}
  </div>
)

async function Next() {
  return <NextEvent events={await getEvents()} built={nowInRomania().ymd} />
}

async function Events({ intro, years, link }: Of<'events'>) {
  const events = await getEvents()
  const list = years ?? [...new Set(events.map((e) => +e.start.slice(0, 4)))].reverse()
  return (
    <>
      <Intro text={intro} />
      {list.map((y) => (
        <section key={y} className="year" aria-labelledby={`an-${y}`}>
          <h2 id={`an-${y}`}>{y}</h2>
          <EventRows events={events.filter((e) => e.start.startsWith(`${y}`))} />
        </section>
      ))}
      <More link={link} />
    </>
  )
}

const Cards: React.FC<Of<'cards'>> = ({ intro, items }) => (
  <>
    <Intro text={intro} />
    <ul className="cards">
      {items.map((c) => (
        <li className="card" key={c.href}>
          <Picture image={c.image} alt="" />
          <div>
            <h3>
              <A href={c.href}>{fmt(c.title)}</A>
            </h3>
            <p>{fmt(c.text)}</p>
          </div>
        </li>
      ))}
    </ul>
  </>
)

const Facts: React.FC<Of<'facts'>> = ({ intro, items, link }) => (
  <>
    <Intro text={intro} />
    <dl className="facts">
      {items.map((f) => (
        <div key={f.label}>
          <dt>{fmt(f.label)}</dt>
          <dd>{fmt(f.value)}</dd>
        </div>
      ))}
    </dl>
    <More link={link} />
  </>
)

const PHASES = [
  { time: '10:31', label: 'Începe eclipsa', moon: 76 },
  { time: '12:08', label: 'Maximul: inelul durează 7 minute', moon: 0 },
  { time: '13:49', label: 'Sfârșitul eclipsei', moon: -76 },
]
/** The three moments published by SARM, drawn: the Moon crosses the Sun and leaves a ring. */
const Eclipse: React.FC<Of<'eclipse'>> = ({ intro }) => (
  <>
    <Intro text={intro} />
    <ol className="phases">
      {PHASES.map((p) => (
        <li key={p.time}>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <clipPath id={`soare-${p.time.slice(0, 2)}`}>
                <circle cx="60" cy="60" r="46" />
              </clipPath>
            </defs>
            <circle cx="60" cy="60" r="46" fill="#ffc61a" />
            <circle
              cx={60 + p.moon}
              cy={60 - p.moon * 0.3}
              r="42"
              fill="#0f2a56"
              clipPath={`url(#soare-${p.time.slice(0, 2)})`}
            />
          </svg>
          <div>
            <p className="phase-time">{p.time}</p>
            <p>{p.label}</p>
          </div>
        </li>
      ))}
    </ol>
  </>
)

async function Contact() {
  const s = await getSociety()
  return (
    <dl className="details">
      <div>
        <dt>Adresa poștală</dt>
        <dd>{s.postal.join(', ')}</dd>
      </div>
      {s.emails.map((e) => (
        <div key={e.address}>
          <dt>{e.label}</dt>
          <dd>
            <a href={`mailto:${e.address}`}>{e.address}</a>
          </dd>
        </div>
      ))}
    </dl>
  )
}

const render = (b: Block) => {
  switch (b.blockType) {
    case 'prose':
      return <Prose {...b} />
    case 'next':
      return <Next />
    case 'eclipse':
      return <Eclipse {...b} />
    case 'events':
      return <Events {...b} />
    case 'cards':
      return <Cards {...b} />
    case 'facts':
      return <Facts {...b} />
    case 'contact':
      return <Contact />
    case 'details':
      return (
        <>
          <dl className="details">
            {b.items.map((d) => (
              <div key={d.label}>
                <dt>{d.label}</dt>
                <dd>
                  <Inline text={d.value} />
                </dd>
              </div>
            ))}
          </dl>
          <Actions links={b.links} />
        </>
      )
    case 'columns':
      return (
        <>
          <Intro text={b.intro} />
          <div className="columns">
            {b.columns.map((c) => (
              <div key={c.title}>
                <h3>{fmt(c.title)}</h3>
                <ul className="plain-list">
                  {c.items.map((t) => (
                    <li key={t}>
                      <Inline text={t} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      )
    case 'timeline':
      return (
        <>
          <Intro text={b.intro} />
          <ol className="timeline">
            {b.items.map((t) => (
              <li key={t.date + t.text.slice(0, 20)}>
                <p className="t-date">{fmt(t.date)}</p>
                <div>
                  {t.title && <h3>{fmt(t.title)}</h3>}
                  <p>
                    <Inline text={t.text} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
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
                  <a href={g.image.url}>
                    <Picture image={g.image} />
                    <span className="sr-only"> (imaginea întreagă, pe sarm.ro)</span>
                  </a>
                  <figcaption>{fmt(g.caption)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </>
      )
    case 'covers':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="covers">
            {b.items.map((c) => (
              <li key={c.href}>
                <Picture image={c.image} alt="" />
                <A href={c.href}>{fmt(c.label)}</A>
              </li>
            ))}
          </ul>
        </>
      )
    case 'people':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="people">
            {b.items.map((p) => (
              <li key={p.name}>
                <Picture image={p.image} alt="" />
                <div>
                  <h3>{p.name}</h3>
                  <p>{fmt(p.role)}</p>
                </div>
              </li>
            ))}
          </ul>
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
        </>
      )
    case 'links':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="link-list">
            {b.items.map((l) => (
              <li key={l.href + l.label}>
                <A href={l.href}>{fmt(l.label)}</A>
                {l.note && <span className="link-note">{fmt(l.note)}</span>}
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
                    <th scope="row">{fmt(r[0]!)}</th>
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
        </>
      )
    case 'missing':
      return (
        <p className="todo">
          <strong>De completat de SARM:</strong> {fmt(b.body)}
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
      <section
        key={i}
        id={b.anchor}
        className={`block block-${b.blockType}${b.tone ? ` tone-${b.tone}` : ''}${b.heading ? '' : ' is-continued'}`}
      >
        <div className="wrap">
          {/* Next to a picture the title belongs with the text, so prose prints it itself. */}
          {b.heading && !(b.blockType === 'prose' && b.image) && <h2 className="block-heading">{fmt(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)
