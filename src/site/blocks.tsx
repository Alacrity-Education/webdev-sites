import Link from 'next/link'
import React from 'react'

import { Card, mapsLink, SectionBody, Tel, WeekHours } from './Bits'
import { getEvents, getLocations } from './data'
import { formatRange } from './dates'
import { Go } from './Go'
import { Photo } from './Photo'
import { Tiles } from './Tiles'
import { TodayStatus, TodayTitle } from './Today'
import { Todo } from './Todo'
import type { Block, SiteEvent } from './types'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Hero = ({ title, text, link, image }: Of<'hero'>) => (
  <section className="hero">
    <div className="hero-text">
      <h1>{title}</h1>
      <p>{text}</p>
      <Go {...link} className="btn btn-light" />
    </div>
    <Photo media={image} priority sizes="(min-width: 60rem) 64vw, 100vw" />
  </section>
)

const Today = async () => (
  <section className="tint">
    <div className="wrap block today">
      <TodayTitle />
      <ul>
        {(await getLocations()).map((l) => (
          <li key={l.slug}>
            <h3>
              <Link href={`/muzee/${l.slug}`}>{l.short}</Link>
            </h3>
            {l.week ? (
              <>
                <TodayStatus week={l.week} />
                <WeekHours week={l.week} />
              </>
            ) : (
              <p className="note">Program de completat de muzeu</p>
            )}
            <p>{l.address}</p>
            {l.phone && <Tel phone={l.phone} />}
          </li>
        ))}
      </ul>
      <p className="note">
        De sărbători și înaintea unui drum mai lung, sunați ca să confirmați programul.{' '}
        <Link href="/program-si-tarife">Program și tarife la toate muzeele</Link>
      </p>
    </div>
  </section>
)

const Museums = async ({ title }: Of<'museums'>) => (
  <section className="wrap block" id="muzee">
    <h2>{title}</h2>
    <ul className="cards">
      {(await getLocations()).map((l) => (
        <Card key={l.slug} href={`/muzee/${l.slug}`} title={l.name} text={l.text} image={l.image} />
      ))}
    </ul>
  </section>
)

const Feature = ({ title, text, link, images }: Of<'feature'>) => (
  <section className="wrap block feature">
    <div>
      <h2>{title}</h2>
      <p className="lead">{text}</p>
      <Go {...link} className="btn" />
    </div>
    <Tiles images={images} kind="works" />
  </section>
)

const BigQuote = ({ text, by, link, image }: Of<'quote'>) => (
  <section className="bigquote">
    <Photo media={image} />
    <div>
      <blockquote>
        <p>{text}</p>
        <footer>{by}</footer>
      </blockquote>
      <Go {...link} className="btn btn-light" />
    </div>
  </section>
)

const EventItem = ({ e }: { e: SiteEvent }) => (
  <li>
    <p className="ev-when">
      <time dateTime={e.start}>{formatRange(e.start, e.end)}</time>
      {e.time && <span>{e.time}</span>}
    </p>
    <div>
      <h3>{e.title}</h3>
      {e.place && <p className="note">{e.place}</p>}
      <p>{e.text}</p>
      <Go href={e.source} label="Anunțul muzeului" />
    </div>
  </li>
)

const Events = async ({ mode, title, text, link, id }: Of<'events'>) => {
  const all = await getEvents()
  return (
    <section className="wrap block" id={id}>
      <h2>{title}</h2>
      {text && <p className="lead">{text}</p>}
      <ul className="ev">
        {(mode === 'latest' ? all.slice(0, 3) : all).map((e) => (
          <EventItem key={e.id} e={e} />
        ))}
      </ul>
      {link && <Go {...link} className="btn btn-line" />}
    </section>
  )
}

const Text = ({ id, image, tint, blockType: _, ...section }: Of<'text'>) => (
  <section className={tint ? 'tint' : undefined} id={id}>
    <div className={image ? 'wrap block text has-image' : 'wrap block text'}>
      <div className="col">
        <SectionBody {...section} />
      </div>
      {image && <Photo media={image} caption sizes="(min-width: 60rem) 40vw, 100vw" />}
    </div>
  </section>
)

const TileBlock = ({ id, title, text, images, kind }: Of<'tiles'>) => (
  <section className="wrap block" id={id}>
    {title && <h2>{title}</h2>}
    {text && <p className="lead">{text}</p>}
    <Tiles images={images} kind={kind} />
  </section>
)

const Letters = ({ title, text, links }: Of<'letters'>) => (
  <section className="tint" id="index">
    <div className="wrap block">
      <h2>{title}</h2>
      <p className="lead">{text}</p>
      <ul className="letters">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} rel="noopener">
              <span className="sr-only">Litera </span>
              {l.label}
              <span className="sr-only"> (site extern)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

const Roll = ({ title, text, years, link }: Of<'roll'>) => (
  <section className="wrap block">
    <h2>{title}</h2>
    <p className="lead">{text}</p>
    <dl className="roll">
      {years.map((y) => (
        <div key={y.year}>
          <dt>{y.year}</dt>
          <dd>
            <ul>
              {y.names.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
    <Go {...link} className="btn btn-line" />
  </section>
)

const Videos = ({ items, link }: Of<'videos'>) => (
  <section className="wrap block">
    <ul className="ev">
      {items.map((v) => (
        <li key={v.title}>
          <p className="ev-when">{v.when}</p>
          <div>
            <h3>{v.title}</h3>
            <ul className="inline">
              {v.ids.map((id, i) => (
                <li key={id}>
                  <Go
                    href={`https://www.youtube.com/watch?v=${id}`}
                    label={v.ids.length > 1 ? `Partea ${i + 1}` : 'Vezi pe YouTube'}
                    aria-label={`${v.ids.length > 1 ? `Partea ${i + 1}, pe YouTube` : 'Vezi pe YouTube'}: ${v.title}`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
    <Go {...link} className="btn btn-line" />
  </section>
)

const HoursTable = async () => (
  <section className="wrap block" id="program">
    <h2>Program</h2>
    <ul className="rows">
      {(await getLocations()).map((l) => (
        <li key={l.slug}>
          <h3>
            <Link href={`/muzee/${l.slug}`}>{l.name}</Link>
          </h3>
          <div>
            {l.week && (
              <>
                <WeekHours week={l.week} />
                <TodayStatus week={l.week} />
              </>
            )}
            {l.hoursTodo && <Todo text={l.hoursTodo} />}
          </div>
          <p>
            {l.address}
            <br />
            {l.phone && <Tel phone={l.phone} />}
          </p>
        </li>
      ))}
    </ul>
  </section>
)

const COLUMNS = [
  ['adult', 'Adulți'],
  ['pupil', 'Preșcolari, elevi, studenți'],
  ['senior', 'Pensionari'],
  ['photo', 'Taxă foto'],
  ['video', 'Taxă video'],
  ['guide', 'Ghidaj, la cerere'],
] as const

const PriceTable = async () => (
  <section className="tint" id="tarife">
    <div className="wrap block">
      <h2>Tarife</h2>
      <table className="prices">
        <thead>
          <tr>
            <th scope="col">Muzeu</th>
            {COLUMNS.map(([k, label]) => (
              <th scope="col" key={k}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(await getLocations()).map((l) => (
            <tr key={l.slug}>
              <th scope="row">
                {l.short}
                {l.prices && <span className="note">{l.prices.title}</span>}
                {l.prices?.note && <span className="note">{l.prices.note}</span>}
              </th>
              {l.prices ? (
                COLUMNS.map(([k, label]) => (
                  <td key={k} data-label={label}>
                    {l.prices![k] ?? <span className="note">nu este publicată</span>}
                  </td>
                ))
              ) : (
                <td colSpan={COLUMNS.length}>
                  <Todo text={l.pricesTodo ?? 'tarifele'} />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
)

const Contacts = async () => (
  <section className="wrap block">
    <ul className="contacts">
      {(await getLocations()).map((l) => (
        <li key={l.slug}>
          <h2>{l.name}</h2>
          <address>
            <p>{l.address}, Fălticeni</p>
            {l.phone && (
              <p>
                <Tel phone={l.phone} />
              </p>
            )}
            {l.email && (
              <p>
                <a href={`mailto:${l.email}`}>{l.email}</a>
              </p>
            )}
          </address>
          {l.phoneTodo && <Todo text={l.phoneTodo} />}
          <ul className="inline">
            <li>
              <Go href={mapsLink(l.mapsQuery)} label="Hartă" aria-label={`${l.short} pe Google Maps`} />
            </li>
            {l.facebook && (
              <li>
                <Go href={l.facebook} label="Facebook" aria-label={`${l.short} pe Facebook`} />
              </li>
            )}
            {l.website && (
              <li>
                <Go {...l.website} label="Site oficial" aria-label={`${l.short}, site oficial`} />
              </li>
            )}
          </ul>
        </li>
      ))}
    </ul>
  </section>
)

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => {
      switch (b.blockType) {
        case 'hero': return <Hero key={i} {...b} />
        case 'today': return <Today key={i} />
        case 'museums': return <Museums key={i} {...b} />
        case 'feature': return <Feature key={i} {...b} />
        case 'quote': return <BigQuote key={i} {...b} />
        case 'events': return <Events key={i} {...b} />
        case 'text': return <Text key={i} {...b} />
        case 'tiles': return <TileBlock key={i} {...b} />
        case 'letters': return <Letters key={i} {...b} />
        case 'roll': return <Roll key={i} {...b} />
        case 'videos': return <Videos key={i} {...b} />
        case 'hours': return <HoursTable key={i} />
        case 'prices': return <PriceTable key={i} />
        case 'contacts': return <Contacts key={i} />
        default:
          throw new Error(`content/pages: blockType necunoscut "${(b as { blockType: string }).blockType}"`)
      }
    })}
  </>
)
