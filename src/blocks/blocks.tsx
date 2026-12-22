import React from 'react'

import { getNews, getTrails } from '@/site/data'
import { CopyButton, EventList, PublicHours } from '@/site/live'
import { ParkMap } from '@/site/ParkMap'
import { TrailExplorer } from '@/site/TrailExplorer'
import type { Img, LinkItem, NewsDoc } from '@/site/types'
import { A, Actions, Paras, Photo, Rich, Waymark } from '@/site/ui'
import { formatDate } from '@/utilities/dates'

type SectionProps = {
  id?: string
  title?: string
  intro?: string[]
  tone?: 'pale'
  children?: React.ReactNode
}

/** Every block below the page head: one heading, an optional intro, then its content. */
const Section: React.FC<SectionProps> = ({ id, title, intro, tone, children }) => (
  <section className={tone ? `section ${tone}` : 'section'} id={id}>
    <div className="wrap">
      {title && <h2>{title}</h2>}
      {intro && (
        <div className="intro">
          <Paras items={intro} />
        </div>
      )}
      {children}
    </div>
  </section>
)

export const HomeHero: React.FC<{
  title: string
  motto: string
  text: string
  image: Img
  actions: LinkItem[]
}> = ({ title, motto, text, image, actions }) => (
  <section className="hero">
    <Photo eager img={image} sizes="(max-width: 800px) 150vw, 100vw" />
    <div className="hero-panel">
      <h1>{title}</h1>
      <p className="motto">{motto}</p>
      <p>{text}</p>
      <Actions items={actions} />
    </div>
  </section>
)

export const PageHead: React.FC<{
  title: string
  lead?: string
  links?: LinkItem[]
}> = ({ title, lead, links }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && (
        <p className="lead">
          <Rich text={lead} />
        </p>
      )}
      {links && (
        <nav aria-label="Pe această pagină">
          <ul className="toc">
            {links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  </div>
)

export const Visit: React.FC<{
  title: string
  prices: { price: string; unit: string; label: string }[]
  note: string
  park: { title: string; text: string }
  office: { title: string; text: string }
  actions: LinkItem[]
}> = ({ title, prices, note, park, office, actions }) => (
  <Section title={title}>
    <div className="visit">
      <div className="visit-prices">
        {prices.map((p) => (
          <p key={p.label}>
            <span className="visit-label">{p.label}</span>
            <strong>{p.price}</strong> {p.unit}
          </p>
        ))}
        <p className="note">
          <Rich text={note} />
        </p>
      </div>
      <div>
        <h3>{park.title}</h3>
        <p>
          <Rich text={park.text} />
        </p>
      </div>
      <div>
        <h3>{office.title}</h3>
        <PublicHours />
        <p>
          <Rich text={office.text} />
        </p>
      </div>
    </div>
    <Actions items={actions} />
  </Section>
)

export const Prose: React.FC<SectionProps & { text: string[]; actions?: LinkItem[] }> = ({
  text,
  actions,
  ...s
}) => (
  <Section {...s}>
    <div className="prose">
      <Paras items={text} />
    </div>
    <Actions items={actions} />
  </Section>
)

export const Split: React.FC<
  SectionProps & {
    text: string[]
    image: Img
    caption?: string
    portrait?: boolean
    flip?: boolean
    actions?: LinkItem[]
  }
> = ({ id, title, tone, text, image, caption, portrait, flip, actions }) => (
  <Section id={id} tone={tone}>
    <div className="split" data-flip={flip || undefined} data-portrait={portrait || undefined}>
      <div>
        <h2>{title}</h2>
        <Paras items={text} />
        <Actions items={actions} />
      </div>
      <figure>
        <Photo img={image} sizes="(max-width: 800px) 100vw, 600px" />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    </div>
  </Section>
)

export const Facts: React.FC<
  SectionProps & { items: { label: string; value: string }[]; big?: boolean; note?: string }
> = ({ items, big, note, ...s }) => (
  <Section {...s}>
    <dl className={big ? 'facts big' : 'facts'}>
      {items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>
            <Rich text={f.value} />
          </dd>
        </div>
      ))}
    </dl>
    {note && (
      <p className="note">
        <Rich text={note} />
      </p>
    )}
  </Section>
)

export const Table: React.FC<
  SectionProps & { columns: string[]; rows: string[][]; note?: string[] }
> = ({ columns, rows, note, ...s }) => (
  <Section {...s}>
    <table>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) =>
              i ? (
                <td data-label={columns[i]} key={i}>
                  <Rich text={c} />
                </td>
              ) : (
                <th key={i} scope="row">
                  <Rich text={c} />
                </th>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
    {note && (
      <div className="note">
        <Paras items={note} />
      </div>
    )}
  </Section>
)

export const Documents: React.FC<SectionProps & { items: LinkItem[]; after?: string[] }> = ({
  items,
  after,
  ...s
}) => (
  <Section {...s}>
    <ul className="docs">
      {items.map((d) => (
        <li key={d.label}>
          <A href={d.href}>{d.label}</A>
          {d.note && <span>{d.note}</span>}
        </li>
      ))}
    </ul>
    {after && (
      <div className="note">
        <Paras items={after} />
      </div>
    )}
  </Section>
)

type Item = { id?: string; title: string; meta?: string; text?: string[]; links?: LinkItem[] }
export const List: React.FC<SectionProps & { items: Item[]; cols?: 2 | 3; actions?: LinkItem[] }> = ({
  items,
  cols = 3,
  actions,
  ...s
}) => (
  <Section {...s}>
    <div className={`list cols-${cols}`}>
      {items.map((it) => (
        <article id={it.id} key={it.title}>
          <h3>{it.title}</h3>
          {it.meta && <p className="meta">{it.meta}</p>}
          <Paras items={it.text} />
          {it.links && (
            <ul className="docs">
              {it.links.map((l) => (
                <li key={l.label}>
                  <A href={l.href}>{l.label}</A>
                  {l.note && <span>{l.note}</span>}
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
    <Actions items={actions} />
  </Section>
)

/** What is allowed and what is not, side by side. */
export const Permit: React.FC<SectionProps & { yes: string[]; no: string[] }> = ({
  yes,
  no,
  ...s
}) => (
  <Section {...s}>
    <div className="permit">
      <div>
        <h3>Se poate</h3>
        <ul className="yes">
          {yes.map((t) => (
            <li key={t}>
              <Rich text={t} />
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Nu se poate</h3>
        <ul className="no">
          {no.map((t) => (
            <li key={t}>
              <Rich text={t} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
)

export const Faq: React.FC<SectionProps & { items: { q: string; a: string[] }[] }> = ({
  items,
  ...s
}) => (
  <Section {...s}>
    <div className="faq">
      {items.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <div>
            <Paras items={f.a} />
          </div>
        </div>
      ))}
    </div>
  </Section>
)

export const Gallery: React.FC<SectionProps & { images: { media: Img; caption?: string }[] }> = ({
  images,
  ...s
}) => (
  <Section {...s}>
    <div className="gallery">
      {images.map(({ media, caption }) => (
        <figure key={media.id}>
          <a href={media.url}>
            <Photo img={media} sizes="(max-width: 640px) 100vw, 580px" />
          </a>
          <figcaption>{caption ?? media.alt}</figcaption>
        </figure>
      ))}
    </div>
  </Section>
)

const Article: React.FC<{ n: NewsDoc }> = ({ n }) => (
  <article id={n.slug}>
    <p className="meta">
      <time dateTime={n.date}>{formatDate(n.date)}</time>
    </p>
    <div>
      <h3>{n.title}</h3>
      <Paras items={n.text} />
      <p>
        <A href={n.source}>
          {n.group === 'selectie' ? 'Documentele, pe site-ul oficial' : 'Anunțul pe site-ul oficial'}
        </A>
      </p>
    </div>
  </article>
)

const GROUPS = [
  { group: 'parc', label: 'Din parc' },
  { group: 'selectie', label: 'Selecție de parteneri' },
] as const

/** `group` shows whole notices; `limit` only the newest titles of each group. */
export const News = async ({
  group,
  limit,
  actions,
  ...s
}: SectionProps & { group?: NewsDoc['group']; limit?: number; actions?: LinkItem[] }) => {
  const all = await getNews()
  return (
    <Section {...s}>
      {limit ? (
        <div className="list cols-2">
          {GROUPS.map(({ group: g, label }) => (
            <div key={g}>
              <h3>{label}</h3>
              <ul className="news-short">
                {all
                  .filter((n) => n.group === g)
                  .slice(0, limit)
                  .map((n) => (
                    <li key={n.id}>
                      <time dateTime={n.date}>{formatDate(n.date)}</time>
                      <A href={`/anunturi#${n.slug}`}>{n.title}</A>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className="news">
          {all.filter((n) => n.group === group).map((n) => (
            <Article key={n.id} n={n} />
          ))}
        </div>
      )}
      <Actions items={actions} />
    </Section>
  )
}

export const Events = async ({ checked }: { checked: string }) => {
  const docs = (await getNews()).filter((n) => n.event)
  return (
    <EventList
      checked={checked}
      events={docs.map((n) => ({ ...n.event!, title: n.title, href: `/anunturi#${n.slug}` }))}
    />
  )
}

export const Trails = async ({
  short,
  actions,
  ...s
}: SectionProps & { short?: boolean; actions?: LinkItem[] }) => {
  const trails = await getTrails()
  return (
    <Section {...s}>
      {short ? (
        <div className="trails-short">
          <ul>
            {trails
              .filter((t) => t.length)
              .slice(0, 5)
              .map((t) => (
                <li key={t.id}>
                  <A href={`/trasee#${t.key}`}>
                    <Waymark mark={t.mark} />
                    <span>
                      <strong>{t.name}</strong>
                      <span>
                        {t.length} · {t.time}
                      </span>
                    </span>
                  </A>
                </li>
              ))}
          </ul>
          <ParkMap start="centru" trails={trails} />
        </div>
      ) : (
        <TrailExplorer trails={trails} />
      )}
      <Actions items={actions} />
    </Section>
  )
}

export const ZoneMap: React.FC<SectionProps & { note?: string }> = ({ note, ...s }) => (
  <Section {...s}>
    <ParkMap start="parc" />
    {note && (
      <p className="note">
        <Rich text={note} />
      </p>
    )}
  </Section>
)

export const HoursTable: React.FC<SectionProps & { rows: string[][]; note?: string }> = ({
  rows,
  note,
  ...s
}) => (
  <Section {...s}>
    <PublicHours />
    <dl className="facts">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>
            <Rich text={v!} />
          </dd>
        </div>
      ))}
    </dl>
    {note && (
      <p className="note">
        <Rich text={note} />
      </p>
    )}
  </Section>
)

export const Payment: React.FC<{
  online: { title: string; text: string; action: LinkItem }
  transfer: { title: string; text: string; iban: string; rows: string[][] }
}> = ({ online, transfer }) => (
  <Section>
    <div className="list cols-2">
      <article>
        <h2>{online.title}</h2>
        <p>
          <Rich text={online.text} />
        </p>
        <Actions items={[online.action]} />
      </article>
      <article>
        <h2>{transfer.title}</h2>
        <p>
          <Rich text={transfer.text} />
        </p>
        <p className="iban">{transfer.iban.replace(/(.{4})(?=.)/g, '$1 ')}</p>
        <CopyButton label="Copiază contul" text={transfer.iban} />
        <dl className="facts">
          {transfer.rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>
                <Rich text={v!} />
              </dd>
            </div>
          ))}
        </dl>
      </article>
    </div>
  </Section>
)

export const Placeholder: React.FC<SectionProps & { text: string }> = ({ text, ...s }) => (
  <Section {...s}>
    <p>
      <mark className="placeholder">{text}</mark>
    </p>
  </Section>
)
