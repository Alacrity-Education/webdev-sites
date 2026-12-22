import React from 'react'
import { Drawing } from '@/components/Drawing'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Message } from '@/components/Message'
import { Places } from '@/components/Places'
import { getGlobal, getRanges } from '@/data/site'
import type { Block, Contact, Range } from '@/types'

type Props = { block: Block; c: Contact; ranges: Range[]; row?: boolean }

const Render: React.FC<Props> = ({ block: b, c, ranges, row }) => {
  switch (b.blockType) {
    case 'ranges':
      return row ? (
        <ul className="row">
          {ranges.map((r, i) => (
            <li className={i > 2 ? 'high' : undefined} key={r.id}>
              <a href={`/produse#${r.id}`}>
                <Drawing id={r.id} row={i} />
                <span>{joined(r.title)}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="ranges">
          {ranges.map((r) => (
            <li id={r.id} key={r.id}>
              <Drawing id={r.id} />
              <h2>{joined(r.title)}</h2>
              <a href={`/contact#mesaj-${r.id}`}>
                Întrebați ce este în ofertă<span className="sr">: {r.title}</span>
              </a>
            </li>
          ))}
        </ul>
      )
    case 'about':
      return (
        <div className="split">
          <section>
            <h2>{b.title}</h2>
            <Paragraphs text={b.text} />
            <p>
              <A href={b.link.href}>{b.link.label}</A>
            </p>
          </section>
          <section>
            <h2>Puncte de lucru</h2>
            <Places map places={c.places} />
            <p className="muted">Programul nu este publicat. Sunați înainte de a veni.</p>
          </section>
        </div>
      )
    case 'text':
      return (
        <div className="prose">
          <Paragraphs text={b.text} />
        </div>
      )
    case 'placeholder':
      return (
        <p className="placeholder">
          <strong>De completat:</strong> <Md>{b.text}</Md>
        </p>
      )
    case 'contact':
      return (
        <div className="split">
          <section>
            <h2>Telefon</h2>
            {c.phones.map((p) => (
              <p className="big" key={p.href}>
                <a href={p.href}>{p.label}</a>
              </p>
            ))}
            <h2>E-mail</h2>
            <p className="big">
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <h2>Fax</h2>
            <p>{c.fax.label}</p>
          </section>
          <section>
            <h2>Puncte de lucru</h2>
            <Places map places={c.places} />
            <p className="placeholder">
              <strong>De completat:</strong> programul de lucru și ce se găsește la fiecare adresă. Sunați înainte de a veni.
            </p>
          </section>
        </div>
      )
    case 'message':
      return (
        <>
          <h2>Scrieți un mesaj</h2>
          <Message email={c.email} ranges={ranges} />
        </>
      )
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[]; row?: boolean }> = async ({ blocks, row }) => {
  const [c, ranges] = await Promise.all([getGlobal<Contact>('contact'), getRanges()])
  return blocks.map((b, i) => (
    <div className={`band band-${row ? 'row' : b.blockType}`} id={b.blockType === 'message' ? 'mesaj' : undefined} key={i}>
      <div className="wrap">
        <Render block={b} c={c} ranges={ranges} row={row} />
      </div>
    </div>
  ))
}
