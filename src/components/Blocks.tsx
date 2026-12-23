import React from 'react'
import { getCompany, getCompartments } from '@/data/site'
import { T, tel, tight, type Lang } from '@/site/strings'
import type { Action, Block, Fact, Media } from '@/types'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'
import { Plan } from './Plan'
import { Profile } from './Profile'

type Base = { lang: Lang; title?: string; text?: string[]; tone?: 'pale'; id?: string }

const Section: React.FC<Omit<Base, 'lang'> & { children?: React.ReactNode }> = ({ title, text, tone, id, children }) => (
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
      <div key={i.label}>
        <dt>{joined(i.label)}</dt>
        <dd>
          <Md>{i.text}</Md>
        </dd>
      </div>
    ))}
  </dl>
)

const List: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="ticks">
    {items.map((i) => (
      <li key={i.slice(0, 32)}>
        <Md>{i}</Md>
      </li>
    ))}
  </ul>
)

const Note: React.FC<{ children?: string }> = ({ children }) =>
  children ? (
    <p className="source">
      <Md>{children}</Md>
    </p>
  ) : null

/** The ten compartments, to choose from. */
const Compartments = async ({ lang, note, actions, ...s }: Base & { note?: string; actions?: Action[] }) => {
  const [items, c] = await Promise.all([getCompartments(), getCompany(lang)])
  return (
    <Section {...s}>
      <Plan email={c.email} items={items} lang={lang} phone={c.phones[0]!} />
      <Note>{note}</Note>
      <Buttons actions={actions} />
    </Section>
  )
}

/** A photo with two or more short texts beside it. */
type Part = { title: string; text: string[] }
const Offers: React.FC<Base & { image: Media; parts: Part[] }> = ({ image, parts, lang: _, ...s }) => (
  <Section {...s}>
    <div className="split split-photo">
      <Picture media={image} />
      <div className="offers">
        {parts.map((p) => (
          <div key={p.title}>
            <h2>{joined(p.title)}</h2>
            <Paragraphs text={p.text} />
          </div>
        ))}
      </div>
    </div>
  </Section>
)

/** The section drawing with figures beside it. */
const Figures: React.FC<Base & { rows: Fact[]; actions?: Action[] }> = ({ rows, actions, lang, ...s }) => (
  <Section {...s}>
    <div className="split">
      <Profile lang={lang} />
      <div>
        <Rows items={rows} />
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

/** Groups under small headings, each with rows or a list. */
type Group = { title: string; rows?: Fact[]; list?: string[]; text?: string[] }
const Groups: React.FC<Base & { groups: Group[]; note?: string; actions?: Action[] }> = ({ groups, note, actions, lang: _, ...s }) => (
  <Section {...s}>
    <div className="groups">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{joined(g.title)}</h3>
          <Paragraphs text={g.text} />
          {g.rows && <Rows items={g.rows} />}
          {g.list && <List items={g.list} />}
        </div>
      ))}
    </div>
    <Note>{note}</Note>
    <Buttons actions={actions} />
  </Section>
)

/** A map beside text, rows and buttons. `crop` trims the empty margins above and below it. */
const Way: React.FC<Base & { image: Media; caption?: string; rows?: Fact[]; note?: string; actions?: Action[]; flip?: boolean; crop?: boolean }> = ({
  image, caption, rows, note, actions, flip, crop, lang, title, text, ...s
}) => (
  <Section {...s}>
    <div className={flip ? 'split split-flip' : 'split'}>
      <div>
        <div className="section-head">
          <h2>{joined(title ?? '')}</h2>
          <Paragraphs text={text} />
        </div>
        {rows && <Rows items={rows} />}
        <Note>{note}</Note>
        <Buttons actions={actions} />
      </div>
      <figure className={crop ? 'map map-crop' : 'map'}>
        <Photos images={[image]} lang={lang} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </Section>
)

const Gallery: React.FC<Base & { images: Media[]; plans?: boolean; captions?: boolean; note?: string }> = ({
  images, plans, captions, note, lang, ...s
}) => (
  <Section {...s}>
    <Photos captions={captions} images={images} lang={lang} plans={plans} />
    <Note>{note}</Note>
  </Section>
)

/** Something the company still has to supply. */
const Placeholder: React.FC<{ lang: Lang; text: string }> = ({ lang, text }) => (
  <div className="wrap placeholder-wrap">
    <p className="placeholder">
      <strong>{T[lang].missing}</strong> <Md>{text}</Md>
    </p>
  </div>
)

const Contact = async ({ lang, form }: { lang: Lang; form: Action & { text: string } }) => {
  const c = await getCompany(lang)
  const t = T[lang]
  return (
    <Section>
      <div className="contact">
        <div className="contact-main">
          <h2>{t.phone}</h2>
          {[...c.phones, c.mobile].map((p) => (
            <a className="phone" href={tel(p)} key={p}>
              {tight(p)}
            </a>
          ))}
          <h2>{t.email}</h2>
          <a className="phone" href={`mailto:${c.email}`}>
            {c.email}
          </a>
          <p>
            {form.text} <A href={form.href}>{form.label}</A>
          </p>
        </div>
        <Rows
          items={[
            { label: t.address, text: `${c.street}, ${c.city}. [${t.map}](${c.map})` },
            { label: t.fax, text: c.fax },
            { label: t.developer, text: c.name },
            { label: t.register, text: c.register },
            { label: t.taxId, text: c.taxId },
          ]}
        />
      </div>
    </Section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  compartments: Compartments,
  contact: Contact,
  figures: Figures,
  gallery: Gallery,
  groups: Groups,
  offers: Offers,
  placeholder: Placeholder,
  way: Way,
}

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
