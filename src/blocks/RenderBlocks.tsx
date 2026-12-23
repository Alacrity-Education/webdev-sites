import Link from 'next/link'
import React from 'react'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Block, Contact, Media } from '@/types'

const OFFICIAL_FORM = 'https://energoplast.ro/index.php?id=contact'
const MAP = 'https://www.openstreetmap.org/search?query=' + encodeURIComponent('Bradu, Argeș')

const Dots: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="dots">
    {items.map((l) => (
      <li key={l}>{joined(l)}</li>
    ))}
  </ul>
)
const Phones: React.FC<{ c: Contact }> = ({ c }) => (
  <p className="big">
    {c.phones.map((p) => (
      <a href={p.href} key={p.href}>
        {p.label}
      </a>
    ))}
  </p>
)
const Mail: React.FC<{ c: Contact }> = ({ c }) => (
  <p className="big">
    <a href={`mailto:${c.email}`}>{c.email}</a>
  </p>
)
/** The company's own photos are 180 px wide, so they are shown small, side by side. */
const Shots: React.FC<{ images?: Media[] }> = ({ images }) =>
  images?.length ? (
    <ul className="shots">
      {images.map((m) => (
        <li key={m.id}>
          <Picture media={m} sizes="12rem" />
        </li>
      ))}
    </ul>
  ) : null
const Missing: React.FC<{ children: string }> = ({ children }) => (
  <p className="placeholder">
    <strong>De completat:</strong> {children}
  </p>
)
const Chips: React.FC<{ items: { id: string; title: string }[] }> = ({ items }) => (
  <nav aria-label="Pe această pagină" className="chips">
    {items.map((s) => (
      <a href={`#${s.id}`} key={s.id}>
        {s.title}
      </a>
    ))}
  </nav>
)

const Render: React.FC<{ block: Block; c: Contact }> = ({ block: b, c }) => {
  switch (b.blockType) {
    case 'cards':
      return (
        <>
          <h2>{b.title}</h2>
          <Paragraphs text={b.text ? [b.text] : undefined} />
          <ul className="cards">
            {b.cards.map((card) => (
              <li key={card.href}>
                <Link href={card.href}>
                  {card.image ? <Picture media={card.image} sizes="12rem" /> : <span className="no-photo">Fotografie de completat</span>}
                  <span>
                    <strong>{card.title}</strong>
                    <span>{joined(card.text)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )
    case 'photo':
      return (
        <figure className="photo">
          <Picture media={b.image} sizes="100vw" />
          <figcaption>
            {b.caption} <A href={b.link.href}>{b.link.label}</A>
          </figcaption>
        </figure>
      )
    case 'years':
      return (
        <>
          <h2>{joined(b.title!)}</h2>
          <ol className="years">
            {b.rows.map((r) => (
              <li key={r.text}>
                <strong>{joined(r.year)}</strong>
                <p>{joined(r.text)}</p>
                <A href={r.href}>{r.label}</A>
              </li>
            ))}
          </ol>
        </>
      )
    case 'offer':
      return (
        <div className="offer">
          <div>
            <h2>{b.title}</h2>
            <p>{b.text}</p>
          </div>
          <div>
            <Phones c={c} />
            <Mail c={c} />
            <p>
              {c.address[0]}, {c.address[1]}
            </p>
          </div>
        </div>
      )
    case 'prose':
      return (
        <div className="prose">
          {b.sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <div>
                <Paragraphs text={s.text} />
                {s.list && <Dots items={s.list} />}
                <Shots images={s.images} />
              </div>
            </section>
          ))}
        </div>
      )
    case 'catalog':
      return (
        <>
          <Chips items={b.sections} />
          {b.sections.map((s) => (
            <section className="group" id={s.id} key={s.id}>
              <h2>{s.title}</h2>
              <div>
                {s.text && <p>{joined(s.text)}</p>}
                {s.list && <Dots items={s.list} />}
                {s.links && (
                  <ul className="links">
                    {s.links.map((l) => (
                      <li key={l.href}>
                        <A href={l.href}>{l.label}</A>
                      </li>
                    ))}
                  </ul>
                )}
                {s.wide && <Picture className="wide" media={s.wide} sizes="60rem" />}
                <Shots images={s.images} />
                {s.missing && <Missing>{s.missing}</Missing>}
              </div>
            </section>
          ))}
        </>
      )
    case 'works':
      return (
        <>
          <Chips items={b.sections} />
          {b.sections.map((s) => (
            <section className="group" id={s.id} key={s.id}>
              <div>
                <h2>{joined(s.title)}</h2>
                <Shots images={s.images} />
              </div>
              <dl className="entries">
                {s.entries.map((e) => (
                  <div key={e.label}>
                    <dt>{joined(e.label)}</dt>
                    <dd>
                      {e.text && <p>{joined(e.text)}</p>}
                      {e.list && <Dots items={e.list} />}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </>
      )
    case 'contact':
      return (
        <div className="columns">
          <section>
            <h2>Telefon și e-mail</h2>
            <Phones c={c} />
            <p>
              Tel./fax: <a href={c.fax.href}>{c.fax.label}</a>
            </p>
            <Mail c={c} />
            <p>Persoană de contact: {c.person}</p>
            <p>
              Puteți folosi și <A href={OFFICIAL_FORM}>formularul de pe energoplast.ro</A>.
            </p>
          </section>
          <section>
            <h2>Unde ne găsiți</h2>
            <p>
              {c.name}
              <br />
              {c.address[0]}
              <br />
              {c.address[1]}
            </p>
            <p>
              <A href={MAP}>Comuna Bradu pe hartă</A>
            </p>
            <Missing>strada și numărul, programul de lucru. Sunați înainte de a veni.</Missing>
          </section>
        </div>
      )
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const c = await getGlobal<Contact>('contact')
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} data-tone={b.tone} key={i}>
      <div className="wrap">
        <Render block={b} c={c} />
      </div>
    </div>
  ))
}
