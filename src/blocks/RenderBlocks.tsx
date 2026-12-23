import React from 'react'
import { Chevrons } from '@/components/Chevrons'
import { Picture } from '@/components/Picture'
import { Buttons, joined, T } from '@/components/Text'
import type { Action, Block, Lang, Media } from '@/types'

type Common = { lang: Lang; id?: string; title?: string; intro?: string; actions?: Action[]; tone?: 'pale' }
type Fact = [label: string, value: string]

const Section: React.FC<Common & { className?: string; children?: React.ReactNode }> = ({ lang, id, title, intro, actions, tone, className, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap ${className ?? ''}`}>
      {title && (
        <div className="section-head">
          <h2>{joined(title)}</h2>
          {intro && (
            <p>
              <T lang={lang}>{intro}</T>
            </p>
          )}
        </div>
      )}
      {children}
      <Buttons actions={actions} lang={lang} />
    </div>
  </section>
)

const FactList: React.FC<{ facts: Fact[]; lang: Lang }> = ({ facts, lang }) => (
  <dl className="facts">
    {facts.map(([label, value]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>
          <T lang={lang}>{value}</T>
        </dd>
      </div>
    ))}
  </dl>
)

/** Four works on the water supply of Bucharest, along a pipe: horizontal on wide screens, vertical on phones. */
const Route: React.FC<Common & { steps: { label: string; text: string }[] }> = ({ steps, ...section }) => (
  <Section {...section}>
    <ol className="route">
      {steps.map((s) => (
        <li key={s.label}>
          <div className="pipe">
            <Chevrons />
          </div>
          <h3>{s.label}</h3>
          <p>{joined(s.text)}</p>
        </li>
      ))}
    </ol>
  </Section>
)

/** A plain list beside its heading, with an optional photograph under the heading. */
const List: React.FC<Common & { items: string[]; media?: Media; caption?: string }> = ({ items, media, caption, ...section }) => (
  <Section {...section} className="split">
    {media && (
      <figure>
        <Picture lang={section.lang} media={media} />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    )}
    <ul className="ruled">
      {items.map((i) => (
        <li key={i}>
          <T lang={section.lang}>{i}</T>
        </li>
      ))}
    </ul>
  </Section>
)

type Product = { id: string; title: string; text?: string; photos: Media[] }

/** The three product groups. `short`: the home page, one photograph each. */
const Products: React.FC<Common & { items: Product[]; short?: boolean }> = ({ items, short, ...section }) => (
  <Section {...section}>
    <ul className={short ? 'products products-short' : 'products'}>
      {items.map((p) => (
        <li id={short ? undefined : p.id} key={p.id}>
          <div className="product-text">
            {section.title ? <h3>{joined(p.title)}</h3> : <h2>{joined(p.title)}</h2>}
            {p.text && (
              <p>
                <T lang={section.lang}>{p.text}</T>
              </p>
            )}
          </div>
          <div className="product-photos">
            {p.photos.map((m) => (
              <Picture key={m.id} lang={section.lang} media={m} />
            ))}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

type Work = { title: string; items?: string[]; facts?: Fact[]; media?: Media }

/** One group of the portfolio. */
const Works: React.FC<Common & { works: Work[] }> = ({ works, ...section }) => (
  <Section {...section}>
    <ul className="works">
      {works.map((w) => (
        <li key={w.title}>
          <div className="work-text">
            <h3>{joined(w.title)}</h3>
            {w.items && (
              <ul className="bullets">
                {w.items.map((i) => (
                  <li key={i}>{joined(i)}</li>
                ))}
              </ul>
            )}
            {w.facts && <FactList facts={w.facts} lang={section.lang} />}
          </div>
          {w.media && <Picture lang={section.lang} media={w.media} />}
        </li>
      ))}
    </ul>
  </Section>
)

/** Links to the groups of a long page. */
const Jump: React.FC<{ label: string; links: Action[] }> = ({ label, links }) => (
  <nav aria-label={label} className="wrap jump">
    {links.map((l) => (
      <a href={l.href} key={l.href}>
        {l.label}
      </a>
    ))}
  </nav>
)

const Facts: React.FC<Common & { facts: Fact[] }> = ({ facts, ...section }) => (
  <Section {...section}>
    <FactList facts={facts} lang={section.lang} />
  </Section>
)

/** Address, telephone and e-mail on the brand colour, at the end of a page. */
const Call: React.FC<{ lang: Lang; title: string; text: string; phone: Action; mail: Action }> = ({ title, text, phone, mail }) => (
  <section className="call">
    <div className="wrap">
      <div>
        <h2>{joined(title)}</h2>
        <p>{joined(text)}</p>
      </div>
      <p className="call-links">
        <a className="call-phone" href={phone.href}>
          {joined(phone.label)}
        </a>
        <a href={mail.href}>{mail.label}</a>
      </p>
    </div>
  </section>
)

/** Something the company still has to supply. Marked so nobody takes it for content. */
const Placeholder: React.FC<{ lang: Lang; items: string[] }> = ({ lang, items }) => (
  <div className="wrap">
    <aside className="placeholder">
      <strong>{lang === 'ro' ? 'De completat' : 'To be completed'}</strong>
      <ul className="bullets">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </aside>
  </div>
)

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  route: Route,
  list: List,
  products: Products,
  works: Works,
  jump: Jump,
  facts: Facts,
  call: Call,
  placeholder: Placeholder,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
