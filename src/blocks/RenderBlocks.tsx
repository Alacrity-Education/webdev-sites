import React from 'react'
import { Categories } from '@/components/Categories'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { RequestButton } from '@/components/RequestButton'
import { RequestList } from '@/components/RequestList'
import { getGlobal } from '@/data/site'
import type { Block, Contact } from '@/types'

const Phones: React.FC<{ c: Contact }> = ({ c }) => (
  <ul className="phones">
    {c.phones.map((p) => (
      <li key={p.href}>
        <a className="big" href={p.href}>
          {p.label}
        </a>{' '}
        <span>{p.kind}</span>
      </li>
    ))}
  </ul>
)

const Head: React.FC<{ title?: string; text?: string }> = ({ title, text }) => (
  <>
    {title && <h2>{joined(title)}</h2>}
    {text && (
      <p className="lead">
        <Md>{text}</Md>
      </p>
    )}
  </>
)

const Render: React.FC<{ block: Block; c: Contact }> = ({ block: b, c }) => {
  switch (b.blockType) {
    case 'categories':
      return (
        <>
          <Head text={b.text} title={b.title} />
          <Categories />
        </>
      )
    case 'lines':
      return (
        <div className={b.photo ? 'beside' : undefined}>
          <div>
            <Head text={b.text} title={b.title} />
            <ul className="lines" data-short={b.items.some((l) => l.brands || b.pick) ? undefined : ''}>
              {b.items.map((l) => (
                <li id={l.id} key={l.label}>
                  <span>
                    <strong>{joined(l.label)}</strong>
                    {l.brands && <span className="brands">{l.brands.join(', ')}</span>}
                  </span>
                  {b.pick && <RequestButton item={`${l.label}${l.brands ? ` (${l.brands.join(', ')})` : ''}`} />}
                </li>
              ))}
            </ul>
          </div>
          {b.photo && <Picture media={b.photo} sizes="(min-width: 56rem) 26rem, 100vw" />}
        </div>
      )
    case 'columns':
      return (
        <>
          {b.title && <h2>{joined(b.title)}</h2>}
          <div className="columns">
            {b.columns.map((col) => {
              const H = b.title ? 'h3' : 'h2'
              return (
                <section key={col.title}>
                  <H>{joined(col.title)}</H>
                  <Paragraphs text={col.text} />
                  {col.list && (
                    <ul className="dots">
                      {col.list.map((l) => (
                        <li key={l}>{joined(l)}</li>
                      ))}
                    </ul>
                  )}
                  {col.link && (
                    <p>
                      <A className="more" href={col.link.href}>
                        {col.link.label}
                      </A>
                    </p>
                  )}
                </section>
              )
            })}
          </div>
        </>
      )
    case 'services':
      return (
        <div className={b.photo ? 'beside' : undefined}>
          <div>
            <Head title={b.title} />
            <ul className="services">
              {b.items.map((s) => (
                <li key={s.title}>
                  <h3>{joined(s.title)}</h3>
                  {s.text && (
                    <p>
                      <Md>{s.text}</Md>
                    </p>
                  )}
                  {s.link && (
                    <p>
                      <A className="more" href={s.link.href}>
                        {s.link.label}
                      </A>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
          {b.photo && <Picture media={b.photo} sizes="(min-width: 56rem) 26rem, 100vw" />}
        </div>
      )
    case 'placeholder':
      return (
        <p className="placeholder">
          <strong>De completat:</strong> <Md>{b.text}</Md>
        </p>
      )
    case 'order':
      return (
        <div className="order">
          <div>
            <h2>{b.title}</h2>
            <Phones c={c} />
          </div>
          <div>
            <p>
              <a className="big" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p className="actions">
              <A className="btn" href="/contact#cerere">
                Cereți o ofertă prin e-mail
              </A>
            </p>
          </div>
        </div>
      )
    case 'contact':
      return (
        <div className="columns">
          <section>
            <h2>Telefon</h2>
            <Phones c={c} />
          </section>
          <section>
            <h2>E-mail</h2>
            <p>
              <a className="big" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
          </section>
          <section>
            <h2>Adresa</h2>
            <p>{c.name}</p>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              <A className="more" href={c.map}>
                Căutați adresa pe hartă
              </A>
            </p>
          </section>
        </div>
      )
    case 'request':
      return (
        <>
          <h2>{b.title}</h2>
          <RequestList email={c.email} />
        </>
      )
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const c = await getGlobal<Contact>('contact')
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} data-tone={b.tone} id={b.blockType === 'request' ? 'cerere' : undefined} key={i}>
      <div className="wrap">
        <Render block={b} c={c} />
      </div>
    </div>
  ))
}
