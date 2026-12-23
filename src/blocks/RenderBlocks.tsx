import React from 'react'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Block, Contact, Fact, Range } from '@/types'

/** Something the company's own site does not publish. */
const Placeholder: React.FC<{ children: string }> = ({ children }) => (
  <p className="placeholder">
    <strong>De completat:</strong> {joined(children)}
  </p>
)

const Ranges: React.FC<{ ranges: Range[] }> = ({ ranges }) => (
  <div className="ranges">
    {ranges.map((r) => (
      <section key={r.title}>
        <img alt="" height={180} loading="lazy" src={r.art} width={320} />
        <h2>{r.title}</h2>
        <p>{joined(r.text)}</p>
        <ul className="names">
          {r.list.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <p className="more">
          <A href={r.link.href}>{r.link.label}</A>
        </p>
      </section>
    ))}
  </div>
)

const Facts: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{f.label}</dt>
        <dd className={f.missing ? 'missing' : undefined}>{joined(f.value)}</dd>
      </div>
    ))}
  </dl>
)

/** Phone and e-mail, large. */
const Reach: React.FC<{ c: Contact }> = ({ c }) => (
  <div className="reach">
    <p>
      <span>Telefon / fax</span>
      <a href={c.phone.href}>{c.phone.label}</a>
    </p>
    <p>
      <span>E-mail</span>
      <a href={`mailto:${c.email}`}>{c.email}</a>
    </p>
  </div>
)

const draw = (b: Block, c: Contact) => {
  switch (b.blockType) {
    case 'ranges':
      return (
        <>
          <Ranges ranges={b.ranges} />
          <p className="note">{joined(b.note)}</p>
        </>
      )
    case 'names':
      return (
        <>
          <Paragraphs text={b.text} />
          <ul className="names names-big">
            {b.list.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          {b.note && (
            <p className="note">
              <Md>{b.note}</Md>
            </p>
          )}
        </>
      )
    case 'text':
      return (
        <>
          <Paragraphs text={b.text} />
          {b.placeholder && <Placeholder>{b.placeholder}</Placeholder>}
          <Buttons actions={b.actions} />
        </>
      )
    case 'facts':
      return <Facts items={b.items} />
    case 'reach':
      return <Reach c={c} />
    case 'band':
      return (
        <>
          <p className="slogan">{c.slogan}</p>
          <Reach c={c} />
        </>
      )
  }
}

export async function RenderBlocks({ blocks }: { blocks: Block[] }) {
  const c = await getGlobal<Contact>('contact')
  return blocks.map((b, i) => (
    <section className={`band ${b.blockType === 'band' ? 'orange' : (b.tone ?? '')}`} id={b.anchor} key={i}>
      <div className="wrap">
        {b.title && <h2>{joined(b.title)}</h2>}
        {draw(b, c)}
      </div>
    </section>
  ))
}
