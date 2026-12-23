import React from 'react'
import { Fit } from '@/components/Fit'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Block, Column, Contact, Machines } from '@/types'

const List: React.FC<{ items?: string[] }> = ({ items }) =>
  items ? (
    <ul className="list">
      {items.map((l) => (
        <li key={l}>{joined(l)}</li>
      ))}
    </ul>
  ) : null

const Placeholder: React.FC<{ children: string }> = ({ children }) => (
  <p className="placeholder">
    <strong>De completat de Ratis Serv:</strong> <Md>{children}</Md>
  </p>
)

const More: React.FC<{ href: string; children: string }> = ({ href, children }) => (
  <p>
    <A className="more" href={href}>
      {children}
    </A>
  </p>
)

const Columns: React.FC<{ columns: Column[]; as?: 'h2' | 'h3'; buttons?: boolean }> = ({ columns, as: H = 'h2', buttons }) => (
  <div className="columns">
    {columns.map((c) => (
      <section key={c.title}>
        <H>{c.title}</H>
        <Paragraphs text={c.text} />
        <List items={c.list} />
        {c.placeholder && <Placeholder>{c.placeholder}</Placeholder>}
        {c.link && (buttons ? <Buttons actions={[c.link]} /> : <More href={c.link.href}>{c.link.label}</More>)}
      </section>
    ))}
  </div>
)

const Hours: React.FC<{ c: Contact }> = ({ c }) => (
  <>
    <dl className="hours">
      {c.hours.map((h) => (
        <div key={h.days}>
          <dt>{h.days}</dt>
          <dd>{h.time}</dd>
        </div>
      ))}
    </dl>
    <p>Sunați înainte de a veni.</p>
  </>
)

const Reach: React.FC<{ c: Contact }> = ({ c }) => (
  <p>
    <a className="big" href={c.phone.href}>
      {joined(c.phone.label)}
    </a>
    <br />
    <a className="big" href={`mailto:${c.email}`}>
      {c.email}
    </a>
  </p>
)

const Address: React.FC<{ c: Contact }> = ({ c }) => (
  <>
    <p>
      {c.address.map((l) => (
        <React.Fragment key={l}>
          {joined(l)}
          <br />
        </React.Fragment>
      ))}
      <A href={c.map}>Vedeți pe hartă</A>
    </p>
  </>
)

const Render: React.FC<{ block: Block; c: Contact; machines: Machines }> = ({ block: b, c, machines }) => {
  switch (b.blockType) {
    case 'parts':
      return (
        <>
          <h2>{b.title}</h2>
          <p>{b.text}</p>
          <div className="parts">
            {b.groups.map((g) => (
              <section key={g.title}>
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((m) => (
                    <li key={m.id}>
                      <Picture media={m} sizes="12rem" />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <More href={b.link.href}>{b.link.label}</More>
        </>
      )
    case 'split':
      return (
        <div className="split" data-flip={b.flip || undefined}>
          <div>
            <h2>{b.title}</h2>
            <Paragraphs text={b.text} />
            <List items={b.list} />
            {b.link && <More href={b.link.href}>{b.link.label}</More>}
          </div>
          <Picture media={b.image} />
        </div>
      )
    case 'links':
      return (
        <>
          <h2>{b.title}</h2>
          <ul className="links">
            {b.items.map((i) => (
              <li key={i.href}>
                <A href={i.href}>{i.label}</A>
              </li>
            ))}
          </ul>
        </>
      )
    case 'names':
      return (
        <>
          <h2>{b.title}</h2>
          <ul className="names">
            {b.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p>
            <Md>{b.text}</Md>
          </p>
        </>
      )
    case 'services':
      return (
        <>
          <h2>{b.title}</h2>
          <div className="services">
            {b.items.map((s) => (
              <section id={s.id} key={s.id}>
                <h3>{s.title}</h3>
                <div>
                  {s.text && <p>{joined(s.text)}</p>}
                  <p>{joined(s.ask)}</p>
                </div>
                <a className="more" href={`mailto:${c.email}?subject=${encodeURIComponent(`Cerere de ofertă: ${s.title}`)}`}>
                  Cereți ofertă<span className="sr"> pentru {s.title.toLowerCase()}, pe e-mail</span>
                </a>
              </section>
            ))}
          </div>
        </>
      )
    case 'facts':
      return (
        <>
          <h2>{b.title}</h2>
          <dl className="facts">
            {b.items.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{joined(f.value)}</dd>
              </div>
            ))}
          </dl>
        </>
      )
    case 'columns':
      return <Columns columns={b.columns} />
    case 'offer':
      return (
        <>
          <h2>{b.title}</h2>
          <p>{joined(b.text)}</p>
          <Columns as="h3" buttons columns={b.columns} />
          <p>
            Preferați un formular? Îl găsiți pe <A href={c.form}>pagina de contact ratis.ro</A>.
          </p>
        </>
      )
    case 'equipment':
      return (
        <>
          <h2>{b.title}</h2>
          <p>{joined(b.text)}</p>
          <Columns as="h3" columns={b.columns} />
          <div className="pair">
            {b.images.map((m) => (
              <figure key={m.id}>
                <Picture media={m} />
                <figcaption>{joined(m.alt)}</figcaption>
              </figure>
            ))}
          </div>
        </>
      )
    case 'fit':
      return (
        <>
          <h2>{b.title}</h2>
          <p>
            <Md>{b.text}</Md>
          </p>
          <Fit email={c.email} machines={machines} />
        </>
      )
    case 'sheets':
      return (
        <>
          <h2 className="sr">Paginile catalogului</h2>
          <ul className="sheets">
            {b.items.map((i, n) => (
              <li key={i.label}>
                <Picture media={i.image} sizes="(min-width: 60rem) 18rem, 45vw" />
                <span>
                  {n + 1}. {i.label}
                </span>
              </li>
            ))}
          </ul>
          <p>
            <Md>{b.text}</Md>
          </p>
        </>
      )
    case 'placeholder':
      return <Placeholder>{b.text}</Placeholder>
    case 'visit':
      return (
        <div className="split">
          <div>
            <h2>{b.title}</h2>
            <Reach c={c} />
            <Address c={c} />
            <Hours c={c} />
          </div>
          <Picture media={b.image} />
        </div>
      )
    case 'contact':
      return (
        <div className="split">
          <div className="columns">
            <section>
              <h2>Telefon și e-mail</h2>
              <Reach c={c} />
              <p>Fax {joined(c.fax)}</p>
            </section>
            <section>
              <h2>Adresa</h2>
              <p>{c.name}</p>
              <Address c={c} />
            </section>
            <section>
              <h2>Program</h2>
              <Hours c={c} />
            </section>
          </div>
          <Picture media={b.image} priority />
        </div>
      )
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const [c, machines] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Machines>('machines')])
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} data-tone={b.tone} id={b.id} key={i}>
      <div className="wrap">
        <Render block={b} c={c} machines={machines} />
      </div>
    </div>
  ))
}
