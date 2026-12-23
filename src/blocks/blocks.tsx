import React from 'react'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Action, Contact, Media } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

type Fact = { label: string; value: string }
const FactList: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{joined(f.label)}</dt>
        <dd>
          <Md>{f.value}</Md>
        </dd>
      </div>
    ))}
  </dl>
)

/** Labels and values. */
export const Facts: React.FC<SectionProps & { items: Fact[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <FactList items={items} />
    <Buttons actions={actions} />
  </Section>
)

type Use = { name: string; text?: string }

/** What the filler is for: roads first and large, the other uses in a list beside it. */
export const Uses: React.FC<SectionProps & { main: Use; items: Use[]; actions?: Action[] }> = ({ main, items, actions, ...section }) => (
  <Section {...section}>
    <div className="uses">
      <div className="uses-main">
        <h3>{main.name}</h3>
        <p>{joined(main.text ?? '')}</p>
      </div>
      <ul>
        {items.map((u) => (
          <li key={u.name}>
            <strong>{u.name}</strong>
            {u.text && <span>{joined(u.text)}</span>}
          </li>
        ))}
      </ul>
    </div>
    <Buttons actions={actions} />
  </Section>
)

type SplitProps = SectionProps & { image: Media; image2?: Media; flip?: boolean; text?: string[]; list?: string[]; facts?: Fact[]; actions?: Action[] }

/** Photos beside text, a list or figures. */
export const Split: React.FC<SplitProps> = ({ image, image2, flip, text, list, facts, actions, title, ...section }) => (
  <Section {...section}>
    <div className={flip ? 'split flip' : image2 ? 'split pair' : 'split'}>
      <div className="split-photos">
        <Picture media={image} />
        {image2 && <Picture media={image2} />}
      </div>
      <div className="prose">
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs text={text} />
        {list && (
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        )}
        {facts && <FactList items={facts} />}
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

/** The process, one step after another along the road of the company's mark. */
export const Steps: React.FC<SectionProps & { items: { title: string; text: string; image?: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((s, i) => (
        <li key={s.title}>
          <div>
            <h2 className="as-h3">
              {i + 1}. {s.title}
            </h2>
            <p>{joined(s.text)}</p>
          </div>
          {s.image && <Picture className="low" media={s.image} />}
        </li>
      ))}
    </ol>
  </Section>
)

/** The company's motto, on its blue. */
export const Motto: React.FC<{ title: string; text: string[] }> = ({ title, text }) => (
  <section className="blue">
    <div className="wrap">
      <h2>{joined(title)}</h2>
      <Paragraphs text={text} />
    </div>
  </section>
)

/** How to order: phone, e-mail, hours. */
export async function Order({ title, text, hours }: { title: string; text: string[]; hours: string }) {
  const { phone, email } = await getGlobal<Contact>('contact')
  return (
    <section className="blue order">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <Paragraphs text={text} />
        </div>
        <div>
          <p className="phone">
            <a href={tel(phone)}>{phone}</a>
          </p>
          <p>
            <a href={`mailto:${email}`}>{email}</a>
          </p>
          <p>{joined(hours)}</p>
        </div>
      </div>
    </section>
  )
}

/** The three logos of the project paid in part by the European Union. */
const Funders: React.FC = () => (
  <ul className="funders">
    <li>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="Cofinanțat de Uniunea Europeană" height={90} src="/ue.webp" width={416} />
    </li>
    <li>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="Guvernul României" height={88} src="/guvern.webp" width={88} />
    </li>
    <li>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="Regio Sud-Muntenia 2021–2027" height={88} src="/regio.webp" width={280} />
    </li>
  </ul>
)

/** The project notice, word for word as the company publishes it; a list inside `body` is an array. */
export const Notice: React.FC<{ title: string; body: (string | string[])[] }> = ({ title, body }) => (
  <section className="band">
    <div className="wrap stack">
      <Funders />
      <h2>{title}</h2>
      <div className="prose">
        {body.map((b) =>
          typeof b === 'string' ? (
            <p key={b}>
              <Md>{b}</Md>
            </p>
          ) : (
            <ul className="bullets" key={b[0]}>
              {b.map((l) => (
                <li key={l}>
                  <Md>{l}</Md>
                </li>
              ))}
            </ul>
          ),
        )}
      </div>
    </div>
  </section>
)

/** The project paid in part by the European Union, with the logos the company shows beside it. */
export const Funding: React.FC<SectionProps & { text?: string[]; facts?: Fact[]; actions?: Action[] }> = ({ text, facts, actions, ...section }) => (
  <Section {...section}>
    <Funders />
    {text && (
      <div className="prose">
        <Paragraphs text={text} />
      </div>
    )}
    {facts && <FactList items={facts} />}
    <Buttons actions={actions} />
  </Section>
)

/** Documents on confilerproduct.ro. */
export const Documents: React.FC<SectionProps & { items: { label: string; href: string; note: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="documents">
      {items.map((d) => (
        <li key={d.href}>
          <A href={d.href}>{d.label}</A>
          <span className="muted">{joined(d.note)}</span>
        </li>
      ))}
    </ul>
  </Section>
)

/** The office and the plant. */
export async function Places(section: SectionProps) {
  const { places } = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <ul className="places">
        {places.map((p) => (
          <li id={p.id} key={p.id}>
            <h3>{p.title}</h3>
            <p>
              {p.lines.map((l) => (
                <React.Fragment key={l}>
                  {joined(l)}
                  <br />
                </React.Fragment>
              ))}
              <A href={p.map.href}>{p.map.label}</A>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
