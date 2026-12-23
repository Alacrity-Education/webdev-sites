import React from 'react'
import { StreetMap } from '@/components/StreetMap'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, Block, Contact, Fact, Group } from '@/types'

const mail = (to: string, subject: string, body: string) => `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
const request = (c: Contact) => mail(c.email, 'Cerere de ofertă', 'Bună ziua,\n\nMărcile și cantitățile dorite:\nLocalitatea de livrare:\nFirma și telefonul:\n')

const Placeholder: React.FC<{ children: string }> = ({ children }) => <p className="placeholder">{children}</p>

const More: React.FC<{ link?: Action }> = ({ link }) =>
  link ? (
    <p className="more">
      <A href={link.href}>{link.label}</A>
    </p>
  ) : null

const Facts: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((i) => (
      <div key={i.label}>
        <dt>{i.label}</dt>
        <dd>{joined(i.value)}</dd>
      </div>
    ))}
  </dl>
)

/** Names in rows, each row under its kind. */
const Names: React.FC<{ groups: Group[]; className: string }> = ({ groups, className }) => (
  <div className={className}>
    {groups.map((g) => (
      <section key={g.label}>
        <h3>{g.label}</h3>
        <ul>
          {g.names.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </section>
    ))}
  </div>
)

const Ways: React.FC<{ c: Contact; h?: 'h2' | 'h3' }> = ({ c, h: H = 'h3' }) => (
  <div className="ways">
    <section>
      <H>Telefon și fax</H>
      <p className="big">
        <a href={c.phone.href}>{c.phone.label}</a>
      </p>
    </section>
    <section>
      <H>E-mail</H>
      <p className="big">
        <a href={`mailto:${c.email}`}>{c.email}</a>
      </p>
      <p>
        <a href={request(c)}>Scrieți o cerere de ofertă</a>
      </p>
    </section>
    <section>
      <H>Adresă</H>
      {c.address.map((l) => (
        <p key={l}>{joined(l)}</p>
      ))}
      <p>
        <A href={c.map}>Căutați strada pe Google Maps</A>
      </p>
    </section>
  </div>
)

const body = (b: Block, c: Contact) => {
  switch (b.blockType) {
    case 'brands':
      return (
        <>
          <Names className="brands" groups={b.groups} />
          <p className="note">
            <Md>{b.note}</Md>
          </p>
        </>
      )
    case 'partners':
      return <Names className="partners" groups={b.groups} />
    case 'order':
      return (
        <>
          <p className="lead">{b.text}</p>
          <Ways c={c} />
          <Placeholder>{b.placeholder}</Placeholder>
        </>
      )
    case 'columns':
      return (
        <div className="columns">
          {b.columns.map((col) => (
            <section key={col.title}>
              <h2>{col.title}</h2>
              <Paragraphs text={col.text} />
              <More link={col.link} />
            </section>
          ))}
        </div>
      )
    case 'project':
      return (
        <div className="columns project">
          <div>
            <Paragraphs text={b.text} />
            <More link={b.link} />
            <p className="small">{b.small}</p>
          </div>
          <Facts items={b.items} />
        </div>
      )
    case 'statements':
      return (
        <div className="statements">
          {b.items.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </section>
          ))}
        </div>
      )
    case 'departments':
      return (
        <ul className="departments">
          {b.items.map((d) => (
            <li key={d}>
              <a href={mail(c.email, `Candidatură: ${d}`, 'Bună ziua,\n\nNume și telefon:\nCe mă recomandă pentru acest job:\n')}>
                <strong>{d}</strong>
                <span>Trimite candidatura</span>
              </a>
            </li>
          ))}
        </ul>
      )
    case 'text':
      return (
        <div className="prose">
          <Paragraphs text={b.text} />
          {b.placeholder && <Placeholder>{b.placeholder}</Placeholder>}
        </div>
      )
    case 'facts':
      return <Facts items={b.items} />
    case 'contact':
      return (
        <>
          <Ways c={c} h="h2" />
          <Placeholder>{b.placeholder}</Placeholder>
          <StreetMap />
        </>
      )
  }
}

export async function RenderBlocks({ blocks }: { blocks: Block[] }) {
  const c = await getGlobal<Contact>('contact')
  return blocks.map((b, i) => (
    <section className="band" data-block={b.blockType} data-tone={b.tone} id={b.id} key={i}>
      <div className="wrap">
        {b.title && <h2>{b.title}</h2>}
        {body(b, c)}
      </div>
    </section>
  ))
}
