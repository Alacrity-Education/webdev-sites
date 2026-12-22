import Link from 'next/link'
import React from 'react'

import { Go } from './Go'
import { Paragraphs } from './Paragraphs'
import { Photo } from './Photo'
import { Todo } from './Todo'
import type { Img, Location, Section, Step } from './types'
import { weekLines } from './week'

/** Semnul din sigla muzeului Irimescu: tulpina cu două păsări. */
export const Mark = ({ className = 'mark' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 1360 1600" aria-hidden="true">
    <use href="/semn.svg#m" />
  </svg>
)

export const Tel = ({ phone }: { phone: string }) => (
  <a className="nowrap" href={`tel:+4${phone.replace(/\s/g, '')}`}>
    {phone}
  </a>
)

export const mapsLink = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export const WeekHours = ({ week }: { week: NonNullable<Location['week']> }) => (
  <ul className="week">
    {weekLines(week).map(([days, hours]) => (
      <li key={days}>
        <span>{days}</span> <strong>{hours}</strong>
      </li>
    ))}
  </ul>
)

/** Cardul site-ului: fotografie, titlu, text scurt. */
export const Card: React.FC<{ href: string; title: string; text?: string; image: Img }> = ({
  href,
  title,
  text,
  image,
}) => (
  <li className="card">
    <Photo media={image} sizes="(min-width: 64rem) 25vw, (min-width: 40rem) 50vw, 100vw" />
    <h3>
      <Link href={href}>{title}</Link>
    </h3>
    {text && <p>{text}</p>}
  </li>
)

export const Steps = ({ items }: { items: Step[] }) => (
  <ol className="steps">
    {items.map((s) => (
      <li key={s.year + s.text.slice(0, 20)}>
        <strong>{s.year}</strong>
        <p>{s.text}</p>
      </li>
    ))}
  </ol>
)

/** Titlu, text, citate, ani, imagine, linkuri: aceeași secțiune pe toate paginile. */
export const SectionBody: React.FC<Partial<Section>> = ({ title, body, list, quotes, steps, links, source, todo }) => (
  <>
    {title && <h2>{title}</h2>}
    {body && <Paragraphs text={body} />}
    {list && (
      <ul className="list">
        {list.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    )}
    {quotes?.map((q) => (
      <blockquote key={q.text}>
        <p>{q.text}</p>
        <footer>{q.by}</footer>
      </blockquote>
    ))}
    {steps && <Steps items={steps} />}
    {links && (
      <ul className="links">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Go href={l.href} label={l.label} />
            {l.note && <span className="note">{l.note}</span>}
          </li>
        ))}
      </ul>
    )}
    {source && <p className="note">{source}</p>}
    {todo && <Todo text={todo} />}
  </>
)
