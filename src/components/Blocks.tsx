import React from 'react'
import { getCompany } from '@/data/site'
import { tel, tight } from '@/site/strings'
import type { Action, Block, Media } from '@/types'
import { Drawing } from './Drawing'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'

type Base = { title?: string; text?: string[]; tone?: 'pale'; id?: string }

const Section: React.FC<Base & { children?: React.ReactNode }> = ({ title, text, tone, id, children }) => (
  <section className={tone ? `band ${tone}` : 'band'} id={id}>
    <div className="wrap">
      {title && (
        <div className="section-head">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
      )}
      {children}
    </div>
  </section>
)

/** The activities, each with a photo, or a drawing where there is none. */
type Tile = { title: string; href: string; image?: Media; drawing?: string }
const Tiles: React.FC<Base & { items: Tile[]; note?: string }> = ({ items, note, ...s }) => (
  <Section {...s}>
    <ul className="tiles">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>
            <span className="tile-top">{i.image ? <Picture media={{ ...i.image, alt: '' }} /> : <Drawing name={i.drawing!} />}</span>
            <span className="tile-name">{i.title}</span>
          </A>
        </li>
      ))}
    </ul>
    {note && <p className="source">{joined(note)}</p>}
  </Section>
)

/** The three kinds of space to let. */
const KINDS = [
  { drawing: 'comerciale', label: 'Spații comerciale' },
  { drawing: 'productie', label: 'Spații de producție' },
  { drawing: 'depozitare', label: 'Spații de depozitare' },
]
const Spaces: React.FC<Base & { line?: string; actions?: Action[] }> = async ({ line, actions, ...s }) => {
  const call = line && (await getCompany()).lines.find((l) => l.id === line)
  return (
    <Section {...s}>
      <ul className="kinds">
        {KINDS.map((k) => (
          <li key={k.label}>
            <Drawing name={k.drawing} />
            <h3>{k.label}</h3>
          </li>
        ))}
      </ul>
      <Buttons actions={[...(call ? [{ label: `${call.text}: ${call.phone}`, href: tel(call.phone) }] : []), ...(actions ?? [])]} />
    </Section>
  )
}

/** One hall: what it is and the number to call beside its photos. */
type HallProps = { id: string; title: string; text?: string; line: string; images?: Media[]; drawing?: string; missing?: string }
const Hall = async ({ id, title, text, line, images, drawing, missing }: HallProps) => {
  const call = (await getCompany()).lines.find((l) => l.id === line)!
  return (
    <section className="hall" id={id}>
      <div className="wrap">
        <div className="stack">
          <h2>{title}</h2>
          {text && <p>{joined(text)}</p>}
          <p>
            <a className="btn" href={tel(call.phone)}>
              Rezervări: {tight(call.phone)}
            </a>
          </p>
        </div>
        {images ? (
          <Photos images={images} />
        ) : (
          <div className="hall-drawing">
            <Drawing name={drawing!} />
            {missing && (
              <p>
                <strong>De completat:</strong> {missing}.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

const Gallery: React.FC<Base & { images: Media[]; captions?: boolean; note?: string }> = ({ images, captions, note, ...s }) => (
  <Section {...s}>
    <Photos captions={captions} images={images} />
    {note && <p className="source">{joined(note)}</p>}
  </Section>
)

const Jump: React.FC<{ items: Action[] }> = ({ items }) => (
  <nav aria-label="Pe această pagină" className="jump">
    <ul className="wrap">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>{i.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Something the company still has to supply. */
const Placeholder: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <Section title={title}>
    <p className="placeholder">
      <strong>De completat:</strong> <Md>{text}</Md>
    </p>
  </Section>
)

/** Address, general phone and e-mail. */
const Place: React.FC<Base> = async (s) => {
  const c = await getCompany()
  return (
    <Section {...s}>
      <dl className="rows">
        <div>
          <dt>Adresă</dt>
          <dd>
            {tight(c.street)}, {tight(c.city)}
            <br />
            <A href={c.map}>Vedeți locul pe hartă</A>
          </dd>
        </div>
        <div>
          <dt>Telefon</dt>
          <dd>
            <a href={tel(c.phone)}>{tight(c.phone)}</a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>Fax</dt>
          <dd>{tight(c.fax)}</dd>
        </div>
      </dl>
    </Section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  gallery: Gallery,
  hall: Hall,
  jump: Jump,
  place: Place,
  placeholder: Placeholder,
  spaces: Spaces,
  tiles: Tiles,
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
