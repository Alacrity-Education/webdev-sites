import Link from 'next/link'
import React from 'react'

import type { Img, Lang, LinkItem } from '@/site/content'
import { strings } from '@/site/strings'

/** Keeps "într-o", "300 m", "0751 450 708" and "22 decembrie" on one line. */
export const nb = (s: string) =>
  s
    .replace(/(\p{L}+)-(?=(\p{L}+))/gu, (m, a: string, b: string) => (a.length < 4 || b.length < 4 ? `${m}\u2060` : m))
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
    .replace(/(0\d{3}) (\d{3}) (\d{3})/g, '$1\u00a0$2\u00a0$3')
    .replace(/(nr\.|no\.) (?=\d)/g, '$1\u00a0')
    .replace(
      /(\d) (?=(?:de|m|km|m²|lei|ore|min|camere|stele|locuri|persoane|people|rooms|seats|hours|septembrie|noiembrie|decembrie|ianuarie|September|November|December|January)(?!\p{L}))/gu,
      '$1\u00a0',
    )

export const Photo: React.FC<{ image: Img; lang: Lang; eager?: boolean; sizes?: string }> = ({
  image,
  lang,
  eager,
  sizes = '(min-width: 900px) 600px, 100vw',
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    srcSet={image.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')}
    sizes={sizes}
    width={image.width}
    height={image.height}
    alt={lang === 'ro' ? image.alt : image.altEn}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
    style={image.focus ? { objectPosition: image.focus } : undefined}
  />
)

/** Internal links go through next/link; links to other sites carry an arrow. */
export const A: React.FC<
  { href: string; lang: Lang; children: React.ReactNode } & Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    'lang'
  >
> = ({ href, lang, children, ...rest }) =>
  href.startsWith('/') || href.startsWith('#') ? (
    <Link href={href} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={href} rel={href.startsWith('http') ? 'noopener' : undefined} {...rest}>
      {children}
      {href.startsWith('http') && (
        <>
          <span aria-hidden="true">&nbsp;↗</span>
          <span className="sr-only"> ({strings[lang].external})</span>
        </>
      )}
    </a>
  )

/** Text from JSON; the only markup understood is [label](href) and **bold**. */
export const Rich: React.FC<{ text: string; lang: Lang }> = ({ text, lang }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link)
        return (
          <A key={i} href={link[2]!} lang={lang}>
            {nb(link[1]!)}
          </A>
        )
      if (part.startsWith('**')) return <strong key={i}>{nb(part.slice(2, -2))}</strong>
      return nb(part)
    })}
  </>
)

/** A string is a paragraph, an array of strings is a list, { h } is a small heading. */
export type Piece = string | string[] | { h: string }
export const Pieces: React.FC<{ items?: Piece[]; lang: Lang }> = ({ items, lang }) =>
  items?.map((p, i) =>
    typeof p === 'string' ? (
      <p key={i}>
        <Rich text={p} lang={lang} />
      </p>
    ) : Array.isArray(p) ? (
      <ul key={i} className="list">
        {p.map((t) => (
          <li key={t}>
            <Rich text={t} lang={lang} />
          </li>
        ))}
      </ul>
    ) : (
      <h3 key={i}>{nb(p.h)}</h3>
    ),
  )

/** Something the official site does not give. Visible on purpose. */
export const Missing: React.FC<{ text?: string; lang: Lang }> = ({ text, lang }) =>
  text ? (
    <p className="missing">
      <strong>{strings[lang].missing}</strong> <Rich text={text} lang={lang} />
    </p>
  ) : null

export const Buttons: React.FC<{ links?: LinkItem[]; lang: Lang }> = ({ links, lang }) =>
  links?.length ? (
    <p className="buttons">
      {links.map((l) => (
        <A key={l.href} href={l.href} lang={lang} className={l.href.startsWith('tel:') ? 'button' : 'button button--line'}>
          {nb(l.label)}
        </A>
      ))}
    </p>
  ) : null

export type Common = {
  lang: Lang
  id?: string
  tint?: boolean
  heading?: string
  lead?: string
  links?: LinkItem[]
  missing?: string
}

/** A page section: one padding value, one heading style. `tint` gives the light band. */
export const Section: React.FC<Common & { children?: React.ReactNode }> = ({
  lang,
  id,
  tint,
  heading,
  lead,
  links,
  missing,
  children,
}) => (
  <section id={id} className={tint ? 'section section--tint' : 'section'}>
    <div className="wrap">
      {heading && <h2 className="heading">{nb(heading)}</h2>}
      {lead && (
        <p className="lead">
          <Rich text={lead} lang={lang} />
        </p>
      )}
      {children}
      <Missing text={missing} lang={lang} />
      <Buttons links={links} lang={lang} />
    </div>
  </section>
)

/** The one motif: grains of salt in a lattice, as in the hotel's older sign. */
const ROWS = [3, 4, 5, 4, 3]
export const Lattice: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 90" aria-hidden="true">
    {ROWS.flatMap((n, r) =>
      Array.from({ length: n }, (_, i) => (
        <circle key={`${r}-${i}`} cx={50 + (i - (n - 1) / 2) * 20} cy={10 + r * 17.32} r={6.5} fill="currentColor" />
      )),
    )}
  </svg>
)
