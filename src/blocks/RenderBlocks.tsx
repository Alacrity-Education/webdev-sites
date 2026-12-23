import React from 'react'
import { Docs } from '@/components/Docs'
import { Labs } from '@/components/Labs'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Products } from '@/components/Products'
import { RequestList } from '@/components/RequestList'
import { getGlobal } from '@/data/site'
import type { Action, Block, Contact } from '@/types'

const More: React.FC<{ link?: Action }> = ({ link }) =>
  link ? (
    <p>
      <A className="more" href={link.href}>
        {link.label}
      </A>
    </p>
  ) : null

const Dots: React.FC<{ list?: string[] }> = ({ list }) =>
  list ? (
    <ul className="dots">
      {list.map((l) => (
        <li key={l}>
          <Md>{l}</Md>
        </li>
      ))}
    </ul>
  ) : null

const Phones: React.FC<{ c: Contact }> = ({ c }) => (
  <>
    {c.phones.map((p) => (
      <p key={p.href}>
        <a className="big" href={p.href}>
          {p.label}
        </a>
      </p>
    ))}
  </>
)
const Mail: React.FC<{ c: Contact }> = ({ c }) => (
  <p>
    <a className="big" href={`mailto:${c.email}`}>
      {c.email}
    </a>
  </p>
)

const Render: React.FC<{ block: Block; c: Contact }> = ({ block: b, c }) => {
  switch (b.blockType) {
    case 'rooms':
      return (
        <>
          <ul className="rooms">
            {b.items.map((i) => (
              <li key={i.href}>
                <A href={i.href}>
                  <Picture media={i.image} />
                  <span>{joined(i.label)}</span>
                </A>
              </li>
            ))}
          </ul>
          <More link={b.link} />
        </>
      )
    case 'labs':
      return <Labs />
    case 'columns':
      return (
        <div className="columns">
          {b.columns.map((col) => (
            <section key={col.title}>
              {b.title ? <h3>{joined(col.title)}</h3> : <h2>{joined(col.title)}</h2>}
              <Paragraphs text={col.text} />
              <Dots list={col.list} />
              <More link={col.link} />
            </section>
          ))}
        </div>
      )
    case 'docs':
      return (
        <>
          <Docs docs={b.docs} />
          <More link={b.link} />
        </>
      )
    case 'twodocs':
      return (
        <div className="twodocs">
          {b.lists.map((l) => (
            <section key={l.title}>
              <h2>{joined(l.title)}</h2>
              <Docs docs={l.docs} />
            </section>
          ))}
        </div>
      )
    case 'steps':
      return (
        <ol className="steps">
          {b.items.map((s) => (
            <li key={s.title}>
              <h3>{joined(s.title)}</h3>
              {s.text && <p>{joined(s.text)}</p>}
            </li>
          ))}
        </ol>
      )
    case 'split':
      return (
        <div className="split">
          <div>
            <h2>{joined(b.title!)}</h2>
            <Paragraphs text={b.text} />
            <Dots list={b.list} />
            <More link={b.link} />
          </div>
          <figure>
            <Picture media={b.image} />
            {b.caption && <figcaption>{joined(b.caption)}</figcaption>}
          </figure>
        </div>
      )
    case 'timeline':
      return (
        <dl className="timeline">
          {b.items.map((i) => (
            <div key={i.when + i.text}>
              <dt>{i.when}</dt>
              <dd>{joined(i.text)}</dd>
            </div>
          ))}
        </dl>
      )
    case 'table':
      return (
        <>
          <table>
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
              {b.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{joined(r[0]!)}</th>
                  {r.slice(1).map((v, i) => (
                    <td key={b.head[i + 1]}>{joined(v)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {b.note && <p className="muted">{joined(b.note)}</p>}
        </>
      )
    case 'gallery':
      return (
        <>
          <ul className="gallery">
            {b.items.map((i) => (
              <li key={i.image.id}>
                <Picture media={i.image} />
              </li>
            ))}
          </ul>
          <More link={b.link} />
        </>
      )
    case 'partners':
      return (
        <ul className="partners">
          {b.items.map((p) => (
            <li key={p.name}>
              <Picture media={p.image} />
              <div>
                <h2>{p.name}</h2>
                <p>{joined(p.text)}</p>
                <More link={p.link} />
              </div>
            </li>
          ))}
        </ul>
      )
    case 'products':
      return <Products from={b.from} sections={b.sections} />
    case 'placeholder':
      return (
        <p className="placeholder">
          <strong>De completat:</strong> <Md>{b.text}</Md>
        </p>
      )
    case 'text':
      return (
        <div className="prose">
          <Paragraphs text={b.text} />
          <Dots list={b.list} />
        </div>
      )
    case 'request':
      return <RequestList email={c.email} />
    case 'reach':
      return (
        <div className="columns">
          <section>
            <h3>Telefon</h3>
            <Phones c={c} />
          </section>
          <section>
            <h3>E-mail</h3>
            <Mail c={c} />
          </section>
          <section>
            <h3>Sediu</h3>
            {c.offices[0]!.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
          </section>
        </div>
      )
    case 'contact':
      return (
        <div className="columns">
          <section>
            <h2>Telefon și e-mail</h2>
            <Phones c={c} />
            <Mail c={c} />
            <p>Informații și comenzi pentru materiale didactice.</p>
            <p>Fax pentru comenzi: {c.fax}</p>
            <p>
              <A href={c.facebook}>Facebook</A>
            </p>
          </section>
          {c.offices.map((o) => (
            <section key={o.name}>
              <h2>{o.name}</h2>
              {o.address.map((l) => (
                <p key={l}>{joined(l)}</p>
              ))}
              {o.note && <p>{joined(o.note)}</p>}
              <p>
                <A href={o.map}>Căutați adresa pe hartă</A>
              </p>
            </section>
          ))}
        </div>
      )
  }
}

/** These draw their own headings. */
const OWN = ['split', 'twodocs']

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const c = await getGlobal<Contact>('contact')
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} data-tone={b.tone} id={b.id} key={i}>
      <div className="wrap">
        {b.title && !OWN.includes(b.blockType) && <h2 className="band-title">{joined(b.title)}</h2>}
        {b.intro && (
          <p className="intro">
            <Md>{b.intro}</Md>
          </p>
        )}
        <Render block={b} c={c} />
      </div>
    </div>
  ))
}
