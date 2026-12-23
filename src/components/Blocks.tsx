import React from 'react'
import { getCompany } from '@/data/site'
import { tel, tight } from '@/site/strings'
import type { Action, Block, Media, Row } from '@/types'
import { Icon } from './Icon'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'

type Base = { title?: string; tone?: 'pale'; id?: string }

const Section: React.FC<Base & { children?: React.ReactNode }> = ({ title, tone, id, children }) => (
  <section className={tone ? `band ${tone}` : 'band'} id={id}>
    <div className="wrap">
      {title && <h2 className="section-title">{joined(title)}</h2>}
      {children}
    </div>
  </section>
)

const Rows: React.FC<{ rows: { label: string; text: React.ReactNode }[] }> = ({ rows }) => (
  <dl className="rows">
    {rows.map((r) => (
      <div key={r.label}>
        <dt>{r.label}</dt>
        <dd>{typeof r.text === 'string' ? <Md>{r.text}</Md> : r.text}</dd>
      </div>
    ))}
  </dl>
)

type ProseProps = { text?: string[]; list?: string[]; after?: string[] }
const Text: React.FC<ProseProps> = ({ text, list, after }) => (
  <div className="prose">
    <Paragraphs text={text} />
    {list && (
      <ul>
        {list.map((l) => (
          <li key={l}>{joined(l)}</li>
        ))}
      </ul>
    )}
    <Paragraphs text={after} />
  </div>
)
const Prose: React.FC<Base & ProseProps> = ({ text, list, after, ...s }) => (
  <Section {...s}>
    <Text after={after} list={list} text={text} />
  </Section>
)

/** The company in words, its first dates beside them. */
const Story: React.FC<Base & ProseProps & { steps: { when: string; text: string }[] }> = ({ text, list, after, steps, ...s }) => (
  <Section {...s}>
    <div className="story">
      <Text after={after} list={list} text={text} />
      <ol className="dates">
        {steps.map((d) => (
          <li key={d.when}>
            <h3>{d.when}</h3>
            <p>
              <Md>{d.text}</Md>
            </p>
          </li>
        ))}
      </ol>
    </div>
  </Section>
)

/** Published data beside a photo. */
type FactsProps = Base & { image: Media; rows: Row[]; note?: string; actions?: Action[]; flip?: boolean; portrait?: boolean }
const Facts: React.FC<FactsProps> = ({ image, rows, note, actions, flip, portrait, title, ...s }) => (
  <Section {...s}>
    <div className={`facts${flip ? ' flip' : ''}${portrait ? ' portrait' : ''}`}>
      {portrait ? (
        <a className="facts-photo" href={image.url}>
          <Picture media={image} />
          <span className="open">Deschideți imaginea</span>
        </a>
      ) : (
        <div className="facts-photo">
          <Picture media={image} sizes="(min-width: 58rem) 36rem, 100vw" />
        </div>
      )}
      <div>
        <h2 className="section-title">{joined(title!)}</h2>
        <Rows rows={rows} />
        {note && <p className="note">{joined(note)}</p>}
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

/** From the panels to the grid, one line through five stages. */
const Chain: React.FC<Base & { items: { icon: string; title: string; text: string }[] }> = ({ items, ...s }) => (
  <Section {...s}>
    <ol className="chain">
      {items.map((i) => (
        <li key={i.title}>
          <Icon name={i.icon} />
          <div>
            <h3>{i.title}</h3>
            <p>{joined(i.text)}</p>
          </div>
        </li>
      ))}
    </ol>
  </Section>
)

/** Energy and green certificates: one delivery, two markets. */
const Markets: React.FC<Base & { text?: string[] }> = ({ text, ...s }) => (
  <Section {...s}>
    <Paragraphs text={text} />
    <div className="markets">
      <p className="market-start">
        <strong>Energia livrată în rețea</strong>
      </p>
      <ul>
        <li>
          <h3>Energia electrică</h3>
          <p>Se vindea pe piața de energie electrică, unde se forma prețul ei.</p>
        </li>
        <li>
          <h3>Certificatele verzi</h3>
          <p>
            Producătorul le primea pentru energia livrată și le vindea pe o piață paralelă. Le cumpărau furnizorii, care
            trebuiau să dețină certificate pentru cota lor obligatorie de energie regenerabilă.
          </p>
        </li>
      </ul>
    </div>
  </Section>
)

/** Four moments of the construction, each opening its part of the gallery. */
type Moment = { when: string; title: string; href: string; image: Media }
const Strip: React.FC<Base & { items: Moment[] }> = ({ items, ...s }) => (
  <Section {...s}>
    <ul className="strip">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>
            <Picture media={{ ...i.image, alt: '' }} />
            <span className="strip-when">{i.when}</span>
            <span className="strip-title">{i.title}</span>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)

/** The construction, stage by stage. */
type Phase = { id: string; title: string; when: string; images: Media[] }
const Phases: React.FC<{ items: Phase[]; actions?: Action[] }> = ({ items, actions }) => (
  <>
    <nav aria-label="Etapele construcției" className="jump">
      <ul className="wrap">
        {items.map((i) => (
          <li key={i.id}>
            <A href={`#${i.id}`}>{i.title}</A>
          </li>
        ))}
      </ul>
    </nav>
    <div className="wrap phases">
      {items.map((i) => (
        <section className="phase" id={i.id} key={i.id}>
          <div>
            <h2>{i.title}</h2>
            <p>{i.when}</p>
          </div>
          <Photos captions images={i.images} />
        </section>
      ))}
      <Buttons actions={actions} />
    </div>
  </>
)

const Contact: React.FC<{ image: Media }> = async ({ image }) => {
  const c = await getCompany()
  const mail = (m: string) => <a href={`mailto:${m}`}>{m}</a>
  return (
    <Section>
      <div className="contact">
        <Rows
          rows={[
            { label: 'Telefon și fax', text: <a className="big" href={tel(c.phone)}>{tight(c.phone)}</a> },
            { label: 'E-mail', text: mail(c.email) },
            { label: 'Certificate verzi', text: mail(c.greenEmail) },
            {
              label: 'Sediu',
              text: (
                <>
                  {tight(c.street)}, {c.city}
                  <br />
                  <A href={c.map}>Vedeți strada pe hartă</A>
                </>
              ),
            },
            {
              label: 'Parcul solar',
              text: (
                <>
                  {c.park}
                  <br />
                  <A href={c.parkMap}>Vedeți punctul {tight(c.coordinates)} pe hartă</A>
                </>
              ),
            },
            { label: 'Societatea', text: c.name },
            { label: 'Registrul Comerțului', text: c.register },
            { label: 'CIF', text: tight(c.taxId) },
          ]}
        />
        <figure>
          <Picture media={image} />
          <figcaption>Parcul de la Crevedia, mai 2012</figcaption>
        </figure>
      </div>
    </Section>
  )
}

/** Something the company still has to supply. */
const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <Section>
    <p className="placeholder">
      <strong>De completat:</strong> <Md>{text}</Md>
    </p>
  </Section>
)

/** The closing strip: whom to call or write to. */
const Call: React.FC<{ title: string; text: string; green?: boolean }> = async ({ title, text, green }) => {
  const c = await getCompany()
  const email = green ? c.greenEmail : c.email
  return (
    <section className="call">
      <div className="wrap">
        <div>
          <h2>{joined(title)}</h2>
          <p>{joined(text)}</p>
        </div>
        <p className="call-lines">
          <a href={tel(c.phone)}>{tight(c.phone)}</a>
          <a href={`mailto:${email}`}>{email}</a>
        </p>
      </div>
    </section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  call: Call,
  chain: Chain,
  contact: Contact,
  facts: Facts,
  markets: Markets,
  phases: Phases,
  placeholder: Placeholder,
  prose: Prose,
  story: Story,
  strip: Strip,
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
