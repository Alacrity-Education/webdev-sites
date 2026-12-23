import React from 'react'
import { getCompany } from '@/data/site'
import { tel, tight } from '@/site/strings'
import type { Action, Block, Fact, Media } from '@/types'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Picture } from './Picture'

type Base = { title?: string; text?: string[]; id?: string }

const Note: React.FC<{ children?: string }> = ({ children }) =>
  children ? (
    <p className="note">
      <Md>{children}</Md>
    </p>
  ) : null

/** Photos at their own size, three in a row. */
const Photos: React.FC<Base & { images: Media[]; note?: string; actions?: Action[] }> = ({ id, title, text, images, note, actions }) => (
  <section className="band" id={id}>
    <div className="wrap">
      {title && (
        <div className="section-head">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
      )}
      <ul className="photos">
        {images.map((m) => (
          <li key={m.id}>
            <figure>
              <Picture media={m} />
              <figcaption>{m.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <Note>{note}</Note>
      <Buttons actions={actions} />
    </div>
  </section>
)

/** The green band about freight, with the published facts in large type. */
const Freight: React.FC<Base & { facts: Fact[]; note?: string; actions?: Action[] }> = ({ id, title, text, facts, note, actions }) => (
  <section className="freight" id={id}>
    <div className="wrap">
      <div>
        <h2>{joined(title!)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <div>
        <dl>
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>
                <Md>{f.text}</Md>
              </dd>
            </div>
          ))}
        </dl>
        <Note>{note}</Note>
      </div>
    </div>
  </section>
)

const Split: React.FC<Base & { image: Media; rows: Fact[]; note?: string }> = ({ id, title, text, image, rows, note }) => (
  <section className="band" id={id}>
    <div className="wrap split">
      <div>
        <h2>{joined(title!)}</h2>
        <Paragraphs text={text} />
        <dl className="rows">
          {rows.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>
                <Md>{r.text}</Md>
              </dd>
            </div>
          ))}
        </dl>
        <Note>{note}</Note>
      </div>
      <figure>
        <Picture media={image} />
        <figcaption>{image.caption}</figcaption>
      </figure>
    </div>
  </section>
)

/** Something the company still has to supply. */
const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <div className="wrap placeholder-wrap">
    <p className="placeholder">
      <strong>De completat de firmă:</strong> <Md>{text}</Md>
    </p>
  </div>
)

/** Address, phones and e-mail. `subjects` adds one e-mail link per kind of request, with the questions already in the message. */
const FIELDS = ['Nume', 'Societate', 'Telefon', 'Oraș', 'Mesaj']
const Contact = async ({ id, title, text, note, subjects, write }: Base & { note?: string; subjects: string[]; write: { title: string; text: string } }) => {
  const c = await getCompany()
  const body = encodeURIComponent(FIELDS.map((f) => `${f}: `).join('\r\n'))
  return (
    <section className="band" id={id}>
      <div className="wrap contact">
        <div>
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={text} />
          <dl className="rows">
            <div>
              <dt>Telefon</dt>
              <dd>
                <a href={tel(c.phone)}>{tight(c.phone)}</a>
              </dd>
            </div>
            <div>
              <dt>Mobil</dt>
              <dd>
                <a href={tel(c.mobile)}>{tight(c.mobile)}</a>
              </dd>
            </div>
            <div>
              <dt>Fax</dt>
              <dd>{tight(c.fax)}</dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </dd>
            </div>
            <div>
              <dt>Adresă</dt>
              <dd>
                <address>
                  {tight(c.street)}, {tight(c.city)}
                </address>
                <A href={c.map}>Vedeți adresa pe hartă</A>
              </dd>
            </div>
          </dl>
          <Note>{note}</Note>
        </div>
        <div className="write" id="mesaj">
          <h2>{write.title}</h2>
          <p>{write.text}</p>
          <ul>
            {subjects.map((s) => (
              <li key={s}>
                <a href={`mailto:${c.email}?subject=${encodeURIComponent(s)}&body=${body}`}>
                  {s}
                  <svg aria-hidden="true" height="18" viewBox="0 0 24 24" width="18">
                    <path d="M3 5h18v14H3zM3 6l9 7 9-7" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** The closing strip of the inner pages. */
const Ask = async ({ title, text, subject }: { title: string; text: string; subject: string }) => {
  const c = await getCompany()
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <Buttons
          actions={[
            { label: `Sunați ${c.phone}`, href: tel(c.phone) },
            { label: c.mobile, href: tel(c.mobile) },
            { label: 'Scrieți un e-mail', href: `mailto:${c.email}?subject=${encodeURIComponent(subject)}` },
          ]}
        />
      </div>
    </section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  ask: Ask,
  contact: Contact,
  freight: Freight,
  photos: Photos,
  placeholder: Placeholder,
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
