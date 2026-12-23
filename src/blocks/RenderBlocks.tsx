import React from 'react'
import { Clip } from '@/components/Clip'
import { Buttons, Paragraphs, T } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Action, Block, Contact, Media, Size } from '@/types'
import { SizeTable } from './Sizes'

type Base = { title: string; id?: string }

const Section: React.FC<{ title?: string; id?: string; className?: string; children: React.ReactNode }> = ({ title, id, className = '', children }) => (
  <section className={`band ${className}`} id={id}>
    <div className="wrap">
      {title && (
        <h2>
          <T>{title}</T>
        </h2>
      )}
      {children}
    </div>
  </section>
)

/** One picture beside a short text. `plain`: a picture without its own background. */
const Use: React.FC<Base & { text: string[]; image: Media; plain?: boolean; actions?: Action[] }> = ({ title, id, text, image, plain, actions }) => (
  <Section id={id}>
    <div className="use">
      <div className={plain ? 'use-plain' : undefined}>
        <Picture media={image} />
      </div>
      <div className="text">
        <h2>
          <T>{title}</T>
        </h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} quiet />
      </div>
    </div>
  </Section>
)

/** The one large green area. */
const Field: React.FC<Base & { text: string[] }> = ({ title, id, text }) => (
  <section className="band field" id={id}>
    <div className="wrap field-grid">
      <h2>{title}</h2>
      <div className="text">
        <Paragraphs text={text} />
      </div>
    </div>
  </section>
)

const Columns: React.FC<Base & { items: { title: string; text: string }[] }> = ({ items, ...s }) => (
  <Section {...s}>
    <ul className="columns">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          <p>
            <T>{i.text}</T>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

/** The types of the size table, by name only. */
async function Range({ text, actions, ...s }: Base & { text: string; actions?: Action[] }) {
  const { rows } = await getGlobal<{ rows: Size[] }>('sizes')
  return (
    <Section {...s} className="pale">
      <p className="text">{text}</p>
      <ul className="range">
        {[...new Set(rows.map((r) => r.type))].map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <Buttons actions={actions} quiet />
    </Section>
  )
}

async function Sizes({ text, ...s }: Base & { text: string }) {
  const { rows } = await getGlobal<{ rows: Size[] }>('sizes')
  return (
    <Section {...s} className="pale">
      <p className="text">{text}</p>
      <SizeTable rows={rows} />
    </Section>
  )
}

const Steps: React.FC<{ steps: { title: string; text: string; image?: Media; actions?: Action[] }[] }> = ({ steps }) => (
  <Section>
    <ol className="steps">
      {steps.map((s) => (
        <li key={s.title}>
          <div className="text">
            <h2>
              <T>{s.title}</T>
            </h2>
            <p>
              <T>{s.text}</T>
            </p>
            <Buttons actions={s.actions} quiet />
          </div>
          {s.image && <Picture media={s.image} />}
        </li>
      ))}
    </ol>
  </Section>
)

const Prose: React.FC<Base & { text: string[] }> = ({ title, id, text }) => (
  <Section id={id}>
    <div className="row">
      <h2>{title}</h2>
      <div className="text">
        <Paragraphs text={text} />
      </div>
    </div>
  </Section>
)

const Quote: React.FC<{ text: string; by: string }> = ({ text, by }) => (
  <section className="band field">
    <Clip className="field-clip" />
    <figure className="wrap">
      <blockquote>“{text}”</blockquote>
      <figcaption>{by}</figcaption>
    </figure>
  </section>
)

/** Something the company still has to supply. Marked so nobody takes it for content. */
const Placeholder: React.FC<Base & { text: string }> = ({ title, text }) => (
  <Section className="after">
    <aside className="placeholder">
      <strong>To be completed: {title}</strong>
      <p>{text}</p>
    </aside>
  </Section>
)

async function ContactBlock() {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section>
      <h2 className="sr">Phone, e-mail and address</h2>
      <dl className="facts">
        <div>
          <dt>Phone</dt>
          <dd>
            <a href={c.phone.href}>{c.phone.label}</a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd>
            {c.address.map((l) => (
              <span key={l}>
                <T>{l}</T>
              </span>
            ))}
          </dd>
        </div>
      </dl>
    </Section>
  )
}

const LETTER = `subject=${encodeURIComponent('Quick-Bind order')}&body=${encodeURIComponent(
  'Type and Ø:\r\nQuantity (rolls, cartons or pallets):\r\nDelivery address:\r\nName, company and phone:\r\n',
)}`

/** What to say when ordering, and a letter with these lines already in it. */
async function Enquiry({ text, list, ...s }: Base & { text: string; list: string[] }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...s} className="pale">
      <div className="text">
        <p>{text}</p>
        <ul className="bullets">
          {list.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <Buttons
          actions={[
            { label: 'Write the e-mail', href: `mailto:${c.email}?${LETTER}` },
            { label: `Call ${c.phone.label}`, href: c.phone.href },
          ]}
        />
      </div>
    </Section>
  )
}

/** Last section of most pages. */
async function Order({ title, text }: Base & { text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band order">
      <div className="wrap row">
        <div className="text">
          <h2>
            <T>{title}</T>
          </h2>
          <p>{text}</p>
        </div>
        <Buttons
          actions={[
            { label: 'Order now', href: '/contact#order' },
            { label: `Call ${c.phone.label}`, href: c.phone.href },
          ]}
        />
      </div>
    </section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  columns: Columns,
  contact: ContactBlock,
  enquiry: Enquiry,
  field: Field,
  order: Order,
  placeholder: Placeholder,
  prose: Prose,
  quote: Quote,
  range: Range,
  sizes: Sizes,
  steps: Steps,
  use: Use,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
