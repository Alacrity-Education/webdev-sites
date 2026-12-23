import React from 'react'
import { CheckDigit } from '@/components/CheckDigit'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { OpenNow } from '@/components/OpenNow'
import { Picture } from '@/components/Picture'
import { RequestButton } from '@/components/RequestButton'
import { RequestList } from '@/components/RequestList'
import { Search } from '@/components/Search'
import { SizeFinder } from '@/components/SizeFinder'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import type { Action, Block, Card, Contact, Row, Sizes } from '@/types'

const Dots: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="dots">
    {items.map((l, i) => (
      <li key={i}>
        <Md>{l}</Md>
      </li>
    ))}
  </ul>
)
const Specs: React.FC<{ rows: Row[] }> = ({ rows }) => (
  <dl className="specs">
    {rows.map(([k, v]) => (
      <div key={k}>
        <dt>{k}</dt>
        <dd>{joined(v)}</dd>
      </div>
    ))}
  </dl>
)
const Docs: React.FC<{ docs?: Action[] }> = ({ docs }) =>
  docs?.length ? (
    <ul className="docs">
      {docs.map((d) => (
        <li key={d.href}>
          <A href={d.href}>{d.label}</A>
        </li>
      ))}
    </ul>
  ) : null
const More: React.FC<{ link: Action }> = ({ link }) => (
  <p>
    <A className="more" href={link.href}>
      {link.label}
    </A>
  </p>
)
const Hours: React.FC<{ c: Contact }> = ({ c }) => (
  <>
    {c.hours.map((h) => (
      <p key={h.label}>
        {h.label}: <strong className="nowrap">{h.value}</strong>
      </p>
    ))}
    <p>
      <OpenNow />
    </p>
    <p className="muted">Înainte de sărbători, sunați înainte de a veni.</p>
  </>
)
const CardItem: React.FC<{ card: Card; flat: boolean }> = ({ card: i, flat }) => (
  <li>
    <A href={i.href}>
      {i.image && <Picture media={i.image} />}
      <span className="card-text">
        {/* Under a section title the card titles are one level down; without one they follow the page title. */}
        {React.createElement(flat ? 'h2' : 'h3', null, joined(i.title))}
        {i.text && <span>{joined(i.text)}</span>}
        {i.note && <em>{joined(i.note)}</em>}
      </span>
    </A>
  </li>
)

const Render: React.FC<{ block: Block; c: Contact }> = async ({ block: b, c }) => {
  switch (b.blockType) {
    case 'text':
      return (
        <div className="text" data-photo={b.image ? '' : undefined}>
          <div>
            <Paragraphs text={b.paragraphs} />
            {b.list && <Dots items={b.list} />}
            {b.link && <More link={b.link} />}
          </div>
          {b.image && <Picture media={b.image} />}
        </div>
      )
    case 'columns':
      return (
        <div className="columns">
          {b.columns.map((col) => (
            <section key={col.title}>
              {React.createElement(b.title ? 'h3' : 'h2', null, joined(col.title))}
              <Paragraphs text={col.text} />
              {col.list && <Dots items={col.list} />}
              {col.link && <More link={col.link} />}
            </section>
          ))}
        </div>
      )
    case 'specs':
      return (
        <>
          <Specs rows={b.rows} />
          <Docs docs={b.docs} />
          {b.note && (
            <p className="muted">
              <Md>{b.note}</Md>
            </p>
          )}
        </>
      )
    case 'table':
      return (
        <>
          <table className="table">
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, n) => (
                <tr key={n}>
                  {r.map((v, i) =>
                    i ? (
                      <td data-label={b.head[i]} key={i}>
                        <span>
                          <Md>{v}</Md>
                        </span>
                      </td>
                    ) : (
                      <th key={i} scope="row">
                        <Md>{v}</Md>
                      </th>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {b.note && (
            <p className="muted">
              <Md>{b.note}</Md>
            </p>
          )}
        </>
      )
    case 'steps':
      return (
        <ol className="steps">
          {b.items.map((i) => (
            <li key={i.title}>
              <h3>{joined(i.title)}</h3>
              <p>
                <Md>{i.text}</Md>
              </p>
            </li>
          ))}
        </ol>
      )
    case 'cards':
      return (
        <>
          <ul className="cards" data-look={b.look}>
            {b.items.map((i) => (
              <CardItem card={i} flat={!b.title} key={i.href} />
            ))}
          </ul>
          {b.more && (
            <ul className="cards" data-look="plain">
              {b.more.map((i) => (
                <CardItem card={i} flat={!b.title} key={i.href} />
              ))}
            </ul>
          )}
        </>
      )
    case 'products':
      return (
        <ul className="products">
          {b.items.map((i) => (
            <li id={i.id} key={i.id}>
              <div className="product-photo">{i.image && <Picture media={i.image} />}</div>
              <div>
                {React.createElement(b.title ? 'h3' : 'h2', null, joined(i.name))}
                {i.price && <p className="price">{joined(i.price)}</p>}
                {i.stock && <p className="stock">{joined(i.stock)}</p>}
                <Paragraphs text={i.text} />
                {i.ask && (
                  <p>
                    <RequestButton item={i.ask} />
                  </p>
                )}
              </div>
              <div>
                {i.specs && <Specs rows={i.specs} />}
                <Docs docs={i.docs} />
              </div>
            </li>
          ))}
        </ul>
      )
    case 'prices':
      return (
        <ul className="prices">
          {b.items.map((i) => (
            <li key={i.name}>
              <h3>
                <A href={i.href}>{joined(i.name)}</A>
              </h3>
              <p className="price">{joined(i.price)}</p>
              <p>{joined(i.text)}</p>
            </li>
          ))}
        </ul>
      )
    case 'faq':
      return (
        <div className="faq">
          {b.items.map((i) => (
            <details key={i.q}>
              <summary>{joined(i.q)}</summary>
              <p>
                <Md>{i.a}</Md>
              </p>
            </details>
          ))}
        </div>
      )
    case 'gallery':
      return (
        <div className="gallery">
          {b.items.map((m) => (
            <Picture key={m.id} media={m} sizes="(min-width: 48rem) 36rem, 92vw" />
          ))}
        </div>
      )
    case 'links':
      return <Docs docs={b.items} />
    case 'facts':
      return (
        <>
          <dl className="facts">
            {b.items.map((f) => (
              <div key={f.label}>
                <dt>{joined(f.label)}</dt>
                <dd>{joined(f.value)}</dd>
              </div>
            ))}
          </dl>
          {b.note && (
            <p className="muted">
              <Md>{b.note}</Md>
            </p>
          )}
        </>
      )
    case 'offer':
      return (
        <p className="actions">
          <A className="btn" href="/contact#cerere">
            Cereți ofertă
          </A>
          <a className="btn btn-line" href={c.main.href}>
            Sunați: {c.main.label}
          </a>
        </p>
      )
    case 'sizes':
      return <SizeFinder list={(await getGlobal<Sizes>('sizes')).list} />
    case 'checkdigit':
      return <CheckDigit />
    case 'search':
      return <Search />
    case 'order':
      return (
        <div className="columns">
          <section>
            <h3>Sunați</h3>
            <p>
              <a className="big" href={c.main.href}>
                {c.main.label}
              </a>
            </p>
            <p>
              WhatsApp: <A href={c.whatsapp.href}>{c.whatsapp.label}</A>
            </p>
            <Hours c={c} />
          </section>
          <section>
            <h3>Scrieți</h3>
            <p>
              <a className="big" href={`mailto:${c.emails[0]!.label}`}>
                {c.emails[0]!.label}
              </a>
            </p>
            <p>
              Sau alegeți <A href="/produse">produsele</A> și trimiteți-le într-un singur <A href="/contact#cerere">e-mail</A>.
            </p>
          </section>
          <section>
            <h3>Veniți</h3>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              <A href={c.map}>Vedeți pe hartă</A>
            </p>
          </section>
        </div>
      )
    case 'contact':
      return (
        <div className="columns">
          <section>
            <h2>Telefon</h2>
            {c.phones.map((p) => (
              <p key={p.href}>
                <a className="big" href={p.href}>
                  {p.label}
                </a>
                {p.note && <span className="muted"> {p.note}</span>}
              </p>
            ))}
            <p>
              WhatsApp: <A href={c.whatsapp.href}>{c.whatsapp.label}</A>
            </p>
          </section>
          <section>
            <h2>E-mail</h2>
            {c.emails.map((e) => (
              <p key={e.label}>
                <a className="big" href={`mailto:${e.label}`}>
                  {e.label}
                </a>
                <br />
                <span className="muted">{e.note}</span>
              </p>
            ))}
            <h2>Program</h2>
            <Hours c={c} />
          </section>
          <section>
            <h2>Adresa</h2>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              <A href={c.map}>Vedeți pe hartă</A>
            </p>
            <h2>Date de identificare</h2>
            <p>
              {c.name}
              <br />
              CUI: {c.cui}
              <br />
              Registrul Comerțului: {c.registration}
            </p>
          </section>
        </div>
      )
    case 'request':
      return <RequestList email={c.emails[0]!.label} />
    case 'sitemap': {
      const { items } = await getGlobal<Nav>('header')
      const list = (links: MenuLink[]) => (
        <ul>
          {links.map((l) => (
            <li key={l.label + l.href}>
              <A href={l.href}>{l.label}</A>
            </li>
          ))}
        </ul>
      )
      return (
        <div className="columns sitemap">
          {items.map((g) => {
            const kids = (g.children ?? [g as MenuLink]) as (MenuLink | MenuGroup)[]
            return (
              <section key={g.label}>
                <h2>{g.label}</h2>
                {list(kids.filter((k): k is MenuLink => !('children' in k)))}
                {kids.map(
                  (k) =>
                    'children' in k && (
                      <React.Fragment key={k.label}>
                        <h3>{k.label}</h3>
                        {list(k.children)}
                      </React.Fragment>
                    ),
                )}
              </section>
            )
          })}
        </div>
      )
    }
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const c = await getGlobal<Contact>('contact')
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} data-tone={b.tone} id={b.blockType === 'request' ? 'cerere' : b.id} key={i}>
      <div className="wrap">
        {(b.title || b.text) && (
          <div className="band-head">
            {b.title && <h2>{joined(b.title)}</h2>}
            {b.text && (
              <p>
                <Md>{b.text}</Md>
              </p>
            )}
          </div>
        )}
        <Render block={b} c={c} />
      </div>
    </div>
  ))
}
