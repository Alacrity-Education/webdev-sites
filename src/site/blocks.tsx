import React from 'react'

import { getCourses, getEvents, getSchoolYear, getTeam } from './data'
import { EventNow, EventRow } from './Events'
import { YearNow, YearTable } from './SchoolYear'
import { lei, noBreak, slugify, years } from './text'
import type { Img, LinkItem } from './types'
import { A, Actions, Bullets as List, Gate, Paras, Photo, Rich, Section, Todo as TodoText } from './ui'

const HALF = '(min-width: 60rem) 50vw, 100vw'

export const Hero: React.FC<{ title: string; lead: string; image: Img; links: LinkItem[] }> = ({
  title,
  lead,
  image,
  links,
}) => (
  <div className="hero">
    <Photo eager img={image} sizes="(min-width: 60rem) 100vw, 170vw" />
    <div className="band">
      <div className="wrap">
        <h1>{title}</h1>
        <div>
          <p className="lead">{noBreak(lead)}</p>
          <Actions links={links} />
        </div>
      </div>
    </div>
  </div>
)

export const PageHead: React.FC<{ title: string; lead?: string; image?: Img }> = ({ title, lead, image }) => (
  <div className={image ? 'band page-head with-photo' : 'band page-head'}>
    <div className="wrap">
      <h1>{noBreak(title)}</h1>
      {lead && <p className="lead">{noBreak(lead)}</p>}
    </div>
    {image && <Photo className={image.whole ? 'whole' : undefined} eager img={image} sizes={HALF} />}
  </div>
)

export const Now: React.FC<{ event: number }> = async ({ event }) => {
  const { year, periods } = await getSchoolYear()
  const e = (await getEvents()).find((x) => x.id === event)!
  return (
    <div className="now">
      <div className="wrap">
        <YearNow periods={periods} year={year} />
        <EventNow event={e} />
      </div>
    </div>
  )
}

export const Departments: React.FC<{
  title: string
  lead: string
  items: { name: string; id: string; image: Img }[]
}> = async ({ title, lead, items }) => {
  const courses = await getCourses()
  return (
    <Section lead={lead} title={title}>
      <ul className="depts">
        {items.map((d) => (
          <li key={d.id}>
            <Photo img={d.image} sizes="(min-width: 48rem) 34vw, (min-width: 40rem) 50vw, 100vw" />
            <h3>
              <A href={`/cursuri#${d.id}`}>{d.name}</A>
            </h3>
            <ul>
              {courses
                .filter((c) => c.dept === d.name)
                .map((c) => (
                  <li key={c.slug}>
                    <A href={`/cursuri/${c.slug}`}>{c.name}</A>
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}

const KIND = { excelenta: 'Excelență', tehnici: 'Tehnici' }

export const CourseTable = async () => {
  const courses = await getCourses()
  const depts = [...new Set(courses.map((c) => c.dept))]
  return (
    <>
      <Jump
        items={[
          ...depts.map((d) => ({ label: d, href: `#${slugify(d)}` })),
          { label: 'Tipuri de curs', href: '#tipuri' },
        ]}
      />
      {depts.map((d) => (
        <Section id={slugify(d)} key={d} title={d}>
          <table className="data courses">
            <thead>
              <tr>
                <th scope="col">Curs de bază</th>
                <th scope="col">Durata</th>
                <th scope="col">Taxa pe an</th>
                <th scope="col">Continuare, 2 ani</th>
              </tr>
            </thead>
            <tbody>
              {courses
                .filter((c) => c.dept === d)
                .map((c) => (
                  <tr key={c.slug}>
                    <th scope="row">
                      <A href={`/cursuri/${c.slug}`}>{c.name}</A>
                    </th>
                    <td data-label="Durata">{years(c.years)}</td>
                    <td data-label="Taxa pe an">{lei(c.fee)}</td>
                    <td data-empty={c.next ? undefined : true} data-label="Continuare, 2 ani">
                      {c.next ? `${KIND[c.next.kind]}, ${lei(c.next.fee)} pe an` : '–'}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </Section>
      ))}
    </>
  )
}

export const Steps: React.FC<{
  id?: string
  title: string
  lead?: string
  items: { title: string; text: string; when?: string }[]
  todo?: string
  links?: LinkItem[]
}> = ({ id, title, lead, items, todo, links }) => (
  <Section id={id} lead={lead} title={title}>
    <ol className="steps">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          {s.when && <p className="when">{noBreak(s.when)}</p>}
          <p>
            <Rich text={s.text} />
          </p>
        </li>
      ))}
    </ol>
    {todo && <TodoText text={todo} />}
    <Actions links={links} lineOnly />
  </Section>
)

export const EventList: React.FC<{ title: string; limit?: number; links?: LinkItem[] }> = async ({
  title,
  limit,
  links,
}) => (
  <Section title={title}>
    <ul className="entries">
      {(await getEvents()).slice(0, limit).map((e) => (
        <EventRow event={e} key={e.id} />
      ))}
    </ul>
    <Actions lineOnly links={links} />
  </Section>
)

export const Split: React.FC<{
  title: string
  image: Img
  flip?: boolean
  portrait?: boolean
  paragraphs?: string[]
  links?: LinkItem[]
}> = ({ title, image, flip, portrait, paragraphs, links }) => (
  <section className={['wrap split', flip && 'flip', portrait && 'portrait'].filter(Boolean).join(' ')}>
    <Photo img={image} sizes={HALF} />
    <div>
      <h2>{noBreak(title)}</h2>
      <div className="prose">
        <Paras items={paragraphs} />
      </div>
      <Actions lineOnly links={links} />
    </div>
  </section>
)

export const BeforeAfter: React.FC<{ title: string; lead: string; before: Img; after: Img }> = ({
  title,
  lead,
  before,
  after,
}) => (
  <Section lead={lead} title={title}>
    <div className="pair">
      {[
        ['Înainte de restaurare', before] as const,
        ['După restaurare', after] as const,
      ].map(([label, img]) => (
        <figure key={label}>
          <Photo img={img} sizes={HALF} />
          <figcaption>{label}</figcaption>
        </figure>
      ))}
    </div>
  </Section>
)

export const Gallery: React.FC<{ title: string; images: Img[] }> = ({ title, images }) => (
  <Section title={title}>
    <ul className="gallery">
      {images.map((img) => (
        <li key={img.id}>
          <Photo img={img} sizes="(min-width: 60rem) 33vw, 50vw" />
        </li>
      ))}
    </ul>
  </Section>
)

export const Facts: React.FC<{ id?: string; title: string; items: { term: string; text: string }[] }> = ({
  id,
  title,
  items,
}) => (
  <Section id={id} title={title}>
    <dl className="facts">
      {items.map((f) => (
        <div key={f.term}>
          <dt>{f.term}</dt>
          <dd>
            <Rich text={f.text} />
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

export const Prose: React.FC<{
  id?: string
  title: string
  paragraphs?: string[]
  todo?: string
  links?: LinkItem[]
}> = ({ id, title, paragraphs, todo, links }) => (
  <Section id={id} title={title}>
    <div className="prose">
      <Paras items={paragraphs} />
      {todo && <TodoText text={todo} />}
    </div>
    <Actions lineOnly links={links} />
  </Section>
)

export const Bullets: React.FC<{
  id?: string
  title: string
  items: string[]
  note?: string
  links?: LinkItem[]
}> = ({ id, title, items, note, links }) => (
  <Section id={id} title={title}>
    <div className="prose">
      <List items={items} />
      {note && <p>{noBreak(note)}</p>}
    </div>
    <Actions lineOnly links={links} />
  </Section>
)

export const Todo: React.FC<{ text: string }> = ({ text }) => (
  <div className="wrap todo-wrap">
    <TodoText text={text} />
  </div>
)

export const Table: React.FC<{
  id?: string
  title: string
  head: string[]
  rows: string[][]
  note?: string
  links?: LinkItem[]
}> = ({ id, title, head, rows, note, links }) => (
  <Section id={id} title={title}>
    <table className="data">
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
        {rows.map(([first, ...cells]) => (
          <tr key={first}>
            <th scope="row">
              <Rich text={first!} />
            </th>
            {cells.map((c, i) => (
              <td data-label={head[i + 1]} key={head[i + 1]}>
                {noBreak(c)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {note && <p className="small">{noBreak(note)}</p>}
    <Actions lineOnly links={links} />
  </Section>
)

const Rows: React.FC<{ rows: [string, string][] }> = ({ rows }) => (
  <dl className="details">
    {rows.map(([k, v]) => (
      <div key={k}>
        <dt>{k}</dt>
        <dd>
          {k === 'IBAN' ? (
            v.split(' ').map((g, i) => (
              <React.Fragment key={i}>
                <span className="nowrap">{g}</span>{' '}
              </React.Fragment>
            ))
          ) : (
            <Rich text={v} />
          )}
        </dd>
      </div>
    ))}
  </dl>
)

export const Payment: React.FC<{
  id?: string
  title: string
  paragraphs: string[]
  todo?: string
  rows: [string, string][]
  note?: string
}> = ({ id, title, paragraphs, todo, rows, note }) => (
  <Section id={id} title={title}>
    <div className="prose">
      <Paras items={paragraphs} />
      {todo && <TodoText text={todo} />}
    </div>
    <Rows rows={rows} />
    {note && <p className="small">{note}</p>}
  </Section>
)

export const Docs: React.FC<{
  id?: string
  title: string
  items: LinkItem[]
  todo?: string
  links?: LinkItem[]
}> = ({ id, title, items, todo, links }) => (
  <Section id={id} title={title}>
    <ul className="docs">
      {items.map((d) => (
        <li key={d.href}>
          <A href={d.href}>{noBreak(d.label)}</A>
          <span>{d.note}</span>
        </li>
      ))}
    </ul>
    {todo && <TodoText text={todo} />}
    <Actions lineOnly links={links} />
  </Section>
)

export const Exams: React.FC<{
  title: string
  items: { id: string; label: string; when: string; href: string }[]
}> = ({ title, items }) => (
  <Section title={title}>
    <ul className="docs">
      {items.map((d) => (
        <li id={d.id} key={d.id}>
          <A href={d.href}>{noBreak(d.label)}</A>
          <span>{d.when}</span>
        </li>
      ))}
    </ul>
  </Section>
)

export const Jump: React.FC<{ items: LinkItem[] }> = ({ items }) => (
  <nav aria-label="Pe această pagină" className="wrap">
    <ul className="jump">
      {items.map((s) => (
        <li key={s.href}>
          <a href={s.href}>{s.label}</a>
        </li>
      ))}
    </ul>
  </nav>
)

export const Team = async () => (
  <>
    {(await getTeam()).groups.map((g) => (
      <Section id={slugify(g.name)} key={g.name} title={g.name}>
        <ul className="people">
          {g.people.map((p) => (
            <li key={p.name}>
              {p.photo ? (
                // Decorative: the name stands next to it.
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" decoding="async" height={150} loading="lazy" src={p.photo} width={150} />
              ) : (
                <span className="no-face">
                  <Gate />
                </span>
              )}
              <div>
                <h3>{noBreak(p.name)}</h3>
                <p>{noBreak(p.role)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    ))}
  </>
)

export const Partners: React.FC<{ groups: { name: string; items: string[] }[]; source: string }> = ({
  groups,
  source,
}) => (
  <Section>
    <div className="partners">
      {groups.map((g) => (
        <section key={g.name}>
          <h2>{g.name}</h2>
          <ul>
            {g.items.map((p) => (
              <li key={p}>{noBreak(p)}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
    <p className="small">
      <A href={source}>Lista de pe site-ul oficial</A>
    </p>
  </Section>
)

export const Contact: React.FC<{
  rows: [string, string][]
  legal: [string, string][]
  todo: string
  map: string
}> = ({ rows, legal, todo, map }) => (
  <div className="wrap contact">
    <section>
      <h2>Unde ne găsești</h2>
      <Rows rows={rows} />
      <TodoText text={todo} />
      <Actions lineOnly links={[{ label: 'Strada pe hartă', href: map }]} />
    </section>
    <section>
      <h2>Date de identificare</h2>
      <Rows rows={legal} />
    </section>
  </div>
)

export const SchoolYear = async () => {
  const { year, periods } = await getSchoolYear()
  return (
    <Section title={year}>
      <YearTable periods={periods} />
    </Section>
  )
}
