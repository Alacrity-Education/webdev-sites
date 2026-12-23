import React from 'react'
import { Categories } from '@/components/Categories'
import { FinderBlock } from '@/components/FinderBlock'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Block, Contact } from '@/types'

const OFFICIAL_FORM = 'https://www.romvalves.ro/?page_id=11'
const MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Strada Industriei 4B, Bistrița')

const Dots: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="dots">
    {items.map((l) => (
      <li key={l}>{joined(l)}</li>
    ))}
  </ul>
)
const Phone: React.FC<{ c: Contact }> = ({ c }) => (
  <p>
    <a className="big" href={c.phone.href}>
      {c.phone.label}
    </a>
  </p>
)
const Mail: React.FC<{ c: Contact }> = ({ c }) => (
  <p>
    <a className="big" href={`mailto:${c.email}`}>
      {c.email}
    </a>
  </p>
)
const Address: React.FC<{ c: Contact }> = ({ c }) => (
  <p>
    {joined(c.address[0]!)}
    <br />
    {joined(c.address[1]!)}
  </p>
)

const Render: React.FC<{ block: Block; c: Contact }> = ({ block: b, c }) => {
  switch (b.blockType) {
    case 'finder':
      return <FinderBlock />
    case 'categories':
      return (
        <>
          <h2>{b.title}</h2>
          <Categories />
        </>
      )
    case 'split':
      return (
        <div className="split">
          <Picture media={b.image} sizes="(min-width: 60rem) 60vw, 100vw" />
          <div>
            <h2>{b.title}</h2>
            <Dots items={b.list} />
            <Paragraphs text={b.text} />
          </div>
        </div>
      )
    case 'columns':
      return (
        <div className="columns">
          {b.columns.map((col) => (
            <section key={col.title}>
              <h2>{col.title}</h2>
              <Paragraphs text={col.text} />
              {col.link && (
                <p>
                  <A className="more" href={col.link.href}>
                    {col.link.label}
                  </A>
                </p>
              )}
            </section>
          ))}
        </div>
      )
    case 'prose':
      return (
        <div className="prose">
          {b.sections.map((s) => (
            <section id={s.id} key={s.title}>
              <h2>{s.title}</h2>
              <div>
                <Paragraphs text={s.text} />
                {s.list && <Dots items={s.list} />}
                <Paragraphs text={s.after} />
              </div>
            </section>
          ))}
        </div>
      )
    case 'gallery':
      return (
        <>
          <nav aria-label="Tipuri de robineți" className="chips">
            {b.groups.map((g) => (
              <a href={`#${g.id}`} key={g.id}>
                {g.title}
              </a>
            ))}
          </nav>
          {b.groups.map((g) => (
            <section className="shots" id={g.id} key={g.id}>
              <h2>
                {g.title}
                {g.en && (
                  <>
                    {' '}
                    <small lang="en">{g.en}</small>
                  </>
                )}
              </h2>
              <ul>
                {g.images.map((m) => (
                  <li key={m.id}>
                    <a href={m.url}>
                      <Picture media={m} sizes="(min-width: 64rem) 18rem, 45vw" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </>
      )
    case 'placeholder':
      return (
        <p className="placeholder">
          <strong>De completat:</strong> <Md>{b.text}</Md>
        </p>
      )
    case 'request':
      return (
        <div className="narrow">
          <h2>{b.title}</h2>
          <Dots items={b.list} />
        </div>
      )
    case 'order':
      return (
        <div className="order">
          <h2>{b.title}</h2>
          <Phone c={c} />
          <Mail c={c} />
          <Address c={c} />
        </div>
      )
    case 'contact':
      return (
        <div className="columns">
          <section>
            <h2>Telefon și e-mail</h2>
            <Phone c={c} />
            <Mail c={c} />
            <p>
              Puteți folosi și <A href={OFFICIAL_FORM}>formularul de pe romvalves.ro</A>.
            </p>
          </section>
          <section>
            <h2>Adresa</h2>
            <Address c={c} />
            <p>
              <A href={MAP}>Căutați adresa pe Google Maps</A>
            </p>
            <p className="placeholder">
              <strong>De completat:</strong> programul de lucru. Sunați înainte de a veni.
            </p>
          </section>
          <section>
            <h2>Date de identificare</h2>
            <p>
              {c.name}
              <br />
              Reg. Com.: {c.registration}
              <br />
              Cod fiscal: {c.cui}
            </p>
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
