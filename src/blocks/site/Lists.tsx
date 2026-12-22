import React from 'react'

import { DocFilter, DocRows } from '@/components/site/DocFilter'
import type { DocItem, Img, LinkItem } from '@/components/site/content'
import { A, nb, Photo, Rich, Section, type Common } from '@/components/site/ui'

/** The four entries that sit over the photo on the official site. */
export const Quick: React.FC<{ items: LinkItem[] }> = ({ items }) => (
  <nav className="quick" aria-label="Despre UCECOM, pe scurt">
    <ul className="wrap">
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{nb(l.label)}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Figures always carry their source. */
export const Figures: React.FC<Common & { items: { n: string; label: string }[]; source: string }> = ({
  items,
  source,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="figures">
      {items.map((f) => (
        <li key={f.n}>
          <strong>{f.n.replace(/ /g, '\u00a0')}</strong>
          <span>{nb(f.label)}</span>
        </li>
      ))}
    </ul>
    <p className="small source">
      <Rich text={source} />
    </p>
  </Section>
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

/** Articles of the gazette: title, date and link only. */
export const Dated: React.FC<Common & { items: { title: string; date: string; href: string; tag?: string }[] }> = ({
  items,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="dated">
      {items.map((n) => (
        <li key={n.href}>
          <span className="dated__date">{nb(n.date)}</span>
          <span>
            <A href={n.href}>{nb(n.title)}</A>
            {n.tag && <span className="small dated__tag">{n.tag}</span>}
          </span>
        </li>
      ))}
    </ul>
  </Section>
)

export const Docs: React.FC<Common & { items: DocItem[]; filter?: boolean }> = ({ items, filter, ...rest }) => (
  <Section {...rest}>{filter ? <DocFilter items={items} /> : <DocRows items={items} />}</Section>
)

export const Jump: React.FC<{ items: LinkItem[]; lead?: string }> = ({ items, lead }) => (
  <div className="wrap jump-wrap">
    {lead && <p className="lead">{nb(lead)}</p>}
    <nav aria-label="Pe această pagină">
      <ul className="jump">
        {items.map((l) => (
          <li key={l.href}>
            <a href={l.href}>{nb(l.label)}</a>
          </li>
        ))}
      </ul>
    </nav>
  </div>
)

export const SubNav: React.FC<{ items: LinkItem[]; slug?: string }> = ({ items, slug }) => (
  <div className="wrap jump-wrap">
    <nav aria-label="În această secțiune">
      <ul className="jump">
        {items.map((l) => (
          <li key={l.href}>
            <A href={l.href} aria-current={l.href === `/${slug}` ? 'page' : undefined}>
              {nb(l.label)}
            </A>
          </li>
        ))}
      </ul>
    </nav>
  </div>
)

/** Rows that stack on a phone. */
export const Table: React.FC<
  Common & { items: { title: string; sub?: string; cells: string[] }[]; note?: string }
> = ({ items, note, missing, ...rest }) => (
  <Section {...rest} missing={missing}>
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
