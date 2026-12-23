import React from 'react'
import { getBrands, getCompany } from '@/data/site'
import { tel } from '@/site/config'
import type { Action, Block, Brand, Role } from '@/types'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

export const Buttons: React.FC<{ actions: Action[] }> = ({ actions }) => (
  <p className="buttons">
    {actions.map((a, i) => (
      <a className={i ? 'button button-line' : 'button'} href={a.href} key={a.href}>
        {a.label}
      </a>
    ))}
  </p>
)

const Phone: React.FC<{ n: string }> = ({ n }) => (
  <a className="phone" href={tel(n)}>
    {n}
  </a>
)

export const Head: React.FC<{ title: string; text?: React.ReactNode; children?: React.ReactNode }> = (p) => (
  <section className="page-head">
    <div className="wrap">
      <h1>{p.title}</h1>
      {p.text && <p className="lead">{p.text}</p>}
      {p.children}
    </div>
  </section>
)

/** Text with the main phone number, written {phone}, as a link. */
const withPhone = (text: string, phone: string) => {
  const [before, after] = text.split('{phone}')
  return after === undefined ? (
    text
  ) : (
    <>
      {before}
      <Phone n={phone} />
      {after}
    </>
  )
}

/** A garment seen from the side of the rail: filled for agent, outlined for distributor. */
const Garment: React.FC<{ role: Role }> = ({ role }) => (
  <svg aria-hidden="true" className={`garment garment-${role}`} preserveAspectRatio="none" viewBox="0 0 100 400">
    <path d="M50 1C60 14 90 16 94 34L99 399H1L6 34C10 16 40 14 50 1Z" vectorEffect="non-scaling-stroke" />
  </svg>
)

const Hook = () => (
  <svg aria-hidden="true" className="hook" viewBox="0 0 24 40">
    <path d="M4 20v-8a8 8 0 1 1 12 7c-3 2-4 4-4 8v13" />
  </svg>
)

// Lengths of the garments on the rail, in the order of the brands.
const LENGTHS = [1, 0.84, 0.92, 0.78, 0.96, 0.82, 0.9, 0.8, 1, 0.86, 0.94]

const Rack: React.FC<{ block: Of<'rack'>; brands: Brand[]; phone: string }> = ({ block, brands, phone }) => (
  <section className="hero">
    <div className="wrap hero-text">
      <h1>{block.title}</h1>
      <div>
        <p className="lead">{block.text}</p>
        <Buttons actions={block.actions} />
      </div>
    </div>
    <div className="wrap">
      <ul aria-label="Mărcile" className="rack">
        {brands.map((b, i) => (
          <li key={b.id}>
            <a href={`/marci#${b.slug}`} style={{ '--len': LENGTHS[i % LENGTHS.length] } as React.CSSProperties}>
              <Hook />
              <span className={`tag tag-${b.role}`}>
                <Garment role={b.role} />
                <span className="tag-name">{b.name}</span>
                <span className="sr">, {b.role} exclusiv</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="legend">
        <span aria-hidden="true" className="key key-agent">agent exclusiv</span>
        <span aria-hidden="true" className="key key-distribuitor">distribuitor exclusiv</span>
        <p>{withPhone(block.note, phone)}</p>
      </div>
    </div>
  </section>
)

const ContactList: React.FC<{ c: Awaited<ReturnType<typeof getCompany>>; fax?: boolean }> = ({ c, fax }) => (
  <dl className="contact-list">
    <div>
      <dt>Centrală</dt>
      <dd>
        <Phone n={c.phone} />
      </dd>
    </div>
    <div>
      <dt>Marketing</dt>
      {c.marketing.map((n) => (
        <dd key={n}>
          <Phone n={n} />
        </dd>
      ))}
    </div>
    <div>
      <dt>E-mail</dt>
      <dd>
        <a href={`mailto:${c.email}`}>{c.email}</a>
      </dd>
    </div>
    {fax && (
      <div>
        <dt>Fax</dt>
        <dd className="phone">{c.fax}</dd>
      </div>
    )}
  </dl>
)

const Todo: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div className="todo">
    <h2>{title}</h2>
    <p>De completat de Caucci:</p>
    <ul>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  </div>
)

const MapLink: React.FC<{ href: string }> = ({ href }) => (
  <a className="button" href={href}>
    Caută adresa pe hartă<span aria-hidden="true"> ↗</span>
    <span className="sr"> (Google Maps)</span>
  </a>
)

export async function Blocks({ blocks }: { blocks: Block[] }) {
  const [brands, c] = await Promise.all([getBrands(), getCompany()])
  return blocks.map((b, i) => {
    switch (b.blockType) {
      case 'rack':
        return <Rack block={b} brands={brands} key={i} phone={c.phone} />
      case 'head':
        return <Head key={i} text={b.text && withPhone(b.text, c.phone)} title={b.title} />
      case 'visit':
        return (
          <section className="section" key={i}>
            <div className="wrap halves">
              <div>
                <h2>{b.title}</h2>
                <address className="big">
                  {c.showroom.street}
                  <br />
                  {c.showroom.city}
                </address>
                <p>{b.text}</p>
                <MapLink href={c.showroom.map!} />
              </div>
              <ContactList c={c} />
            </div>
          </section>
        )
      case 'brands':
        return (
          <section className="section brands" key={i}>
            <div className="wrap">
              <h2>{b.title}</h2>
              <ul>
                {brands
                  .filter((x) => x.role === b.role)
                  .map((x) => (
                    <li id={x.slug} key={x.id}>
                      <h3>{x.name}</h3>
                      {x.url && (
                        <a href={x.url} rel="noopener" target="_blank">
                          Site-ul mărcii<span aria-hidden="true"> ↗</span>
                          <span className="sr"> {x.name} (se deschide în filă nouă)</span>
                        </a>
                      )}
                    </li>
                  ))}
              </ul>
            </div>
          </section>
        )
      case 'contact':
        return (
          <section className="section" key={i}>
            <div className="wrap halves">
              <div>
                <h2 id="showroom">{c.showroom.label}</h2>
                <address className="big">
                  {c.showroom.street}
                  <br />
                  {c.showroom.city}
                </address>
                <p>{b.showroomText}</p>
                <MapLink href={c.showroom.map!} />
                <Todo items={b.todo.items} title={b.todo.title} />
              </div>
              <div>
                <h2>Telefon și e-mail</h2>
                <ContactList c={c} fax />
                <h2 className="next">Date firmă</h2>
                <dl className="contact-list small">
                  <div>
                    <dt>Denumire</dt>
                    <dd>{c.name}</dd>
                  </div>
                  <div>
                    <dt>{c.seat.label}</dt>
                    <dd>
                      {c.seat.street}, {c.seat.city}
                    </dd>
                  </div>
                  <div>
                    <dt>C.I.F.</dt>
                    <dd>{c.taxId}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>
        )
      case 'todo':
        return (
          <section className="section" key={i}>
            <div className="wrap">
              <Todo items={b.items} title={b.title} />
            </div>
          </section>
        )
    }
  })
}
