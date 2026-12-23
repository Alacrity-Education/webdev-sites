import React from 'react'

import { MapFrame } from '@/components/MapFrame'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Phone } from '@/components/Phone'
import { Picture } from '@/components/Picture'
import { getCompany, getFooter } from '@/data/site'
import type { Action, Block } from '@/types'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Band: React.FC<{ id?: string; tone?: string; children: React.ReactNode }> = ({ id, tone, children }) => (
  <section className={tone ? `band ${tone}` : 'band'} id={id}>
    <div className="wrap">{children}</div>
  </section>
)

const Links: React.FC<{ actions?: Action[] }> = ({ actions }) =>
  actions?.length ? (
    <p>
      {actions.map((a) => (
        <A className="more" href={a.href} key={a.href}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null

const Services = ({ title, items }: Of<'services'>) => (
  <Band>
    <h2>{title}</h2>
    <ul className="services">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>{joined(s.text)}</p>
          <A className="more" href={s.href}>
            {s.label}
          </A>
        </li>
      ))}
    </ul>
  </Band>
)

const Text = ({ id, tone, title, text, actions }: Of<'text'>) => (
  <Band id={id} tone={tone}>
    <div className="aside">
      <h2>{title}</h2>
      <div className="stack">
        <Paragraphs text={text} />
        <Links actions={actions} />
      </div>
    </div>
  </Band>
)

const Split = ({ id, tone, title, text, image, actions }: Of<'split'>) => (
  <Band id={id} tone={tone}>
    <div className="split">
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Links actions={actions} />
      </div>
      <Picture className="photo" media={image} />
    </div>
  </Band>
)

const Pair = ({ id, tone, title, intro, items }: Of<'pair'>) => (
  <Band id={id} tone={tone}>
    <h2>{title}</h2>
    <div className="intro stack">
      <Paragraphs text={intro} />
    </div>
    <ul className="pair">
      {items.map((i) => (
        <li key={i.title}>
          <Picture className="photo" media={i.image} />
          <h3>{i.title}</h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  </Band>
)

const List = ({ id, tone, title, intro, lead, items, one }: Of<'list'>) => (
  <Band id={id} tone={tone}>
    <div className="aside">
      <h2>{title}</h2>
      <div className="stack">
        <Paragraphs text={intro} />
        {lead && <p className="list-lead">{lead}</p>}
        <ul className={one ? 'dots' : 'dots dots-many'}>
          {items.map((i) => (
            <li key={i}>{joined(i)}</li>
          ))}
        </ul>
      </div>
    </div>
  </Band>
)

const Prices = ({ id, tone, title, ask, rows, after }: Of<'prices'>) => (
  <Band id={id} tone={tone}>
    <div className="aside">
      <h2>{title}</h2>
      <div className="stack">
        <p>
          <Md>{ask}</Md>
        </p>
        <dl className="prices">
          {rows.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>
                <strong>{r.price}</strong>
                {r.detail && <span>{r.detail}</span>}
              </dd>
            </div>
          ))}
        </dl>
        <Paragraphs text={after} />
      </div>
    </div>
  </Band>
)

const Docs = ({ title, intro, items }: Of<'docs'>) => (
  <Band>
    <h2>{title}</h2>
    <div className="intro stack">
      <Paragraphs text={intro} />
    </div>
    <ul className="docs">
      {items.map((d) => (
        <li key={d.href}>
          <A href={d.href}>{`${d.label} (PDF)`}</A>
          <span>{d.text}</span>
        </li>
      ))}
    </ul>
  </Band>
)

/** Landscape photos first (two large, then rows of three), the upright ones together below. */
const Gallery = ({ items }: Of<'gallery'>) => (
  <Band>
    {[false, true].map((tall) => (
      <ul className={tall ? 'gallery gallery-tall' : 'gallery'} key={String(tall)}>
        {items
          .filter((m) => m.height > m.width === tall)
          .map((m) => (
            <li key={m.id}>
              <Picture className="photo" media={m} />
            </li>
          ))}
      </ul>
    ))}
  </Band>
)

const Group = async ({ id, tone, title }: Of<'group'>) => {
  const { group } = await getFooter()
  return (
    <Band id={id} tone={tone}>
      <div className="aside">
        <h2>{title}</h2>
        <ul className="lines">
          {group.map((g) => (
            <li key={g.label}>{g.href && g.href !== '/' ? <A href={g.href}>{g.label}</A> : g.label}</li>
          ))}
        </ul>
      </div>
    </Band>
  )
}

/** Short on most pages, with every number, the fax and the map on the contact page. */
const Contact = async ({ id, title, full }: Of<'contact'>) => {
  const { address, contact, legalName, map } = await getCompany()
  return (
    <section className={full ? 'band' : 'band brand-band'} id={id}>
      <div className="wrap">
        {title && <h2>{title}</h2>}
        <p className="urgent contact-urgent">
          În caz de urgență, sunați la <a href="tel:112">112</a>.
        </p>
        <dl className="contact">
          <div>
            <dt>Telefon</dt>
            <dd>
              <Phone className="big" number={contact.phone} />
            </dd>
          </div>
          {full && (
            <div>
              <dt>Mobil</dt>
              {contact.mobiles.map((m) => (
                <dd key={m}>
                  <Phone className="tap" number={m} />
                </dd>
              ))}
            </div>
          )}
          <div>
            <dt>E-mail</dt>
            <dd>
              <a className="tap" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </dd>
            {full && (
              <dd>
                <a className="tap" href={`mailto:${contact.office}`}>
                  {contact.office}
                </a>
              </dd>
            )}
          </div>
          {full && (
            <div>
              <dt>Fax</dt>
              <dd>{contact.fax}</dd>
            </div>
          )}
          <div>
            <dt>Adresă</dt>
            <dd>
              {full && <>{legalName}, </>}
              {address}
            </dd>
            {full && (
              <dd className="map-slot">
                <MapFrame lat={map.lat} lng={map.lng} title={address} />
              </dd>
            )}
          </div>
        </dl>
      </div>
    </section>
  )
}

const Placeholder = ({ text }: Of<'placeholder'>) => (
  <Band>
    <p className="placeholder">De completat: {text}</p>
  </Band>
)

const BLOCKS = {
  services: Services,
  text: Text,
  split: Split,
  pair: Pair,
  list: List,
  prices: Prices,
  docs: Docs,
  gallery: Gallery,
  group: Group,
  contact: Contact,
  placeholder: Placeholder,
} as unknown as Record<string, React.ComponentType<Block>>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => {
      const Component = BLOCKS[b.blockType]
      if (!Component) throw new Error(`content: unknown block "${b.blockType}"`)
      return <Component key={i} {...b} />
    })}
  </>
)
