import React from 'react'
import { EventStatus, UntilEnd } from '@/components/EventTime'
import { Photos } from '@/components/Photos'
import { A, Buttons, Mail, Phones, Picture, Section, type SectionProps, Text } from '@/components/ui'
import { getSite } from '@/data/site'
import { UI } from '@/i18n'
import type { Action, Lang, Media } from '@/types'
import { tel } from '@/utilities/site'

type Props = SectionProps & { lang: Lang }

const Paragraphs: React.FC<{ items?: string[]; lang: Lang }> = ({ items, lang }) =>
  items?.map((p) => (
    <p key={p}>
      <Text lang={lang}>{p}</Text>
    </p>
  ))

const Source: React.FC<{ children?: string; lang: Lang }> = ({ children, lang }) =>
  children ? (
    <p className="small source">
      <Text lang={lang}>{children}</Text>
    </p>
  ) : null

const List: React.FC<{ items: string[]; lang: Lang }> = ({ items, lang }) => (
  <ul className="marks">
    {items.map((i) => (
      <li key={i}>
        <Text lang={lang}>{i}</Text>
      </li>
    ))}
  </ul>
)

/** Text beside a photo. With `dates` it is an event, and disappears when the last day is over. */
export const Split = ({
  title,
  body,
  list,
  image,
  flip,
  source,
  actions,
  dates,
  lang,
  ...section
}: Props & { body?: string[]; list?: string[]; image: Media; flip?: boolean; source?: string; actions?: Action[]; dates?: { from: string; to: string } }) => {
  const block = (
    <Section lang={lang} {...section}>
      <div className={flip ? 'split flip' : 'split'}>
        <div className="split-text">
          {dates && <EventStatus lang={lang} {...dates} />}
          {title && <h2>{title}</h2>}
          <Paragraphs items={body} lang={lang} />
          {list && <List items={list} lang={lang} />}
          <Source lang={lang}>{source}</Source>
          <Buttons actions={actions} lang={lang} />
        </div>
        <Picture lang={lang} media={image} />
      </div>
    </Section>
  )
  return dates ? <UntilEnd to={dates.to}>{block}</UntilEnd> : block
}

export const Prose = ({ body, list, source, actions, lang, ...section }: Props & { body?: string[]; list?: string[]; source?: string; actions?: Action[] }) => (
  <Section lang={lang} {...section}>
    <div className="prose">
      <Paragraphs items={body} lang={lang} />
      {list && <List items={list} lang={lang} />}
      <Source lang={lang}>{source}</Source>
      <Buttons actions={actions} lang={lang} />
    </div>
  </Section>
)

/** A programme with fixed dates on the home page. It disappears when the last day is over. */
export const Event = ({ title, when, from, to, body, image, actions, lang }: Props & { title: string; when: string; from: string; to: string; body: string[]; image: Media; actions: Action[] }) => (
  <UntilEnd to={to}>
    <section className="event">
      <div className="wrap event-row">
        <Picture lang={lang} media={image} sizes="(min-width: 52rem) 24rem, 100vw" />
        <div className="split-text">
          <EventStatus from={from} lang={lang} to={to} />
          <h2>{title}</h2>
          <p className="event-when">{when}</p>
          <Paragraphs items={body} lang={lang} />
          <Buttons actions={actions} lang={lang} />
        </div>
      </div>
    </section>
  </UntilEnd>
)

export const Cards = ({ items, source, actions, lang, ...section }: Props & { items: { title: string; text: string; href?: string; image: Media }[]; source?: string; actions?: Action[] }) => (
  <Section lang={lang} {...section}>
    <ul className="cards">
      {items.map((c) => (
        <li key={c.title}>
          <Picture lang={lang} media={c.image} sizes="(min-width: 64rem) 17rem, (min-width: 38rem) 50vw, 100vw" />
          <h3>{c.href ? <a href={c.href}>{c.title}</a> : c.title}</h3>
          <p>
            <Text lang={lang}>{c.text}</Text>
          </p>
        </li>
      ))}
    </ul>
    <Source lang={lang}>{source}</Source>
    <Buttons actions={actions} lang={lang} />
  </Section>
)

/** An entry of a list that belongs to an event: it disappears after the day in `until`. */
const Until: React.FC<{ day?: string; children: React.ReactNode }> = ({ day, children }) => (day ? <UntilEnd to={day}>{children}</UntilEnd> : <>{children}</>)

type Fact = { term: string; text: string; until?: string }
const FactList: React.FC<{ items: Fact[]; lang: Lang }> = ({ items, lang }) => (
  <dl className="facts">
    {items.map((f) => (
      <Until day={f.until} key={f.term}>
        <div>
          <dt>{f.term}</dt>
          <dd>
            <Text lang={lang}>{f.text}</Text>
          </dd>
        </div>
      </Until>
    ))}
  </dl>
)
export const Facts = ({ items, source, actions, lang, ...section }: Props & { items: Fact[]; source?: string; actions?: Action[] }) => (
  <Section lang={lang} {...section}>
    <FactList items={items} lang={lang} />
    <Source lang={lang}>{source}</Source>
    <Buttons actions={actions} lang={lang} />
  </Section>
)

/** Programmes in a list: name, price, group size and season. Rows stack on a phone. */
export const Offers = ({ items, source, lang, ...section }: Props & { items: { title: string; href?: string; text: string; price?: string; meta?: string; until?: string }[]; source?: string }) => (
  <Section lang={lang} {...section}>
    <ul className="offers">
      {items.map((o) => (
        <Until day={o.until} key={o.title}>
          <li>
            <div>
              <h3>{o.href ? <a href={o.href}>{o.title}</a> : o.title}</h3>
              <p>
                <Text lang={lang}>{o.text}</Text>
              </p>
            </div>
            <p className="offer-meta">
              {o.price && <strong>{o.price}</strong>}
              {o.meta && <span>{o.meta}</span>}
            </p>
          </li>
        </Until>
      ))}
    </ul>
    <Source lang={lang}>{source}</Source>
  </Section>
)

type Part = { title: string; body?: string[]; items?: string[] }
/** One programme: the text and the day plan, with price, group size and the way to order beside them.
 *  With `dates` the way to order gives way to the link in `ended` when the last day is over. */
export const Program = async ({
  image,
  facts,
  dates,
  body,
  parts,
  phone,
  source,
  actions,
  ended,
  lang,
}: Props & {
  image?: Media
  facts: Fact[]
  dates?: { from: string; to: string }
  body: string[]
  parts?: Part[]
  phone?: string
  source?: string
  actions?: Action[]
  ended?: Action
}) => {
  const site = await getSite(lang)
  const t = UI[lang]
  const number = phone ?? site.phones[0]!.number
  const order = (
    <>
      <h2>{t.ask}</h2>
      <p className="program-phone">
        <a href={tel(number)}>{number}</a>
      </p>
      <p>
        <Mail address={site.email} />
      </p>
      <Buttons actions={[...(actions ?? []), ...(site.form ? [site.form] : [])]} lang={lang} />
    </>
  )
  const note = <Source lang={lang}>{source}</Source>
  return (
    <Section lang={lang}>
      <div className="program">
        <aside className="program-side">
          {dates && <EventStatus lang={lang} {...dates} />}
          <FactList items={facts} lang={lang} />
          {dates ? (
            <UntilEnd after={<Buttons actions={ended && [ended]} lang={lang} />} to={dates.to}>
              {order}
            </UntilEnd>
          ) : (
            order
          )}
        </aside>
        <div className="program-main">
          {image && <Picture eager lang={lang} media={image} />}
          <Paragraphs items={body} lang={lang} />
          {parts?.map((p) => (
            <div className="part" key={p.title}>
              <h2>{p.title}</h2>
              <Paragraphs items={p.body} lang={lang} />
              {p.items && <List items={p.items} lang={lang} />}
            </div>
          ))}
          {dates ? <UntilEnd to={dates.to}>{note}</UntilEnd> : note}
        </div>
      </div>
    </Section>
  )
}

export const Lists = ({ groups, source, lang, ...section }: Props & { groups: { title: string; text?: string; items: string[] }[]; source?: string }) => (
  <Section lang={lang} {...section}>
    <div className="lists">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          {g.text && (
            <p>
              <Text lang={lang}>{g.text}</Text>
            </p>
          )}
          <List items={g.items} lang={lang} />
        </div>
      ))}
    </div>
    <Source lang={lang}>{source}</Source>
  </Section>
)

/** The family guest houses in the village, as the organisation lists them. */
export const Houses = ({ rows, source, actions, lang, ...section }: Props & { rows: [string, string, string, string][]; source?: string; actions?: Action[] }) => {
  const t = UI[lang].houses
  return (
    <Section lang={lang} {...section}>
      <div className="table-box">
        <table className="houses">
          <thead>
            <tr>
              <th scope="col">{t.host}</th>
              <th scope="col">{t.places}</th>
              <th scope="col">{t.rooms}</th>
              <th scope="col">{t.note}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([host, places, rooms, note]) => (
              <tr key={host}>
                <th scope="row">{host}</th>
                <td data-label={t.places}>{places}</td>
                <td data-label={t.rooms}>{rooms}</td>
                <td className={note ? 'note' : 'note empty'}>{note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Source lang={lang}>{source}</Source>
      <Buttons actions={actions} lang={lang} />
    </Section>
  )
}

export const Gallery = ({ images, note, actions, lang, ...section }: Props & { images: Media[]; note?: string; actions?: Action[] }) => (
  <Section lang={lang} {...section}>
    <Photos images={images} lang={lang} />
    <Source lang={lang}>{note}</Source>
    <Buttons actions={actions} lang={lang} />
  </Section>
)

/** The ways to book that the organisation has today: its own form, phone, e-mail. Never a form of ours. */
export const Booking = async ({
  form,
  phoneText,
  emailText,
  lang,
  ...section
}: Props & { form?: { title: string; body: string[]; action: Action }; phoneText: string; emailText: string }) => {
  const site = await getSite(lang)
  const t = UI[lang]
  return (
    <Section lang={lang} {...section}>
      <div className={form ? 'booking' : 'booking booking-two'}>
        {form && (
          <div className="booking-main">
            <h2>{form.title}</h2>
            <Paragraphs items={form.body} lang={lang} />
            <Buttons actions={[form.action]} lang={lang} />
          </div>
        )}
        <div>
          <h2>{t.phones}</h2>
          <p>{phoneText}</p>
          <Phones phones={site.phones.slice(0, 2)} />
        </div>
        <div>
          <h2>{t.email}</h2>
          <p>{emailText}</p>
          <p>
            <Mail address={site.email} />
          </p>
        </div>
      </div>
    </Section>
  )
}

export const Contact = async ({ image, title, extra, links, lang, ...section }: Props & { image: Media; extra?: Fact[]; links?: Action[] }) => {
  const site = await getSite(lang)
  const t = UI[lang]
  return (
    <Section lang={lang} {...section}>
      <div className="split contact">
        <div className="split-text">
          {title && <h2>{title}</h2>}
          <address>
            {site.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <Phones phones={[...site.phones, ...(extra ?? []).map((e) => ({ label: e.term, number: e.text }))]} />
          <p>
            <Mail address={site.email} />
          </p>
          <ul className="plain-links">
            {[{ label: t.mapLink, href: site.mapUrl }, ...(links ?? [])].map((l) => (
              <li key={l.href}>
                <A href={l.href} lang={lang}>
                  {l.label}
                </A>
              </li>
            ))}
          </ul>
        </div>
        <Picture lang={lang} media={image} />
      </div>
    </Section>
  )
}

/** Something the organisation still has to supply. */
export const Gap = ({ text, lang }: { text: string; lang: Lang }) => (
  <div className="gap-band">
    <div className="wrap">
      <p className="gap">
        <strong>{UI[lang].gap}</strong> <Text lang={lang}>{text}</Text>
      </p>
    </div>
  </div>
)
