import React from 'react'
import { Gallery } from '@/components/Gallery'
import { Bullets, Buttons, Ext, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { photo } from '@/data/site'
import type { Action, Contact, PhotoRef, Ui } from '@/types'

type Site = { ui: Ui; contact: Contact }
type Head = { title?: string; id?: string; text?: string[]; tone?: 'pale' }

/** Every section of a page: heading, optional text, content, on white or on the pale tint. */
const Section: React.FC<Head & { children?: React.ReactNode }> = ({ title, id, text, tone, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap stack">
      {(title || text) && (
        <div className="prose">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={text} />
        </div>
      )}
      {children}
    </div>
  </section>
)

export const Prose: React.FC<Head & { list?: string[]; after?: string[]; actions?: Action[] }> = ({ list, after, actions, ...head }) => (
  <Section {...head}>
    {(list || after) && (
      <div className="prose">
        <Bullets list={list} />
        <Paragraphs text={after} />
      </div>
    )}
    <Buttons actions={actions} />
  </Section>
)

/** Text beside one photo. */
export const Split: React.FC<Site & Head & { list?: string[]; after?: string[]; image: PhotoRef; actions?: Action[]; flip?: boolean }> = ({
  ui, title, id, text, list, after, image, actions, tone, flip,
}) => {
  const p = photo(image, ui)
  return (
    <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
      <div className={`wrap split${flip ? ' flip' : ''}${p.height > p.width ? ' tall' : ''}`}>
        <div className="prose">
          <h2>{joined(title!)}</h2>
          <Paragraphs text={text} />
          <Bullets list={list} />
          <Paragraphs text={after} />
          <Buttons actions={actions} />
        </div>
        <figure>
          <Picture alt="" photo={p} />
          <figcaption>{p.caption}</figcaption>
        </figure>
      </div>
    </section>
  )
}

/** The products: a photo, a name, one line. The whole tile is the link. */
export const Tiles: React.FC<Site & Head & { items: { title: string; text: string; href: string; image: PhotoRef }[] }> = ({ ui, items, ...head }) => (
  <Section {...head}>
    <ul className="tiles">
      {items.map((i) => (
        <li key={i.href}>
          <Picture alt="" photo={photo(i.image, ui)} />
          <h3>
            <a href={i.href}>{i.title}</a>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

type Set = { title: string; id?: string; photos: PhotoRef[] }
export const Album: React.FC<Site & Head & { photos?: PhotoRef[]; sets?: Set[]; papers?: boolean }> = ({ ui, photos, sets, papers, ...head }) => {
  const { zoom, photo: name, prev, next, close, of } = ui.strings
  const show = (list: PhotoRef[]) => (
    <Gallery papers={papers} photos={list.map((p) => photo(p, ui))} strings={{ zoom, photo: name, prev, next, close, of }} />
  )
  return (
    <Section {...head}>
      {photos && show(photos)}
      {sets?.map((s) => (
        <div className="set" id={s.id} key={s.title}>
          {head.title ? <h3>{s.title}</h3> : <h2>{s.title}</h2>}
          {show(s.photos)}
        </div>
      ))}
    </Section>
  )
}

/** Figures. On phones each row becomes a small list, so no figure is hidden. */
export const Table: React.FC<Head & { columns: string[]; rows: string[][]; after?: string[] }> = ({ columns, rows, after, ...head }) => (
  <Section {...head}>
    <table className="spec">
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            <th scope="row">{r[0]}</th>
            {r.slice(1).map((v, i) => (
              <td data-label={columns[i + 1]} key={columns[i + 1]}>
                {joined(v)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {after && (
      <div className="prose">
        <Paragraphs text={after} />
      </div>
    )}
  </Section>
)

const FactList: React.FC<{ items: { label: string; value: React.ReactNode }[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{f.label}</dt>
        <dd>{typeof f.value === 'string' ? <Md>{f.value}</Md> : f.value}</dd>
      </div>
    ))}
  </dl>
)

export const Facts: React.FC<Head & { items: { label: string; value: string }[]; actions?: Action[] }> = ({ items, actions, ...head }) => (
  <Section {...head}>
    <FactList items={items} />
    <Buttons actions={actions} />
  </Section>
)

/** Address, phones, e-mail and the company's registration, from content/globals/contact.json. */
export const ContactDetails: React.FC<Site & Head & { labels: { cui: string; reg: string } }> = ({ ui, contact: c, labels, ...head }) => {
  const t = ui.strings
  return (
    <Section {...head}>
      <FactList
        items={[
          { label: t.phone!, value: <a href={c.phoneHref}>{c.phone}</a> },
          { label: t.fax!, value: <a href={c.faxHref}>{c.fax}</a> },
          { label: t.email!, value: <a href={`mailto:${c.email}`}>{c.email}</a> },
          {
            label: t.address!,
            value: (
              <>
                {c.company}, {joined(c.street)}, {c.town}, {t.country}
                <br />
                <Ext href={c.map} note={t.external!}>
                  {t.mapLink}
                </Ext>
              </>
            ),
          },
          { label: labels.cui, value: c.cui },
          { label: labels.reg, value: c.reg },
        ]}
      />
    </Section>
  )
}

/** How to ask for an offer: the phone, or an e-mail with the questions already written. */
export const Offer: React.FC<Site & { title?: string; text?: string; product?: string }> = ({ ui, contact: c, title, text, product }) => {
  const t = ui.strings
  const [first, ...rest] = ui.mail
  const body = [`${first} ${product ?? ''}`.trim(), ...rest].join('\r\n')
  const mail = `mailto:${c.email}?subject=${encodeURIComponent(product ? `${t.mailSubject}: ${product}` : t.mailSubject!)}&body=${encodeURIComponent(body)}`
  return (
    <section className="offer" id="oferta">
      <div className="wrap offer-row">
        <div className="prose">
          <h2>{title ?? t.offerTitle}</h2>
          <p>{text ?? t.offerText}</p>
        </div>
        <Buttons
          actions={[
            { label: `${t.call}: ${c.phone}`, href: c.phoneHref },
            { label: t.write!, href: mail },
          ]}
        />
      </div>
    </section>
  )
}

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<Site & { title: string; text: string }> = ({ ui, title, text }) => (
  <div className="wrap placeholder-wrap">
    <aside className="placeholder">
      <strong>
        {ui.strings.missing}: {title}
      </strong>
      <p>
        <Md>{text}</Md>
      </p>
    </aside>
  </div>
)
