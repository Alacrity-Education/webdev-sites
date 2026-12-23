import React from 'react'
import { getCompany } from '@/data/site'
import { tel, tight } from '@/site/strings'
import type { Action, Block, Media } from '@/types'
import { Elevation } from './Elevation'
import { FloorPanel } from './FloorPanel'
import { FloorPlan, type FloorItem } from './FloorPlan'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'

type Base = { title?: string; text?: string[]; tone?: 'pale'; id?: string }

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

/** The building beside the list of what each part of it holds. */
type Level = { zone: string; level: string; title: string; text: string; href: string }
const Levels: React.FC<Base & { items: Level[]; note: string }> = ({ items, note, title, text, id }) => (
  <Section id={id}>
    <div className="levels">
      <div className="levels-head">
        <h2>{title}</h2>
        <Paragraphs text={text} />
      </div>
      <Elevation />
      <div>
        <ul className="level-list">
          {items.map((i) => (
            <li className={`level level-${i.zone}`} key={i.zone}>
              <p className="level-name">{tight(i.level)}</p>
              <div>
                <h3>
                  <A href={i.href}>{i.title}</A>
                </h3>
                <p>{joined(i.text)}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="note">
          <Md>{note}</Md>
        </p>
      </div>
    </div>
  </Section>
)

const Split: React.FC<Base & { image: Media; flip?: boolean; note?: string; list?: string[]; actions?: Action[] }> = ({
  image, flip, note, list, actions, title, text, ...s
}) => (
  <Section {...s}>
    <div className={flip ? 'split split-flip' : 'split'}>
      <div className="stack">
        <h2>{joined(title ?? '')}</h2>
        <Paragraphs text={text} />
        {list && (
          <ul className="slabs">
            {list.map((i) => (
              <li key={i}>{joined(i)}</li>
            ))}
          </ul>
        )}
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={image} />
        {note && <figcaption>{note}</figcaption>}
      </figure>
    </div>
  </Section>
)

const Table: React.FC<Base & { head: string[]; rows: string[][]; actions?: Action[] }> = ({ head, rows, actions, ...s }) => (
  <Section {...s}>
    <table className="stackable">
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.join()}>
            {r.map((c, i) =>
              i ? (
                <td data-label={head[i]} key={i}>
                  {c === '–' ? <span className="sr">fără</span> : null}
                  {tight(c)}
                </td>
              ) : (
                <th key={i} scope="row">
                  {tight(c)}
                </th>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
    <Buttons actions={actions} />
  </Section>
)

const Floors: React.FC<{ items: FloorItem[]; head?: string[] }> = ({ items, head }) => (
  <div className="wrap floors">
    <FloorPanel />
    <div>
      {items.map((f) => (
        <section className="floor" id={f.id} key={f.id}>
          <h2>{tight(f.title)}</h2>
          <p>
            <Md>{f.text}</Md>
          </p>
          {f.plan && <FloorPlan floor={{ ...f, plan: f.plan }} head={head} />}
          <Buttons actions={f.actions} />
        </section>
      ))}
    </div>
  </div>
)

const Gallery: React.FC<Base & { images: Media[]; captions?: boolean; whole?: boolean; size?: 'large' }> = ({ images, captions, whole, size, ...s }) => (
  <Section {...s}>
    <Photos captions={captions} images={images} large={size === 'large'} whole={whole} />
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

/** The closing strip with the way to reach the company. */
const Ask = async ({ title, text }: { title: string; text: string }) => {
  const c = await getCompany()
  return (
    <section className="ask">
      <div className="wrap">
        <div className="stack">
          <h2>{title}</h2>
          <p>{joined(text)}</p>
        </div>
        <Buttons
          actions={[
            { label: c.phone, href: tel(c.phone) },
            { label: c.emails[0]!, href: `mailto:${c.emails[0]}` },
          ]}
        />
      </div>
    </section>
  )
}

const Contact = async ({ image }: { image: Media }) => {
  const c = await getCompany()
  return (
    <Section>
      <div className="split split-top">
        <dl className="rows">
          <div>
            <dt>Telefon</dt>
            <dd>
              <a className="phone phone-big" href={tel(c.phone)}>
                {tight(c.phone)}
              </a>
            </dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>
              {c.emails.map((e) => (
                <a className="phone" href={`mailto:${e}`} key={e}>
                  {e}
                </a>
              ))}
            </dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd>
              {tight(c.street)}, {tight(c.city)}
              <br />
              <A href={c.map}>Căutați adresa pe hartă</A>
            </dd>
          </div>
          <div>
            <dt>Facebook</dt>
            <dd>
              <A href={c.facebook}>CentralBusinessPlaza</A>
            </dd>
          </div>
        </dl>
        <figure>
          <Picture media={image} />
          <figcaption>Randare din proiect</figcaption>
        </figure>
      </div>
    </Section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  ask: Ask,
  contact: Contact,
  floors: Floors,
  gallery: Gallery,
  levels: Levels,
  placeholder: Placeholder,
  split: Split,
  table: Table,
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
