import React from 'react'

import { CourseList as Rows } from './CourseList'
import { formatRange } from './dates'
import { getCourses, getEvents, getSchoolYear } from './data'
import { YearNow as Now, YearTable } from './SchoolYear'
import { noBreak } from './text'
import type { ArchiveItem, Img, LinkItem } from './types'
import { A, Actions, Bullets, Paras, Photo, Rich, Section, Todo as TodoText } from './ui'

const HALF = '(min-width: 60rem) 50vw, 100vw'

export const Hero: React.FC<{ title: string; lead: string; image: Img; links: LinkItem[] }> = ({
  title,
  lead,
  image,
  links,
}) => (
  <div className="hero">
    <div className="hero-text">
      <h1>{title}</h1>
      <p className="lead">{noBreak(lead)}</p>
      <Actions links={links} />
    </div>
    <Photo eager img={image} sizes="(min-width: 60rem) 62vw, 160vw" />
  </div>
)

export const PageHead: React.FC<{ title: string; lead?: string; image?: Img }> = ({
  title,
  lead,
  image,
}) => (
  <div className={image ? 'page-head with-photo' : 'page-head'}>
    <div className="wrap">
      <div>
        <h1>{noBreak(title)}</h1>
        {lead && <p className="lead">{noBreak(lead)}</p>}
      </div>
      {image && <Photo eager img={image} sizes={HALF} />}
    </div>
  </div>
)

export const YearNow = async () => {
  const { year, periods } = await getSchoolYear()
  return (
    <div className="wrap">
      <Now periods={periods} year={year} />
    </div>
  )
}

export const SchoolYear: React.FC<{ id: string; title: string; lead: string }> = async (props) => (
  <Section {...props}>
    <YearTable periods={(await getSchoolYear()).periods} />
  </Section>
)

export const CourseList: React.FC<{
  title?: string
  lead?: string
  finder?: boolean
  suspended?: boolean
}> = async ({ title, lead, finder, suspended = false }) => {
  const rows = (await getCourses())
    .filter((c) => Boolean(c.suspended) === suspended)
    .map(({ slug, name, group, teacher, years, minAge, maxAge, summary }) => ({
      slug,
      name,
      group,
      teacher,
      years,
      minAge,
      maxAge,
      summary,
    }))
  return (
    <Section lead={lead} title={title}>
      <Rows finder={finder} heading={title ? 'h3' : 'h2'} rows={rows} />
    </Section>
  )
}

export const Split: React.FC<{
  title: string
  image: Img
  flip?: boolean
  paragraphs?: string[]
  list?: string[]
  links?: LinkItem[]
}> = ({ title, image, flip, paragraphs, list, links }) => (
  <section className={flip ? 'wrap split flip' : 'wrap split'}>
    <Photo img={image} sizes={HALF} />
    <div>
      <h2>{noBreak(title)}</h2>
      <div className="prose">
        <Paras items={paragraphs} />
        <Bullets items={list} />
      </div>
      <Actions lineOnly links={links} />
    </div>
  </section>
)

export const Works: React.FC<{
  title: string
  lead?: string
  images: Img[]
  links?: LinkItem[]
}> = ({ title, lead, images, links }) => (
  <Section lead={lead} title={title}>
    <ul className="works">
      {images.map((img) => (
        <li key={img.id}>
          <Photo img={img} />
        </li>
      ))}
    </ul>
    <Actions lineOnly links={links} />
  </Section>
)

export const Facts: React.FC<{ title: string; items: { term: string; text: string }[] }> = ({
  title,
  items,
}) => (
  <Section title={title}>
    <dl className="facts">
      {items.map((f) => (
        <div key={f.term + f.text}>
          <dt>{f.term}</dt>
          <dd>
            <Rich text={f.text} />
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

export const Teachers: React.FC<{ title: string }> = async ({ title }) => (
  <Section title={title}>
    <ul className="teachers">
      {(await getCourses())
        .filter((c) => c.teacher)
        .map((c) => (
          <li key={c.slug}>
            <strong>{c.teacher}</strong>
            <A href={`/cursuri/${c.slug}`}>{c.name}</A>
          </li>
        ))}
    </ul>
  </Section>
)

export const Prose: React.FC<{
  title: string
  paragraphs?: string[]
  todo?: string
  links?: LinkItem[]
}> = ({ title, paragraphs, todo, links }) => (
  <Section title={title}>
    <div className="prose">
      <Paras items={paragraphs} />
      {todo && <TodoText text={todo} />}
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
  title: string
  head: string[]
  rows: string[][]
  note?: string
}> = ({ title, head, rows, note }) => (
  <Section title={title}>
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
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    {note && <p className="small">{note}</p>}
  </Section>
)

export const Payment: React.FC<{
  title: string
  paragraphs: string[]
  rows: [string, string][]
  note: string
}> = ({ title, paragraphs, rows, note }) => (
  <Section title={title}>
    <div className="prose">
      <Paras items={paragraphs} />
    </div>
    <dl className="details">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
    <p className="small">{note}</p>
  </Section>
)

export const Docs: React.FC<{ title: string; items: LinkItem[] }> = ({ title, items }) => (
  <Section title={title}>
    <ul className="docs">
      {items.map((d) => (
        <li key={d.href}>
          <A href={d.href}>{noBreak(d.label)}</A>
          <span>{d.note}</span>
        </li>
      ))}
    </ul>
  </Section>
)

export const EventList: React.FC<{ title: string }> = async ({ title }) => (
  <Section title={title}>
    <ul className="entries">
      {(await getEvents()).map((e) => (
        <li key={e.id}>
          <p className="when">{formatRange(e.start, e.end)}</p>
          <div>
            <h3>{noBreak(e.title)}</h3>
            <p>{e.place}</p>
            <p>{noBreak(e.text)}</p>
            <p>
              <A href={e.source}>Anunțul școlii</A>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

export const Archive: React.FC<{
  sections: { id: string; title: string; items: ArchiveItem[] }[]
}> = ({ sections }) => (
  <>
    <nav aria-label="Pe această pagină" className="wrap">
      <ul className="jump">
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>{s.title}</a>
          </li>
        ))}
      </ul>
    </nav>
    {sections.map((s) => (
      <Section id={s.id} key={s.id} title={s.title}>
        <ul className="entries">
          {s.items.map((e) => (
            <li key={e.title}>
              <p className="when">{noBreak(e.when)}</p>
              <div>
                <h3>{noBreak(e.title)}</h3>
                <p>{noBreak(e.text)}</p>
                {e.link && (
                  <p className="links">
                    <A href={e.link.href}>{e.link.label}</A>
                    {e.link2 && <A href={e.link2.href}>{e.link2.label}</A>}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>
    ))}
  </>
)

type Place = {
  title: string
  image: Img
  address: string
  text: string
  phone: string
  phoneLabel: string
  email?: string
  map?: string
  site?: string
}
export const Places: React.FC<{ items: Place[] }> = ({ items }) => (
  <div className="wrap places">
    {items.map((p) => (
      <section key={p.title}>
        <Photo img={p.image} sizes={HALF} />
        <h2>{p.title}</h2>
        <dl className="details">
          <div>
            <dt>Adresa</dt>
            <dd>{noBreak(p.address)}</dd>
          </div>
          <div>
            <dt>{p.phoneLabel}</dt>
            <dd>
              <a href={`tel:+4${p.phone.replaceAll(' ', '')}`}>{noBreak(p.phone)}</a>
            </dd>
          </div>
          {p.email && (
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${p.email}`}>
                  {p.email.split('@')[0]}
                  <wbr />@{p.email.split('@')[1]}
                </a>
              </dd>
            </div>
          )}
        </dl>
        <p>{noBreak(p.text)}</p>
        {p.map && (
          <p>
            <A href={p.map}>Strada pe hartă</A>
          </p>
        )}
        {p.site && (
          <p>
            <A href={p.site}>Pagina de contact a teatrului</A>
          </p>
        )}
      </section>
    ))}
  </div>
)
