import React from 'react'
import { getCategories, getCompany, getListings, getTeam } from '@/data/site'
import { day, offers, tel, tight } from '@/site/strings'
import type { Action, Block, Deal, Fact, Media, Person } from '@/types'
import { ListingsView, SavedView } from './ListingsView'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'
import { Tower } from './Tower'

type Base = { title?: string; text?: string[]; tone?: 'pale'; id?: string }

const Section: React.FC<Base & { children?: React.ReactNode }> = ({ title, text, tone, id, children }) => (
  <section className={tone ? `band ${tone}` : 'band'} id={id}>
    <div className="wrap">
      {title && (
        <div className="section-head">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
      )}
      {children}
    </div>
  </section>
)

const Points: React.FC<Base & { items: Fact[]; actions?: Action[] }> = ({ items, actions, ...s }) => (
  <Section {...s}>
    <dl className="points">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{joined(i.label)}</dt>
          <dd>
            <Md>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
    <Buttons actions={actions} />
  </Section>
)

/** Label and text in two columns; `amounts` sets the second in bold on the right. */
const Rows: React.FC<Base & { items: Fact[]; amounts?: boolean; note?: string; actions?: Action[] }> = ({ items, amounts, note, actions, ...s }) => (
  <Section {...s}>
    <dl className={amounts ? 'rows amounts' : 'rows'}>
      {items.map((i, n) => (
        <div key={n}>
          <dt>
            <Md>{i.label}</Md>
          </dt>
          <dd>
            <Md>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
    {note && (
      <p className="source">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)

const Marks: React.FC<Base & { list: string[]; ordered?: boolean; actions?: Action[] }> = ({ list, ordered, actions, ...s }) => {
  const List = ordered ? 'ol' : 'ul'
  return (
    <Section {...s}>
      <List className={ordered ? 'numbered' : 'marks'}>
        {list.map((i) => (
          <li key={i}>
            <Md>{i}</Md>
          </li>
        ))}
      </List>
      <Buttons actions={actions} />
    </Section>
  )
}

/** The six kinds of property, each with the number of offers for sale and to let. */
const DEALS: Record<Deal, { root: string; list: string; label: string }> = {
  v: { root: '/vanzari', list: 'de_vanzare', label: 'de vânzare' },
  i: { root: '/inchirieri', list: 'de_inchiriat', label: 'de închiriat' },
}
const ROOMS = [['1', 'Garsoniere'], ['2', '2 camere'], ['3', '3 camere'], ['4', '4 camere']] as const
const Ledger = async ({ deal, ...s }: Base & { deal?: Deal }) => {
  const cats = await getCategories()
  const { lists, date } = getListings()
  const deals = deal ? [deal] : (['v', 'i'] as const)
  return (
    <Section {...s}>
      <ul className="ledger">
        {cats.map((c) => (
          <li key={c.key}>
            <Picture media={{ ...c.image, alt: '' }} />
            <div className="ledger-name">
              <h3>{c.label}</h3>
              {c.key === 'apartament' && (
                <p>
                  {deals.map((d) => (
                    <span key={d}>
                      {deals.length > 1 && (d === 'v' ? 'Vânzare: ' : 'Închiriere: ')}
                      {ROOMS.map(([n, label]) => (
                        <A href={`${DEALS[d].root}/${c.slug}?camere=${n}`} key={n}>
                          {tight(label)}
                        </A>
                      ))}
                    </span>
                  ))}
                </p>
              )}
            </div>
            <p className="ledger-deals">
              {deals.map((d) => (
                <A href={`${DEALS[d].root}/${c.slug}`} key={d}>
                  <strong>{lists[`${c.key}/${DEALS[d].list}`]!.length}</strong> {DEALS[d].label}
                  <span className="sr">, {c.label.toLowerCase()}</span>
                </A>
              ))}
            </p>
          </li>
        ))}
      </ul>
      <p className="source">Numărul de oferte din București la {day(date)}.</p>
    </Section>
  )
}

/** One list of offers, with filters. */
const ListingsBlock: React.FC<{ list: string; deal?: Deal; official: string; note: string }> = ({ list, deal, official, note }) => {
  const { lists, date } = getListings()
  const all = lists[list]!
  return (
    <Section>
      <p className="lead list-note">
        {offers(all.length).replace(/^./, (c) => c.toUpperCase())} la {day(date)}. {note}
      </p>
      <ListingsView all={all} deal={deal} kind={list.split('/')[0]!} />
      <p className="source">
        <A href={official}>Lista la zi, pe site-ul agenției</A>
      </p>
    </Section>
  )
}
const Saved = () => (
  <Section>
    <SavedView />
  </Section>
)

/** Exclusive offers. Each has its own page. */
type Exclusive = { title: string; place: string; price: string; extra?: string; facts: string[]; href: string; image?: Media }
const Featured: React.FC<Base & { items: Exclusive[]; actions?: Action[] }> = ({ items, actions, ...s }) => {
  const H = s.title ? 'h3' : 'h2'
  return (
    <Section {...s}>
      <ul className="cards featured">
        {items.map((o) => (
          <li className="card" key={o.href}>
            <H>
              <A href={o.href}>
                <span className="card-photo">
                  {o.image ? <Picture media={o.image} /> : <Tower />}
                </span>
                <span className="card-title">{joined(o.title)}</span>
              </A>
            </H>
            <p>{o.place}</p>
            <p>{tight(o.facts.join(', '))}</p>
            <p className="card-price">
              {tight(o.price)}
              {o.extra && <span>{o.extra}</span>}
            </p>
          </li>
        ))}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}

/** A yellow strip for owners, with the logo's tower. */
const Band: React.FC<{ title: string; text: string[]; actions: Action[] }> = ({ title, text, actions }) => (
  <section className="yellow">
    <div className="wrap">
      <div className="stack">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <Tower />
    </div>
  </section>
)

const Portrait: React.FC<{ person: Person }> = ({ person }) => (
  <span className="portrait">{person.photo ? <Picture media={person.photo} /> : <Tower />}</span>
)
const Team = async (s: Base) => (
  <Section {...s}>
    <ul className="team">
      {(await getTeam()).map((p) => (
        <li key={p.name}>
          <Portrait person={p} />
          <div>
            <h3>{p.name}</h3>
            <p>{p.role}</p>
            <a className="phone" href={tel(p.phone)}>
              {tight(p.phone)}
            </a>
            {p.offers && (
              <A href={p.offers}>
                Oferte<span className="sr"> {p.name}</span>
              </A>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** The page of one exclusive offer. */
type Offer = { id: number; place: string; street?: string; price: string; extra?: string; facts: Fact[]; text: string[]; photos: Media[]; agent: string; official: string; category: Action }
const Property = async ({ offer: o }: { offer: Offer }) => {
  const agent = (await getTeam()).find((p) => p.name === o.agent)
  if (!agent) throw new Error(`content/pages: "${o.agent}" is not in content/globals/team.json`)
  return (
    <section className="band property">
      <div className="wrap">
        <div>
          {o.photos.length ? (
            <Photos images={o.photos} look="photos-lead" />
          ) : (
            <p className="no-photos">
              <Tower />
              Fotografii: la agent
            </p>
          )}
        </div>
        <aside>
          <p className="big">
            {tight(o.price)}
            {o.extra && <span>{o.extra}</span>}
          </p>
          <dl className="rows">
            {[{ label: 'Adresă', text: [o.place, o.street].filter(Boolean).join(', ') }, ...o.facts, { label: 'ID ofertă', text: String(o.id) }].map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.label === 'ID ofertă' ? f.text : tight(f.text)}</dd>
              </div>
            ))}
          </dl>
          <div className="agent">
            <Portrait person={agent} />
            <div>
              <h2>{agent.name}</h2>
              <p>{agent.role}</p>
            </div>
          </div>
          <p className="actions">
            <a className="btn" href={tel(agent.phone)}>
              Sunați: {tight(agent.phone)}
            </a>
            <A className="btn btn-line" href={o.official}>
              Mesaj către agent
            </A>
          </p>
          <p className="source">Ofertă și preț la {day(getListings().date)}. Sunați înainte de vizionare.</p>
          <p className="back">
            <A href="/exclusivitati">Toate exclusivitățile</A>
            <A href={o.category.href}>{o.category.label}</A>
          </p>
        </aside>
        <div className="stack property-text">
          <h2>Descriere</h2>
          <Paragraphs text={o.text} />
        </div>
      </div>
    </section>
  )
}

/** The closing strip with the ways to reach the company. */
const Ask = async ({ title, text }: { title: string; text: string }) => {
  const c = await getCompany()
  return (
    <section className="ask">
      <div className="wrap">
        <div className="stack">
          <h2>{joined(title)}</h2>
          <p>{joined(text)}</p>
        </div>
        <div className="stack">
          <a className="ask-phone" href={tel(c.phones[0]!)}>
            {tight(c.phones[0]!)}
          </a>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
            <br />
            {tight(`${c.street}, ${c.place}, ${c.city}`)}
          </p>
        </div>
      </div>
    </section>
  )
}

const Contact = async () => {
  const c = await getCompany()
  return (
    <Section>
      <dl className="rows">
        <div>
          <dt>Telefon</dt>
          <dd>
            {c.phones.map((p) => (
              <a className="phone big" href={tel(p)} key={p}>
                {tight(p)}
              </a>
            ))}
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a className="phone" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            {tight(`${c.street}, ${c.place}, ${c.city}`)}
            <br />
            <A href={c.map}>Vedeți pe hartă</A>
          </dd>
        </div>
        <div>
          <dt>Program</dt>
          <dd>
            <strong>De completat:</strong> zilele și orele de lucru. Sunați înainte de a veni la agenție.
          </dd>
        </div>
        <div>
          <dt>Comision</dt>
          <dd>
            <strong>De completat:</strong> comisionul agenției. Întrebați la telefon înainte de vizionare.
          </dd>
        </div>
        <div>
          <dt>Date juridice</dt>
          <dd>
            Sediu social: Str. Paisului nr. 10, parter, sector 4, București
            <br />
            CUI RO 12911234
          </dd>
        </div>
      </dl>
    </Section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  ask: Ask,
  band: Band,
  contact: Contact,
  featured: Featured,
  ledger: Ledger,
  listings: ListingsBlock,
  marks: Marks,
  points: Points,
  property: Property,
  rows: Rows,
  saved: Saved,
  team: Team,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
