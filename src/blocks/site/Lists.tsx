import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { A, nb, Photo, Rich, Section, type Common } from '@/components/site/ui'

/** The four most common tasks, under the first screen. */
export const Quick: React.FC<{ items: LinkItem[] }> = ({ items }) => (
  <nav className="quick" aria-label="Cele mai căutate">
    <ul className="wrap">
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{nb(l.label)}</A>
        </li>
      ))}
    </ul>
  </nav>
)

export const News: React.FC<Common & { items: { title: string; text: string; href: string; image?: Img }[] }> = ({
  items,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="news">
      {items.map((n) => (
        <li key={n.title}>
          {n.image && <Photo image={n.image} />}
          <div>
            <h3>
              <A href={n.href}>{nb(n.title)}</A>
            </h3>
            <p>{nb(n.text)}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** Past conferences: year and title, linked where the edition has a page. */
export const Dated: React.FC<Common & { items: { title: string; date: string; href?: string }[] }> = ({
  items,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="dated">
      {items.map((n) => (
        <li key={n.date}>
          <span className="dated__date">{nb(n.date)}</span>
          <span>
            {n.href ? <A href={n.href}>{nb(n.title)}</A> : nb(n.title)}
          </span>
        </li>
      ))}
    </ul>
  </Section>
)

/** Links with a short label on the right: laws, documents, useful sites. */
export const Laws: React.FC<Common & { items: { title: string; href: string; meta?: string }[]; note?: string }> = ({
  items,
  note,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="docs">
      {items.map((d) => (
        <li key={d.href}>
          <span>
            <A href={d.href}>{nb(d.title)}</A>
          </span>
          {d.meta && <span className="docs__meta">{nb(d.meta)}</span>}
        </li>
      ))}
    </ul>
    {note && (
      <p className="small source">
        <Rich text={note} />
      </p>
    )}
  </Section>
)

/** Rows that stack on a phone. */
export const Table: React.FC<
  Common & { items: { title: string; sub?: string; cells: string[] }[]; note?: string; head?: string[] }
> = ({ items, note, head, missing, ...rest }) => (
  <Section {...rest} missing={missing}>
    {head && (
      <p className="table__head" aria-hidden="true">
        {head.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </p>
    )}
    <ul className="table" data-cells={Math.max(...items.map((r) => r.cells.length))}>
      {items.map((r) => (
        <li key={r.title}>
          <span>
            <strong>{nb(r.title)}</strong>
            {r.sub && (
              <>
                <br />
                {nb(r.sub)}
              </>
            )}
          </span>
          {r.cells.map((c, i) =>
            c ? (
              <span key={i}>
                <Rich text={c} />
              </span>
            ) : null,
          )}
        </li>
      ))}
    </ul>
    {note && (
      <p className="small source">
        <Rich text={note} />
      </p>
    )}
  </Section>
)
