import React from 'react'
import { getEvents, getMuseum, pathOf } from './content'
import { formatRange, nowInRomania } from './dates'
import { ByDate, OpenNow } from './Live'
import type { Block, EventDoc, Hero, Shot } from './types'
import { A, Actions, Card, Inline, Missing, Paragraphs, Picture, keep } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Intro: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="intro">
      <Inline text={text} />
    </p>
  ) : null

export const when = (e: EventDoc) => e.when ?? formatRange(e.start, e.end)
export const until = (e: EventDoc) => e.end ?? e.start

export const EventCard: React.FC<{ e: EventDoc; href: string; sizes?: string }> = ({ e, href, sizes }) => (
  <Card title={e.title} href={href} label={keep(when(e))} text={e.summary} image={e.image} art sizes={sizes} />
)

/** Hours, tickets and address. */
async function Visit({ status }: { status?: boolean }) {
  const m = await getMuseum()
  return (
    <>
    <div className="visit">
      <div>
        <h3>Program</h3>
        <p className="big">Marți – sâmbătă, {keep('08:00–16:00')}</p>
        <p>Duminică și luni: închis</p>
        {status && <OpenNow hours={m.hours} fallback="Deschis de marți până sâmbătă" />}
      </div>
      <div>
        <h3>Bilete</h3>
        <p className="big">Adulți: 3 lei</p>
        <p>Pensionari: 1 leu. Intrare liberă pentru elevi, studenți și alte categorii.</p>
        <p>
          <A href="/contact#bilete">Toate tarifele</A>
        </p>
      </div>
      <div>
        <h3>Adresă</h3>
        <p className="big">{keep(m.address)}</p>
        <p>
          <a href={m.phoneHref}>{keep(m.phone)}</a>
          <br />
          <a href={`mailto:${m.email}`}>{m.email}</a>
          {status && (
            <>
              <br />
              Fax: {keep(m.fax)}
            </>
          )}
        </p>
        <p>
          <A href={m.map}>Vezi pe hartă</A>
        </p>
      </div>
    </div>
      <p className="note visit-source">
        {status ? <Inline text={m.hoursSource} /> : 'Program anunțat în noiembrie 2026, tarife din februarie 2026.'}
      </p>
    </>
  )
}

async function Fees({ missing }: Of<'fees'>) {
  const { fees, feesSource } = await getMuseum()
  return (
    <>
      <dl className="fees">
        {fees.map((f) => (
          <div key={f.label}>
            <dt>{keep(f.label)}</dt>
            <dd>{f.price}</dd>
          </div>
        ))}
      </dl>
      <p className="note fees-source">
        <Inline text={feesSource} />
      </p>
      {missing && <Missing body={missing} />}
    </>
  )
}

async function Exhibitions({ show, intro, limit, links }: { show: 'current' | 'past'; intro?: string; limit?: number; links?: Of<'past'>['links'] }) {
  const items = (await getEvents())
    .filter((e) => e.type === 'expozitie')
    .map((e) => ({
      key: e.slug,
      start: e.start,
      end: until(e),
      node: (
        <EventCard e={e} href={pathOf(e)} sizes={show === 'current' ? '(min-width: 900px) 37rem, 100vw' : undefined} />
      ),
    }))
  return (
    <>
      <Intro text={intro} />
      <ByDate
        items={items}
        built={nowInRomania().ymd}
        show={show}
        limit={limit}
        empty={
          <p className="intro">
            În acest moment nu este anunțată nicio expoziție temporară. Expoziția permanentă se poate vizita în programul muzeului.
          </p>
        }
      />
      <Actions links={links} />
    </>
  )
}

async function Events({ intro, limit, links }: Of<'events'>) {
  const events = (await getEvents()).filter((e) => e.type === 'eveniment')
  return (
    <>
      <Intro text={intro} />
      <ul className="cards">
        {events.slice(0, limit).map((e) => (
          <EventCard key={e.id} e={e} href={pathOf(e)} />
        ))}
      </ul>
      <Actions links={links} />
    </>
  )
}

const Shots: React.FC<{ items: Shot[]; className: string; sizes: string }> = ({ items, className, sizes }) => (
  <ul className={className}>
    {items.map((s) => (
      <li key={s.image.id}>
        <figure>
          <Picture image={s.image} sizes={sizes} />
          <figcaption>{keep(s.caption)}</figcaption>
        </figure>
      </li>
    ))}
  </ul>
)

const render = (b: Block) => {
  switch (b.blockType) {
    case 'visit':
      return <Visit status={b.status} />
    case 'pair':
      return (
        <div className="pair">
          {b.items.map((s) => (
            <div key={s.heading} id={s.anchor}>
              <h2>{keep(s.heading!)}</h2>
              {render(s)}
            </div>
          ))}
        </div>
      )
    case 'fees':
      return <Fees {...b} />
    case 'current':
    case 'past':
      return <Exhibitions show={b.blockType} intro={b.intro} limit={'limit' in b ? b.limit : undefined} links={b.links} />
    case 'events':
      return <Events {...b} />
    case 'prose':
      return (
        <div className={b.image ? `split${b.flip ? ' is-flipped' : ''}` : undefined}>
          <div className="prose">
            {b.image && b.heading && <h2>{keep(b.heading)}</h2>}
            <Paragraphs body={b.body} />
            <Actions links={b.links} />
          </div>
          {b.image && (
            <figure>
              <Picture image={b.image} sizes="(min-width: 900px) 40rem, 100vw" />
              {b.caption && <figcaption>{keep(b.caption)}</figcaption>}
            </figure>
          )}
        </div>
      )
    case 'cards':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="cards">
            {b.items.map((c) => (
              <Card key={c.title} {...c} art={b.items.some((i) => i.image)} label={c.label && keep(c.label)} />
            ))}
          </ul>
          <Actions links={b.links} />
        </>
      )
    case 'objects':
      return (
        <>
          <Intro text={b.intro} />
          <Shots items={b.items} className="objects" sizes="16rem" />
        </>
      )
    case 'gallery':
      return (
        <>
          <Intro text={b.intro} />
          <Shots items={b.items} className="gallery" sizes="(min-width: 1000px) 25rem, (min-width: 640px) 50vw, 100vw" />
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
          <Actions links={b.links} />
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
    case 'links':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="links">
            {b.items.map((l) => (
              <li key={l.label}>
                {l.href ? <A href={l.href}>{keep(l.label)}</A> : <span>{keep(l.label)}</span>}
                {l.note && <span className="note">{keep(l.note)}</span>}
              </li>
            ))}
          </ul>
        </>
      )
    case 'archive':
      return (
        <>
          <Intro text={b.intro} />
          {b.groups.map((g) => (
            <details key={g.title} className="fold">
              <summary>
                {g.title} <span className="note">{g.items.length} expoziții și evenimente</span>
              </summary>
              <ol className="timeline">
                {g.items.map((i) => (
                  <li key={i.title}>
                    <p className="t-date">{keep(i.date)}</p>
                    <p>
                      <strong>{keep(i.title)}</strong>
                      {i.note && (
                        <>
                          <br />
                          {keep(i.note)}
                        </>
                      )}
                    </p>
                  </li>
                ))}
              </ol>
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

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => (
      <section key={i} id={b.anchor} className={`block block-${b.blockType}${b.tint ? ' is-tint' : ''}`}>
        <div className="wrap">
          {/* Beside a picture the title belongs with the text, so prose prints it itself. */}
          {b.heading && !(b.blockType === 'prose' && b.image) && <h2>{keep(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)

/** Front page: the palace across the whole width, the name under it, the hours beside the name. */
export async function HomeHero({ hero }: { hero: Hero }) {
  const m = await getMuseum()
  return (
    <section className="home">
      {hero.image && <Picture image={hero.image} eager sizes="100vw" />}
      <div className="wrap home-text">
        <h1>{keep(hero.title)}</h1>
        <div>
          {hero.lead && <p className="lead">{keep(hero.lead)}</p>}
          <OpenNow hours={m.hours} fallback="Deschis de marți până sâmbătă, 08:00–16:00" />
        </div>
      </div>
    </section>
  )
}

export const PageTitle: React.FC<{ hero: Hero }> = ({ hero }) => (
  <section className="wrap title">
    <h1>{keep(hero.title)}</h1>
    {hero.lead && (
      <p className="lead">
        <Inline text={hero.lead} />
      </p>
    )}
    <Actions links={hero.links} />
    {hero.image && (
      <figure>
        <Picture image={hero.image} eager sizes="(min-width: 1240px) 76rem, 100vw" />
        {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
      </figure>
    )}
  </section>
)
