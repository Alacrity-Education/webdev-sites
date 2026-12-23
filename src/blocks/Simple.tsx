import React from 'react'
import { Photos } from '@/components/Photos'
import { A, Buttons, Mails, Marks, Phones, Picture, Section, type SectionProps, Text } from '@/components/ui'
import { getOffer, getSite, getUnit } from '@/data/site'
import { UI } from '@/i18n'
import type { Action, Course, Media, Unit } from '@/types'
import { tel } from '@/utilities/site'

const t = UI.ro

const Paragraphs = ({ body }: { body?: string[] }) =>
  body?.map((p) => (
    <p key={p}>
      <Text>{p}</Text>
    </p>
  ))

const Small = ({ children }: { children?: string }) =>
  children && (
    <p className="small">
      <Text>{children}</Text>
    </p>
  )

type Words = { body?: string[]; list?: string[]; note?: string; actions?: Action[] }

/** Text beside a photo. */
export const Split = ({ title, body, image, flip, list, note, actions, ...section }: SectionProps & Words & { image: Media; flip?: boolean }) => (
  <Section {...section}>
    <div className={flip ? 'split flip' : 'split'}>
      <div className="split-text">
        {title && <h2>{title}</h2>}
        <Paragraphs body={body} />
        <Marks items={list} />
        <Small>{note}</Small>
        <Buttons actions={actions} />
      </div>
      <Picture media={image} />
    </div>
  </Section>
)

/** Text without a photo. */
export const Words = ({ body, list, note, actions, ...section }: SectionProps & Words) => (
  <Section {...section}>
    <div className="words">
      <Paragraphs body={body} />
      <Marks items={list} />
      <Small>{note}</Small>
      <Buttons actions={actions} />
    </div>
  </Section>
)

/** The hotel's rates beside a photo. They stand in content/globals/offer.json, so every page shows the same figures. */
export const Rates = async ({ title, body, image, actions, ...section }: SectionProps & Words & { image: Media }) => {
  const { rates } = await getOffer()
  return (
    <Section {...section}>
      <div className="split flip">
        <div className="split-text">
          {title && <h2>{title}</h2>}
          <Paragraphs body={body} />
          <table className="table">
            <caption>{rates.valid}</caption>
            <thead>
              <tr>
                <th scope="col">{t.room}</th>
                <th scope="col">{t.perNight}</th>
              </tr>
            </thead>
            <tbody>
              {rates.rows.map((r) => (
                <tr key={r.name}>
                  <th scope="row">{r.name}</th>
                  <td>
                    {r.price} {rates.currency}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Small>{rates.note}</Small>
          <Buttons actions={actions} />
        </div>
        <Picture media={image} />
      </div>
    </Section>
  )
}

/** The event menus with their prices, also from offer.json. `links` adds what is in each and its PDF. */
export const Menus = async ({ title, body, image, links, caption, note, actions, ...section }: SectionProps & Words & { image?: Media; links?: boolean; caption: string }) => {
  const { menus } = await getOffer()
  const table = (
    <table className={links ? 'table table-menus' : 'table'}>
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">{t.menuName}</th>
          <th scope="col">{t.perPerson}</th>
        </tr>
      </thead>
      <tbody>
        {menus.map((m) => (
          <tr key={m.id}>
            <th scope="row">
              {links ? <a href={`#${m.id}`}>{m.name}</a> : m.name}
              <span>{m.summary}</span>
            </th>
            <td>
              {m.price} {t.lei}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
  return (
    <Section {...section}>
      <div className={image ? 'split' : undefined}>
        <div className="split-text">
          {title && <h2>{title}</h2>}
          <Paragraphs body={body} />
          {table}
          <Small>{note}</Small>
          <Buttons actions={actions} />
        </div>
        {image && <Picture media={image} />}
      </div>
    </Section>
  )
}

/** What is in a menu, course by course, with the PDF of each menu it describes. */
export const Courses = async ({ menus: ids, courses, note, ...section }: SectionProps & { menus: string[]; courses: Course[]; note?: string }) => {
  const menus = (await getOffer()).menus.filter((m) => ids.includes(m.id))
  return (
    <Section {...section} id={section.id ?? menus[0]!.id}>
      {menus.map((m, i) => (
        <p className="menu-price" id={i ? m.id : undefined} key={m.id}>
          <strong>
            {m.name}: {m.price} {t.lei} de persoană
          </strong>{' '}
          <A href={m.pdf}>{t.pdf}</A>
        </p>
      ))}
      <div className="courses">
        {courses.map((c) => (
          <div key={c.title}>
            <h3>{c.title}</h3>
            <ul>
              {c.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <Small>{c.note}</Small>
          </div>
        ))}
      </div>
      <Small>{note}</Small>
    </Section>
  )
}

/** Names in groups, without prices. */
export const Lists = ({ groups, ...section }: SectionProps & { groups: { title: string; items: string[] }[] }) => (
  <Section {...section}>
    <div className="courses">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          <ul>
            {g.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

/** A price list in groups. The first cell of a row is the name, the others are prices under `columns`. */
export const Prices = ({ columns, groups, unit, ...section }: SectionProps & { columns: string[]; unit: string; groups: { title: string; rows: string[][] }[] }) => (
  <Section {...section}>
    <div className={columns.length > 2 ? 'prices prices-wide' : 'prices'}>
      {groups.map((g) => (
        <table className="table" key={g.title}>
          <caption>{g.title}</caption>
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
            {g.rows.map(([name, ...cells]) => (
              <tr key={name! + cells[0]}>
                <th scope="row">{name}</th>
                {cells.map((c, i) => (
                  <td data-label={cells.length > 1 ? columns[i + 1] : undefined} key={i}>
                    {c}
                    {c !== '–' && ` ${unit}`}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  </Section>
)

export const Facts = ({ items, ...section }: SectionProps & { items: { value: string; label: string }[] }) => (
  <Section {...section}>
    <ul className="facts">
      {items.map((i) => (
        <li key={i.label}>
          <strong>{i.value}</strong> {i.label}
        </li>
      ))}
    </ul>
  </Section>
)

/** Things of equal weight side by side, with or without photos. With a section title, theirs go one level down. */
export const Pair = ({ items, note, ...section }: SectionProps & { items: (Words & { id?: string; title: string; image?: Media })[]; note?: string }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className={items.length === 3 ? 'pair three' : 'pair'}>
        {items.map((i) => (
          <div className="pair-item" id={i.id} key={i.title}>
            {i.image && <Picture media={i.image} />}
            <H>{i.title}</H>
            <Paragraphs body={i.body} />
            <Marks items={i.list} />
            <Small>{i.note}</Small>
            <Buttons actions={i.actions} />
          </div>
        ))}
      </div>
      <Small>{note}</Small>
    </Section>
  )
}

/** Years or hours on the left, what happened on the right. */
export const Steps = ({ items, ...section }: SectionProps & { items: { at: string; title?: string; text?: string }[] }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((i) => (
        <li key={i.at}>
          <span className="steps-at">{i.at}</span>
          <div>
            {i.title && <strong>{i.title}</strong>}
            {i.text && <p>{i.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  </Section>
)

/** One line that leads somewhere, for something with a date. */
export const Notice = ({ title, text, action }: { title: string; text: string; action: Action }) => (
  <aside className="notice">
    <div className="wrap">
      <p>
        <strong>{title}</strong> <Text>{text}</Text>
      </p>
      <A className="button" href={action.href}>
        {action.label}
      </A>
    </div>
  </aside>
)

export const Gallery = ({ images, ...section }: SectionProps & { images: Media[] }) => (
  <Section {...section}>
    <Photos images={images} />
  </Section>
)

const Where = ({ unit }: { unit: Unit }) => (
  <>
    <address>{unit.address}</address>
    <p>
      <A href={unit.mapUrl}>{t.map}</A>
    </p>
  </>
)

/** How to reach one business: the black band at the end of its pages. */
export const Reach = async ({ unit: id, title, text }: { unit: string; title: string; text: string }) => {
  const unit = await getUnit(id)
  const [first, ...more] = unit.phones
  return (
    <section className="reach">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          <p className="buttons">
            <a className="button" href={tel(first!.number)}>
              {t.call} {first!.number}
            </a>
            <A className="button button-line" href={unit.form}>
              {t.form}
            </A>
          </p>
        </div>
        <div className="reach-more">
          <div>
            <Phones phones={more} />
            <Mails emails={unit.emails} />
          </div>
          <div>
            <Where unit={unit} />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Every business with its address, phones and form. */
export const Contacts = async () => {
  const { units } = await getSite()
  return (
    <Section>
      <div className="contacts">
        {units.map((u) => (
          <div className="contacts-row" id={u.id} key={u.id}>
            <h2>{u.name}</h2>
            <div>
              <Phones phones={u.phones} />
              {u.fax && (
                <p className="small">
                  {t.fax}: <span className="nowrap">{u.fax}</span>
                </p>
              )}
            </div>
            <div>
              <Mails emails={u.emails} />
              <p>
                <A href={u.form}>{t.form}</A>
              </p>
            </div>
            <div>
              <Where unit={u} />
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

/** Something the organisation still has to supply. */
export const Gap = ({ text, tone }: { text: string; tone?: 'tint' }) => (
  <div className={tone === 'tint' ? 'gap-band tint' : 'gap-band'}>
    <div className="wrap">
      <p className="gap">
        <strong>{t.gap}</strong> <Text>{text}</Text>
      </p>
    </div>
  </div>
)
