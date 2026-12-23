import React from 'react'
import { getCompany } from '@/data/site'
import { OFFICIAL_URL, tel, tight } from '@/site/strings'
import type { Block } from '@/types'
import { A, Buttons, joined, Md, Paragraphs } from './Md'

type Base = { title: string; text?: string[]; id?: string }
type Item = { title: string; text: string }

/** Owners and tenants, as two units that share a wall. */
const Sides: React.FC<Base & { items: Item[] }> = ({ title, text, id, items }) => (
  <section className="band" id={id}>
    <div className="wrap">
      <div className="section-head">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <ul className="sides">
        {items.map((i) => (
          <li key={i.title}>
            <h3>{joined(i.title)}</h3>
            <p>
              <Md>{i.text}</Md>
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

const About: React.FC<Base> = ({ title, text, id }) => (
  <section className="band pale" id={id}>
    <div className="wrap beside">
      <h2>{joined(title)}</h2>
      <div className="stack">
        <Paragraphs text={text} />
      </div>
    </div>
  </section>
)

/** One post: what is asked for, then what the work is. */
const Job: React.FC<Base & { groups: { title: string; list: string[] }[] }> = ({ title, id, groups }) => (
  <section className="band job" id={id}>
    <div className="wrap">
      <h2>{joined(title)}</h2>
      <div className="groups">
        {groups.map((g) => (
          <div key={g.title}>
            <h3>{g.title}</h3>
            <ul className="dots">
              {g.list.map((i) => (
                <li key={i}>
                  <Md>{i}</Md>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
)

/** Closing strip. `mail` puts the e-mail address before the phone numbers. */
const Ask = async ({ title, text, mail }: { title: string; text: string; mail?: boolean }) => {
  const c = await getCompany()
  const phones = c.phones.map((p) => ({ label: p, href: tel(p) }))
  const email = { label: c.email, href: `mailto:${c.email}` }
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <Buttons actions={mail ? [email, ...phones] : [...phones, email]} />
      </div>
    </section>
  )
}

const Missing: React.FC<{ children: string }> = ({ children }) => <span className="missing">{children}</span>

const Contact = async () => {
  const c = await getCompany()
  const rows: [string, React.ReactNode][] = [
    [
      'Telefon',
      c.phones.map((p) => (
        <a className="line big" href={tel(p)} key={p}>
          {tight(p)}
        </a>
      )),
    ],
    [
      'E-mail',
      <a className="line big" href={`mailto:${c.email}`} key="mail">
        {c.email}
      </a>,
    ],
    ['Fax', tight(c.fax)],
    [
      'Adresă',
      <address key="address">
        {c.building}
        <br />
        {tight(c.street)}
        <br />
        {tight(c.city)}
        <br />
        <A href={c.map}>Căutați adresa pe Google Maps</A>
      </address>,
    ],
    ['Formular', <A href={`${OFFICIAL_URL}contact`} key="form">Trimiteți un mesaj din formularul Highstreet</A>],
    ['Program', <Missing key="hours">De completat: programul de lucru</Missing>],
    ['Date firmă', <Missing key="legal">De completat: denumirea juridică și codul fiscal</Missing>],
  ]
  return (
    <section className="band">
      <div className="wrap">
        <dl className="rows">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = { about: About, ask: Ask, contact: Contact, job: Job, sides: Sides }

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
