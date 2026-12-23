import React from 'react'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Block, Contact, Fact, Offer, Photo, Product } from '@/types'

type Props = { block: Block; c: Contact; offer: Offer }

const Img: React.FC<{ photo: Photo; style?: React.CSSProperties }> = ({ photo, style }) => (
  <img alt={photo.alt} height={photo.height} loading="lazy" src={photo.url} style={style} width={photo.width} />
)

const Picture: React.FC<{ p: Product }> = ({ p }) => (
  <span className="tile">
    <Img photo={p.photo} style={{ width: `${p.size}%` }} />
  </span>
)

const Missing: React.FC<{ children?: string }> = ({ children }) =>
  children ? (
    <p className="placeholder">
      <strong>De completat:</strong> <Md>{children}</Md>
    </p>
  ) : null

/** Title on the left, content on the right. */
const Row: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="row">
    <h2>{joined(title)}</h2>
    <div>{children}</div>
  </section>
)

const Lines: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="lines">
    {items.map((i) => (
      <li key={i}>
        <Md>{i}</Md>
      </li>
    ))}
  </ul>
)

const Facts: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((i) => (
      <div key={i.label}>
        <dt>{i.label}</dt>
        <dd className={i.swatches && 'swatches'}>
          {i.swatches?.map((s) => (
            <span key={s.name}>
              <i style={{ background: s.color }} />
              {s.name}
            </span>
          )) ?? <Md>{i.value}</Md>}
        </dd>
      </div>
    ))}
  </dl>
)

/** An e-mail with the questions of the company's own form already written in it. */
const mailto = (email: string, subject: string, fields: string[]) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fields.map((f) => `${f}: `).join('\r\n\r\n'))}`

const Render: React.FC<Props> = ({ block: b, c, offer }) => {
  switch (b.blockType) {
    case 'groups':
      return (
        <>
          <h2>{joined(b.title)}</h2>
          <ul className="groups">
            {offer.groups.map((g) => (
              <li key={g.id}>
                <a href={`/ambalaje-carton#${g.id}`}>
                  <Picture p={g.products[Math.min(g.cover ?? 0, g.products.length - 1)]!} />
                  <h3>{joined(g.title)}</h3>
                </a>
              </li>
            ))}
          </ul>
          <p className="after">
            <A href={b.link.href}>{b.link.label}</A>
          </p>
        </>
      )
    case 'products':
      return offer.groups.map((g) => (
        <section className="group" id={g.id} key={g.id}>
          <h2>{joined(g.title)}</h2>
          <ul className="products">
            {g.products.map((p) => (
              <li key={p.name}>
                <Picture p={p} />
                <h3>{joined(p.name)}</h3>
              </li>
            ))}
          </ul>
        </section>
      ))
    case 'drawings':
      return (
        <>
          <h2>{joined(b.title)}</h2>
          <div className="text">
            <Paragraphs text={b.text} />
          </div>
          <ul className="drawings">
            {offer.drawings.map((d) => (
              <li key={d.title}>
                <Img photo={d.photo} />
                <h3>{joined(d.title)}</h3>
              </li>
            ))}
          </ul>
        </>
      )
    case 'facts':
      return (
        <Row title={b.title}>
          <Facts items={b.items} />
          <Missing>{b.missing}</Missing>
        </Row>
      )
    case 'text':
      return (
        <Row title={b.title}>
          <Paragraphs text={b.text} />
          <Missing>{b.missing}</Missing>
        </Row>
      )
    case 'list':
      return (
        <Row title={b.title}>
          <Lines items={b.items} />
          {b.note && (
            <p className="muted">
              <Md>{b.note}</Md>
            </p>
          )}
        </Row>
      )
    case 'pair':
      return (
        <div className="split">
          {b.items.map((i) => (
            <section key={i.title}>
              <h2>{joined(i.title)}</h2>
              <Paragraphs text={i.text} />
              <Buttons actions={i.actions} />
            </section>
          ))}
        </div>
      )
    case 'offer':
      return (
        <div className="split">
          <section>
            <h2>{joined(b.title)}</h2>
            <p>{joined(b.text)}</p>
            <Lines items={b.fields} />
          </section>
          <section>
            <p className="phone">
              <a href={c.mobile.href}>{c.mobile.label}</a>
            </p>
            <p className="mail">
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>
              <a className="btn" href={mailto(c.email, b.subject, b.fields)}>
                Scrieți cererea pe e-mail
              </a>
            </p>
            <p className="muted">{joined(b.note)}</p>
          </section>
        </div>
      )
    case 'contact':
      return (
        <div className="split">
          <section>
            <h2>Punct de lucru</h2>
            <address>
              {c.address.map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </address>
            <p>
              <A href={c.map}>Căutați adresa pe hartă</A>
            </p>
            <Facts items={[c.mobile, c.fax].map((p) => ({ label: p.kind, value: `[${p.label}](${p.href})` }))} />
            <Missing>{b.missing}</Missing>
          </section>
          <figure>
            <Img photo={b.photo} />
            <figcaption>{joined(b.caption)}</figcaption>
          </figure>
        </div>
      )
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const [c, offer] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Offer>('offer')])
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} id={'id' in b ? b.id : undefined} key={i}>
      <div className="wrap">
        <Render block={b} c={c} offer={offer} />
      </div>
    </div>
  ))
}
