import React from 'react'
import { getCompany } from '@/data/site'
import { tel, tight } from '@/site/strings'
import type { Action, Block, Fact, Media } from '@/types'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'
import { Ribbon } from './Ribbon'

type Base = { title?: string; text?: string[]; tone?: 'pale' | 'agency'; id?: string }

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
      <div key={i.label + i.text}>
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

/** The spaces to let, one under the other, photo and text changing sides. */
type Space = { title: string; text: string; href: string; link: string; image: Media; facts: Fact[] }
const Spaces: React.FC<Base & { items: Space[] }> = ({ items, ...s }) => (
  <Section {...s}>
    <ul className="spaces">
      {items.map((i) => (
        <li key={i.href}>
          <Picture media={i.image} />
          <div className="stack">
            <h3>{i.title}</h3>
            <p>
              <Md>{i.text}</Md>
            </p>
            <Rows items={i.facts} />
            <Buttons actions={[{ label: i.link, href: i.href }]} />
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

const Details: React.FC<Base & { rows?: Fact[]; note?: string; actions?: Action[] }> = ({ rows, note, actions, ...s }) => (
  <Section {...s}>
    {rows && <Rows items={rows} />}
    <Note>{note}</Note>
    <Buttons actions={actions} />
  </Section>
)

/** A picture beside rows of facts. */
const Split: React.FC<Base & { image: Media; rows: Fact[]; note?: string }> = ({ image, rows, note, title, text, ...s }) => (
  <Section {...s}>
    <div className="split">
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Rows items={rows} />
        <Note>{note}</Note>
      </div>
      <a className="plan" href={image.url}>
        <Picture media={image} />
        <span className="sr">, vedeți planul mare</span>
      </a>
    </div>
  </Section>
)

const Gallery: React.FC<Base & { images: Media[]; note?: string }> = ({ images, note, ...s }) => (
  <Section {...s}>
    <Photos images={images} />
    <Note>{note}</Note>
  </Section>
)

/** Published rents: surface and price. The condition stands in the headings. */
const Prices: React.FC<Base & { head: [string, string]; rows: [string, string][]; note?: string }> = ({ head, rows, note, ...s }) => (
  <Section {...s}>
    <table className="prices">
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {joined(h)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([surface, price]) => (
          <tr key={surface}>
            <th scope="row">{joined(surface)}</th>
            <td>{joined(price)}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <Note>{note}</Note>
  </Section>
)

/** Groups of documents: the newest ones, then the link to all of them. */
type DocGroup = { id: string; title: string; list: Action[]; all: Action }
const Documents: React.FC<Base & { groups: DocGroup[] }> = ({ groups, ...s }) => (
  <Section {...s}>
    <div className="groups">
      {groups.map((g) => (
        <div id={g.id} key={g.id}>
          <h3>{g.title}</h3>
          <ul>
            {g.list.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{joined(l.label)}</A>
              </li>
            ))}
          </ul>
          <Buttons actions={[g.all]} />
        </div>
      ))}
    </div>
  </Section>
)

/** Something the company still has to supply. */
const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <div className="wrap placeholder-wrap">
    <p className="placeholder">
      <strong>De completat:</strong> <Md>{text}</Md>
    </p>
  </div>
)

/** The closing strip: the person for lettings, or the office. */
const Ask = async ({ title, text, office }: { title: string; text: string; office?: boolean }) => {
  const c = await getCompany()
  const phone = office ? c.phones[0]! : c.rental.phone
  const email = office ? c.email : c.rental.email
  return (
    <section className="ask">
      <div className="wrap">
        <div className="stack">
          <h2>{joined(title)}</h2>
          <p>
            <Md>{text}</Md>
          </p>
          <Buttons
            actions={[
              { label: `Sunați la ${phone}`, href: tel(phone) },
              { label: email, href: `mailto:${email}` },
            ]}
          />
        </div>
        <Ribbon />
      </div>
    </section>
  )
}

const Contact = async () => {
  const c = await getCompany()
  const phone = (p: string) => `[${tight(p)}](${tel(p)})`
  const mail = (e: string) => `[${e}](mailto:${e})`
  return (
    <Section>
      <div className="split split-top">
        <div className="stack">
          <h2>Închiriere spații</h2>
          <Rows
            items={[
              { label: 'Persoană de contact', text: c.rental.name },
              { label: 'Mobil', text: phone(c.rental.phone) },
              { label: 'E-mail', text: mail(c.rental.email) },
              { label: 'A doua persoană de contact', text: c.rental.second.name },
              { label: 'E-mail', text: mail(c.rental.second.email) },
            ]}
          />
        </div>
        <div className="stack">
          <h2>Secretariat</h2>
          <Rows
            items={[
              { label: 'Telefon', text: phone(c.phones[0]!) },
              { label: 'Fax', text: c.fax },
              { label: 'E-mail', text: mail(c.email) },
              { label: 'Adresă', text: `${c.street}, ${c.city}. [Vedeți adresa pe hartă](${c.map})` },
            ]}
          />
        </div>
      </div>
    </Section>
  )
}

const CompanyData = async (s: Base) => {
  const c = await getCompany()
  return (
    <Section {...s}>
      <Rows
        items={[
          { label: 'Denumire', text: c.name },
          { label: 'Cod fiscal (CUI)', text: c.cui },
          { label: 'Registrul Comerțului', text: c.register },
          { label: 'Cont bancar', text: c.iban },
          { label: 'Banca', text: c.bank },
        ]}
      />
    </Section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  ask: Ask,
  company: CompanyData,
  contact: Contact,
  details: Details,
  documents: Documents,
  gallery: Gallery,
  placeholder: Placeholder,
  prices: Prices,
  spaces: Spaces,
  split: Split,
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
