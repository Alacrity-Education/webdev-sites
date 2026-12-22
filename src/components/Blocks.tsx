import React from 'react'
import { getCompany } from '@/data/site'
import { tel, tight } from '@/site/strings'
import type { Action, Block, Fact, Media } from '@/types'
import { Floors } from './Floors'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'

type Base = { title?: string; text?: string[]; tone?: 'pale'; id?: string }

const Section: React.FC<Base & { children?: React.ReactNode }> = ({ title, text, tone, id, children }) => (
  <section className={tone ? `band ${tone}` : 'band'} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={text} />
        </div>
      )}
      {children}
    </div>
  </section>
)

const Rows: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="rows">
    {items.map((i) => (
      <div key={i.label}>
        <dt>{joined(i.label)}</dt>
        <dd>
          <Md>{i.text}</Md>
        </dd>
      </div>
    ))}
  </dl>
)

const Note: React.FC<{ children?: string }> = ({ children }) =>
  children ? (
    <p className="source">
      <Md>{children}</Md>
    </p>
  ) : null

/** The four places, each with a photo, what is on offer and the published areas. */
type Place = { title: string; offer: string; text: string; href: string; image: Media; facts: Fact[] }
const Places: React.FC<Base & { items: Place[]; note?: string }> = ({ items, note, ...s }) => (
  <Section {...s}>
    <ul className="places">
      {items.map((i) => (
        <li className="place" key={i.href}>
          <Picture media={i.image} />
          <div className="place-text">
            <h3>
              <A href={i.href}>{i.title}</A>
            </h3>
            <p className="offer">{i.offer}</p>
            <p>
              <Md>{i.text}</Md>
            </p>
            <Rows items={i.facts} />
          </div>
        </li>
      ))}
    </ul>
    <Note>{note}</Note>
  </Section>
)

const Split: React.FC<Base & { image: Media; flip?: boolean; note?: string; list?: string[]; rows?: Fact[]; actions?: Action[] }> = ({
  image, flip, note, list, rows, actions, title, text, ...s
}) => (
  <Section {...s}>
    <div className={flip ? 'split split-flip' : 'split'}>
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        {list && (
          <ul className="ticks">
            {list.map((i) => (
              <li key={i.slice(0, 24)}>
                <Md>{i}</Md>
              </li>
            ))}
          </ul>
        )}
        {rows && <Rows items={rows} />}
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={image} />
        {note && <figcaption>{note}</figcaption>}
      </figure>
    </div>
  </Section>
)

/** Lists under small headings, or one list, or rows of label and text. */
type Group = { title: string; list: string[] }
const Details: React.FC<Base & { groups?: Group[]; list?: string[]; rows?: Fact[]; note?: string; actions?: Action[] }> = ({
  groups, list, rows, note, actions, ...s
}) => (
  <Section {...s}>
    {list && (
      <ul className="ticks ticks-wide">
        {list.map((i) => (
          <li key={i.slice(0, 24)}>
            <Md>{i}</Md>
          </li>
        ))}
      </ul>
    )}
    {groups && (
      <div className="groups">
        {groups.map((g) => (
          <div key={g.title}>
            <h3>{g.title}</h3>
            <ul className="ticks">
              {g.list.map((i) => (
                <li key={i.slice(0, 24)}>
                  <Md>{i}</Md>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    )}
    {rows && <Rows items={rows} />}
    <Note>{note}</Note>
    <Buttons actions={actions} />
  </Section>
)

const Gallery: React.FC<Base & { images: Media[]; plans?: boolean; captions?: boolean; note?: string }> = ({ images, plans, captions, note, ...s }) => (
  <Section {...s}>
    <Photos captions={captions} images={images} plans={plans} />
    <Note>{note}</Note>
  </Section>
)

const FloorsBlock: React.FC<Base & { items: React.ComponentProps<typeof Floors>['items']; note?: string }> = ({ items, note, ...s }) => (
  <Section {...s}>
    <Floors items={items} />
    <Note>{note}</Note>
  </Section>
)

/** Kinds of flat, each with its plan and figures. */
type Unit = { title: string; image: Media; facts: Fact[]; link: Action }
const Units: React.FC<Base & { items: Unit[]; note?: string }> = ({ items, note, ...s }) => (
  <Section {...s}>
    <ul className="units">
      {items.map((u) => (
        <li key={u.title}>
          <Picture media={u.image} />
          <div>
            <h3>{u.title}</h3>
            <Rows items={u.facts} />
            <p>
              <A href={u.link.href}>{u.link.label}</A>
            </p>
          </div>
        </li>
      ))}
    </ul>
    <Note>{note}</Note>
  </Section>
)

/** Links to the parts of a long page: the tabs of the company's own pages. */
const Jump: React.FC<{ items: Action[] }> = ({ items }) => (
  <nav aria-label="Pe această pagină" className="jump">
    <ul className="wrap">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>{i.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Something the company still has to supply. */
const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <div className="wrap placeholder-wrap">
    <p className="placeholder">
      <strong>De completat:</strong> <Md>{text}</Md>
    </p>
  </div>
)

const Phones: React.FC<{ phones: string[] }> = ({ phones }) =>
  phones.map((p) => (
    <a className="phone" href={tel(p)} key={p}>
      {tight(p)}
    </a>
  ))

/** The closing strip with the way to reach the company. */
const Ask = async ({ id, title, text, phones, address, map }: { id?: string; title: string; text: string; phones?: string[]; address?: string; map?: Action }) => {
  const c = await getCompany()
  return (
    <section className="ask" id={id}>
      <div className="wrap">
        <div className="stack">
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
          <address>
            {tight(address ?? `${c.street}, ${c.city}`)}
            <br />
            <A href={map?.href ?? c.map}>{map?.label ?? 'Vedeți locul pe hartă'}</A>
          </address>
        </div>
        <Buttons
          actions={[
            ...(phones ?? [c.phones[0]!, c.mobiles[2]!]).map((p) => ({ label: p, href: tel(p) })),
            { label: c.email, href: `mailto:${c.email}` },
          ]}
        />
      </div>
    </section>
  )
}

const Contact = async () => {
  const c = await getCompany()
  return (
    <Section>
      <dl className="rows rows-contact">
        <div>
          <dt>Telefon</dt>
          <dd>
            <Phones phones={c.phones} />
          </dd>
        </div>
        <div>
          <dt>Mobil</dt>
          <dd>
            <Phones phones={c.mobiles} />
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
          <dt>Fax</dt>
          <dd>{tight(c.fax)}</dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            {tight(c.street)}, {tight(c.city)}
            <br />
            <A href={c.map}>Vedeți locul pe hartă</A>
          </dd>
        </div>
        <div>
          <dt>Firma</dt>
          <dd>{c.name}</dd>
        </div>
      </dl>
    </Section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  ask: Ask,
  contact: Contact,
  details: Details,
  floors: FloorsBlock,
  gallery: Gallery,
  jump: Jump,
  placeholder: Placeholder,
  places: Places,
  split: Split,
  units: Units,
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
