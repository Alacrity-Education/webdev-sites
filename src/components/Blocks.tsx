import React from 'react'
import { getCompany } from '@/data/site'
import { num, shown, T, tel, tight } from '@/site/strings'
import type { Action, Block, Fact, Lang, Media } from '@/types'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'
import { PlotCards, PlotList } from './Plots'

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

export const Rows: React.FC<{ items: Fact[] }> = ({ items }) => (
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

const Note: React.FC<{ children?: string }> = ({ children }) =>
  children ? (
    <p className="source">
      <Md>{children}</Md>
    </p>
  ) : null

const Ticks: React.FC<{ list: string[]; wide?: boolean }> = ({ list, wide }) => (
  <ul className={wide ? 'ticks ticks-wide' : 'ticks'}>
    {list.map((i) => (
      <li key={i}>
        <Md>{i}</Md>
      </li>
    ))}
  </ul>
)

/** All plots on offer as a list. */
const Plots: React.FC<Base & { lang?: Lang; actions?: Action[] }> = ({ lang, actions, ...s }) => (
  <Section {...s}>
    <PlotList lang={lang} />
    <Buttons actions={actions} />
  </Section>
)

/** All plots on offer with photos, by county. */
const Counties: React.FC = () => (
  <div className="wrap counties">
    <PlotCards />
  </div>
)

/** Plots already sold: name, place and area only. */
type SoldPlot = { name: string; county: string; area: number }
const Sold: React.FC<Base & { items: SoldPlot[] }> = ({ items, ...s }) => (
  <Section {...s}>
    <ul className="sold">
      {items.map((i) => (
        <li key={i.name}>
          <strong>{joined(i.name)}</strong>
          <span>
            {i.county}, {num(i.area)}&nbsp;m²
          </span>
        </li>
      ))}
    </ul>
  </Section>
)

/** One large photo with the text under it, in two columns. */
const Feature: React.FC<Base & { image: Media; facts?: Fact[]; actions?: Action[]; note?: string }> = ({ image, title, text, facts, actions, note, ...s }) => (
  <Section {...s}>
    <figure className="feature">
      <Picture media={image} />
      {note && <figcaption>{note}</figcaption>}
    </figure>
    <div className="columns">
      <h2>{joined(title ?? '')}</h2>
      <div className="stack">
        <Paragraphs text={text} />
        {facts && <Rows items={facts} />}
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

const Split: React.FC<Base & { image: Media; flip?: boolean; note?: string; list?: string[]; rows?: Fact[]; actions?: Action[] }> = ({
  image, flip, note, list, rows, actions, title, text, ...s
}) => (
  <Section {...s}>
    <div className={flip ? 'split split-flip' : 'split'}>
      <div className="stack">
        <h2>{joined(title ?? '')}</h2>
        <Paragraphs text={text} />
        {list && <Ticks list={list} />}
        {rows && <Rows items={rows} />}
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={image} />
        {note && <figcaption>{note}</figcaption>}
      </figure>
    </div>
  </Section>
)

/** A list, or rows of label and text. */
const Details: React.FC<Base & { list?: string[]; rows?: Fact[]; note?: string; actions?: Action[] }> = ({ list, rows, note, actions, ...s }) => (
  <Section {...s}>
    {list && <Ticks list={list} wide />}
    {rows && <Rows items={rows} />}
    <Note>{note}</Note>
    <Buttons actions={actions} />
  </Section>
)

const Gallery: React.FC<Base & { images: Media[]; plans?: boolean; captions?: boolean; note?: string }> = ({ images, plans, captions, note, ...s }) => (
  <Section {...s}>
    <Photos captions={captions} images={images} plans={plans} />
    <Note>{note}</Note>
  </Section>
)

/** Projects with place, kind of work and value. */
type Project = { name: string; place: string; work: string; value: string }
const Projects: React.FC<Base & { items: Project[]; note?: string }> = ({ items, note, ...s }) => (
  <Section {...s}>
    <ul className="projects">
      {items.map((i) => (
        <li key={i.name}>
          <h3>{joined(i.name)}</h3>
          <p>{i.place}</p>
          <p>{i.work}</p>
          <p className="projects-value">{tight(i.value)}</p>
        </li>
      ))}
    </ul>
    <Note>{note}</Note>
  </Section>
)

/** Clients as the company shows them: a photo of the building or the client's own mark. */
type Client = { name: string; place?: string; image: Media; href?: string }
const Clients: React.FC<Base & { items: Client[]; logos?: boolean; note?: string }> = ({ items, logos, note, ...s }) => (
  <Section {...s}>
    <ul className={logos ? 'clients clients-logos' : 'clients'}>
      {items.map((i) => (
        <li key={i.name}>
          <Picture media={i.image} />
          <strong>{i.href ? <A href={i.href}>{i.name}</A> : joined(i.name)}</strong>
          {i.place && <span>{i.place}</span>}
        </li>
      ))}
    </ul>
    <Note>{note}</Note>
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
const Ask = async ({ id, title, text, lang = 'ro' }: { id?: string; title: string; text: string; lang?: Lang }) => {
  const c = await getCompany()
  return (
    <section className="ask" id={id}>
      <div className="wrap">
        <div className="stack">
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
          <address>
            {tight(c.street)}, {tight(c.city)}
            <br />
            <A away={T[lang].elsewhere} href={c.map}>
              {T[lang].find}
            </A>
          </address>
        </div>
        <Buttons
          actions={[
            { label: shown(c.phone, lang), href: tel(c.phone) },
            { label: c.email, href: `mailto:${c.email}` },
          ]}
        />
      </div>
    </section>
  )
}

const Contact = async () => {
  const c = await getCompany()
  return (
    <Section>
      <Rows
        items={[
          { label: 'Telefon', text: `[${c.phone}](${tel(c.phone)})` },
          { label: 'E-mail', text: `[${c.email}](mailto:${c.email})` },
          { label: 'Fax', text: c.fax },
          { label: 'Adresă', text: `${c.street}, ${c.city} · [Căutați adresa pe hartă](${c.map})` },
          { label: 'Mesaj scris', text: `[Formularul de contact Nervia](${c.form})` },
        ]}
      />
    </Section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  ask: Ask,
  clients: Clients,
  contact: Contact,
  counties: Counties,
  details: Details,
  feature: Feature,
  gallery: Gallery,
  placeholder: Placeholder,
  plots: Plots,
  projects: Projects,
  sold: Sold,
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
