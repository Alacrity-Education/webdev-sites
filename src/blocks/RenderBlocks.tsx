import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { GroupTiles } from '@/components/Products'
import { RequestList } from '@/components/RequestList'
import { Search } from '@/components/Search'
import { getGlobal } from '@/data/site'
import type { Block, Contact, Shot } from '@/types'

export const Shots: React.FC<{ items: Shot[] }> = ({ items }) => (
  <ul className="shots">
    {items.map((s) => (
      <li key={s.image.id}>
        <Picture media={s.image} />
        {s.label && <span>{s.href ? <A href={s.href}>{s.label}</A> : s.label}</span>}
      </li>
    ))}
  </ul>
)

export const ContactLines: React.FC<{ c: Contact }> = ({ c }) => (
  <dl className="contact-lines">
    <div>
      <dt>Telefon mobil</dt>
      <dd>
        {c.phones.map((p) => (
          <a className="big" href={p.href} key={p.href}>
            {p.label}
          </a>
        ))}
      </dd>
    </div>
    <div>
      <dt>E-mail</dt>
      <dd>
        <a href={`mailto:${c.email}`}>{c.email}</a>
      </dd>
    </div>
    <div>
      <dt>Adresă</dt>
      <dd>
        {c.address.map((l) => (
          <React.Fragment key={l}>
            {joined(l)}
            <br />
          </React.Fragment>
        ))}
        <A href={c.map}>Căutați adresa pe hartă</A>
        <small>Programul de lucru nu este publicat. Sunați înainte de a veni.</small>
      </dd>
    </div>
  </dl>
)

const Body: React.FC<{ block: Block; contact: Contact }> = ({ block: b, contact }) => {
  switch (b.blockType) {
    case 'workshop':
      return (
        <>
          <div className="prose">
            <Paragraphs text={b.text} />
          </div>
          <Shots items={b.items} />
          <div className="columns">
            {b.columns.map((c) => (
              <div key={c.title}>
                <h3>{c.title}</h3>
                <Paragraphs text={c.text} />
                {c.list && (
                  <ul className="dots">
                    {c.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          {b.link && <Buttons actions={[b.link]} />}
        </>
      )
    case 'products':
      return (
        <>
          {b.text && (
            <div className="prose">
              <Paragraphs text={[b.text]} />
            </div>
          )}
          <Search phone={contact.phones[0]!.label} />
          <GroupTiles />
        </>
      )
    case 'clients':
      return (
        <>
          <div className="prose">
            <Paragraphs text={[b.text]} />
          </div>
          <ul className="names">
            {b.items.map((i) => (
              <li key={i}>{joined(i)}</li>
            ))}
          </ul>
          {b.after && <p className="muted">{b.after}</p>}
          {b.link && (
            <p>
              <A href={b.link.href}>{b.link.label}</A>
            </p>
          )}
        </>
      )
    case 'text':
      return (
        <div className="prose">
          <Paragraphs text={b.text} />
          {b.list && (
            <ul className="dots">
              {b.list.map((l) => (
                <li key={l}>{joined(l)}</li>
              ))}
            </ul>
          )}
          {b.after && <p className="muted">{b.after}</p>}
        </div>
      )
    case 'photos':
      return (
        <>
          <div className="prose">
            <Paragraphs text={b.text} />
          </div>
          <Shots items={b.items} />
        </>
      )
    case 'placeholders':
      return (
        <div className="todo">
          {b.text && <p>{b.text}</p>}
          <ul>
            {b.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      )
    case 'order':
    case 'contact':
      return (
        <>
          <ContactLines c={contact} />
          {b.blockType === 'order' && <Buttons actions={[{ label: 'Pregătiți o listă de produse', href: '/comenzi' }]} />}
        </>
      )
    case 'request':
      return <RequestList email={contact.email} />
  }
}

export async function RenderBlocks({ blocks }: { blocks: Block[] }) {
  const contact = await getGlobal<Contact>('contact')
  return (
    <>
      {blocks.map((b, i) => (
        <section className={`block block-${b.blockType}`} data-tone={b.tone} id={b.blockType === 'request' ? 'lista' : undefined} key={i}>
          <div className="wrap">
            {b.title && <h2>{joined(b.title)}</h2>}
            <Body block={b} contact={contact} />
          </div>
        </section>
      ))}
    </>
  )
}
