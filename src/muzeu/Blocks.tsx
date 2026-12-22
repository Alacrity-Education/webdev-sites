import React from 'react'
import { getEvents, getMuseum } from './content'
import { formatRange } from './dates'
import { OpenNow, Seasons } from './OpenNow'
import { Panorama } from './Panorama'
import type { Block, EventDoc, Hero, LinkItem } from './types'
import { A, Actions, Card, Facade, Inline, Missing, Paragraphs, Picture, keep } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Intro: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="intro">
      <Inline text={text} />
    </p>
  ) : null

export const when = (e: EventDoc) => e.when ?? formatRange(e.start, e.end)

export const EventCard: React.FC<{ e: EventDoc }> = ({ e }) => (
  <Card
    title={e.title}
    href={`/activitate/${e.slug}`}
    label={
      <>
        {e.kind}, <time dateTime={e.start}>{keep(when(e))}</time>
      </>
    }
    text={e.summary}
    image={e.image}
  />
)

/** Hours, entry and address. */
async function Visit() {
  const m = await getMuseum()
  return (
    <div className="visit">
      <div>
        <h3>Program de vizitare</h3>
        <p>Miercuri – duminică</p>
        <Seasons hours={m.hours} />
        <OpenNow hours={m.hours} fallback="Luni și marți muzeul nu are program de vizitare." />
      </div>
      <div>
        <h3>Intrare</h3>
        <p className="big">{m.entry}</p>
        <p>Se plătesc doar serviciile speciale, de exemplu fotografierea exponatelor.</p>
        <p>
          <A href="/vizitare#taxe">Taxele pentru 2026</A>
        </p>
      </div>
      <div>
        <h3>Adresă și contact</h3>
        <p>{m.address}</p>
        <p>
          <a href={m.phoneHref}>{keep(m.phone)}</a>
          <br />
          <a href={`mailto:${m.email}`}>{m.email}</a>
        </p>
        <p>
          <A href={m.map}>Vezi pe hartă</A>
        </p>
      </div>
    </div>
  )
}

async function Fees() {
  const { fees } = await getMuseum()
  return (
    <>
      <p className="intro">
        {fees.act}. <A href={fees.source}>Tabelul publicat de muzeu</A>
      </p>
      <dl className="fees">
        {fees.items.map((f) => (
          <div key={f.label}>
            <dt>{keep(f.label)}</dt>
            <dd>{f.price}</dd>
          </div>
        ))}
      </dl>
      <p className="note">{fees.note}</p>
    </>
  )
}

async function Events({ intro, limit, links }: Of<'events'>) {
  const events = await getEvents()
  return (
    <>
      <Intro text={intro} />
      <ol className="cards">
        {events.slice(0, limit).map((e) => (
          <EventCard key={e.id} e={e} />
        ))}
      </ol>
      <Actions links={links} />
    </>
  )
}

/** 1 articol, 2 articole, 22 de articole. */
const articles = (n: number) =>
  n === 1 ? '1 articol' : `${n} ${n % 100 === 0 || n % 100 >= 20 ? 'de ' : ''}articole`

const Links: React.FC<{ items: LinkItem[] }> = ({ items }) => (
  <ul className="links">
    {items.map((l) => (
      <li key={l.href + l.label}>
        <A href={l.href}>{keep(l.label)}</A>
        {l.note && <span className="note">{keep(l.note)}</span>}
      </li>
    ))}
  </ul>
)

const render = (b: Block) => {
  switch (b.blockType) {
    case 'visit':
      return <Visit />
    case 'fees':
      return <Fees />
    case 'events':
      return <Events {...b} />
    case 'prose':
      return (
        <div className={b.image ? 'split' : undefined}>
          <div className="prose">
            {b.image && b.heading && <h2>{keep(b.heading)}</h2>}
            <Paragraphs body={b.body} />
            <Actions links={b.links} />
          </div>
          {b.image && (
            <figure className={b.image.height > b.image.width ? 'is-tall' : undefined}>
              <Picture image={b.image} sizes="(min-width: 900px) 45vw, 100vw" />
              {b.caption && <figcaption>{keep(b.caption)}</figcaption>}
            </figure>
          )}
        </div>
      )
    case 'quote':
      return (
        <div className="quote">
          <div>
            {b.heading && <h2>{keep(b.heading)}</h2>}
            <blockquote>
              <p>{keep(b.text)}</p>
              <footer>{keep(b.by)}</footer>
            </blockquote>
            <Actions links={b.links} />
          </div>
          <Facade />
        </div>
      )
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
        <>
          <Intro text={b.intro} />
          <dl className="facts">
            {b.items.map((f) => (
              <div key={f.label}>
                <dt>{keep(f.label)}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </>
      )
    case 'timeline':
      return (
        <>
          <Intro text={b.intro} />
          <ol className="timeline">
            {b.items.map((t) => (
              <li key={t.date + t.text.slice(0, 24)}>
                <p className="t-date">{keep(t.date)}</p>
                <p>
                  <Inline text={t.text} />
                </p>
              </li>
            ))}
          </ol>
        </>
      )
    case 'panorama':
      return (
        <figure>
          <Panorama label={`Panoramă: ${b.caption}`}>
            <Picture image={b.image} sizes="1600px" />
          </Panorama>
          <figcaption>{keep(b.caption)} <span className="swipe">Glisați spre stânga sau spre dreapta.</span></figcaption>
        </figure>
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
    case 'links':
      return (
        <>
          <Intro text={b.intro} />
          <Links items={b.items} />
        </>
      )
    case 'archive':
      return (
        <>
          <Intro text={b.intro} />
          {b.groups.map((g, i) => (
            <details key={g.title} className="fold" open={i === 0}>
              <summary>
                {g.title} <span className="note">{articles(g.items.length)}</span>
              </summary>
              <Links items={g.items} />
            </details>
          ))}
        </>
      )
    case 'missing':
      return <Missing body={b.body} />
    default:
      // A misspelt blockType must not silently drop content.
      throw new Error(`unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

/** Beside a picture the title belongs with the text, so those blocks print it themselves. */
const ownsHeading = (b: Block) => b.blockType === 'quote' || (b.blockType === 'prose' && b.image)

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => (
      <section key={i} id={b.anchor} className={`block block-${b.blockType}`}>
        <div className="wrap">
          {b.heading && !ownsHeading(b) && <h2>{keep(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)

export async function PageHero({ hero }: { hero: Hero }) {
  if (hero.type === 'home') {
    const m = await getMuseum()
    return (
      <section className="hero-home">
        <div className="hero-text">
          <h1>{keep(hero.title)}</h1>
          {hero.lead && <p className="lead">{hero.lead}</p>}
          <OpenNow hours={m.hours} fallback="Deschis de miercuri până duminică" />
          <Actions links={hero.links} />
        </div>
        {hero.image && <Picture image={hero.image} eager sizes="(min-width: 900px) 62vw, 100vw" />}
      </section>
    )
  }
  return (
    <section className={`wrap hero${hero.image ? ' split' : ''}`}>
      <div>
        {hero.kicker && <p className="kicker">{keep(hero.kicker)}</p>}
        <h1>{keep(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Inline text={hero.lead} />
          </p>
        )}
        <Actions links={hero.links} />
      </div>
      {hero.image && (
        <figure className={hero.image.height > hero.image.width ? 'is-tall' : undefined}>
          <Picture image={hero.image} eager sizes="(min-width: 900px) 45vw, 100vw" />
          {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  )
}
