import Link from 'next/link'
import React from 'react'

import type { Img, LinkItem } from './content'

/** Keeps "într-o", "7 tone", "157.486 lei", "nr. 3" and "bl. 6" on one line. */
export const nb = (s: string) =>
  s
    .replace(/([\p{L}\d])-(?=[\p{L}\d])/gu, '$1-⁠')
    .replace(/(\d) (?=(?:de|la|milioane|lei|tone|kg|ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)(?!\p{L}))/gu, '$1 ')
    .replace(/\b(nr|bl|ap|str)\. (?=[\p{L}\d])/gu, '$1. ')

export const Photo: React.FC<{ image: Img; eager?: boolean; className?: string }> = ({
  image,
  eager,
  className,
}) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    width={image.width}
    height={image.height}
    alt={image.alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
    className={className}
    style={image.focus ? { objectPosition: image.focus } : undefined}
  />
)

/** Internal links go through next/link; links to other sites carry an arrow. */
export const A: React.FC<
  { href: string; children: React.ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>
> = ({ href, children, ...rest }) =>
  href.startsWith('/') || href.startsWith('#') ? (
    <Link href={href} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={href} rel={href.startsWith('http') ? 'noopener' : undefined} {...rest}>
      {children}
      {href.startsWith('http') && (
        <>
          {/\.pdf$/i.test(href) && ' (PDF)'}
          <span aria-hidden="true">&nbsp;↗</span>
          <span className="sr-only"> (pe alt site)</span>
        </>
      )}
    </a>
  )

/** Text from JSON; the only markup understood is [label](href). */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
      const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      return m ? (
        <A key={i} href={m[2]!}>
          {nb(m[1]!)}
        </A>
      ) : (
        nb(part)
      )
    })}
  </>
)

export const Paragraphs: React.FC<{ items?: string[] }> = ({ items }) =>
  items?.map((p, i) => (
    <p key={i}>
      <Rich text={p} />
    </p>
  ))

/** Something the association has not published. Visible on purpose. */
export const Missing: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="missing">
      <strong>De completat:</strong> {nb(text)}
    </p>
  ) : null

export const Button: React.FC<{ link: LinkItem; kind?: 'main' | 'line' }> = ({
  link,
  kind = 'main',
}) => (
  <A href={link.href} className={kind === 'line' ? 'button button--line' : 'button'}>
    {link.label}
  </A>
)

export const Buttons: React.FC<{ links?: LinkItem[]; line?: boolean }> = ({ links, line }) =>
  links?.length ? (
    <p className="buttons">
      {links.map((l, i) => (
        <Button key={l.href} link={l} kind={line || i > 0 ? 'line' : 'main'} />
      ))}
    </p>
  ) : null

export type Common = {
  id?: string
  tint?: boolean
  heading?: string
  lead?: string
  links?: LinkItem[]
  missing?: string
}

/** A page section: one padding value, one heading style. `tint` gives the light band. */
export const Section: React.FC<Common & { children?: React.ReactNode }> = ({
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
          <Rich text={lead} />
        </p>
      )}
      {children}
      <Missing text={missing} />
      <Buttons links={links} line />
    </div>
  </section>
)
