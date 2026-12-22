import Link from 'next/link'
import React from 'react'
import type { Img, LinkItem } from './types'

export const Picture: React.FC<{ image: Img; eager?: boolean; alt?: string; sizes?: string }> = ({ image, eager, alt, sizes }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={image.url}
    srcSet={image.set ? [...image.set, { url: image.url, w: image.width }].map((s) => `${s.url} ${s.w}w`).join(', ') : undefined}
    sizes={image.set ? (sizes ?? '(min-width: 960px) 40vw, 100vw') : undefined}
    width={image.width}
    height={image.height}
    alt={alt ?? image.alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
  />
)

export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, className, children }) => {
  if (!/^(https?:|tel:|mailto:|#)/.test(href))
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  return (
    <a href={href} className={className}>
      {children}
      {/^https?:/.test(href) &&
        (/\.pdf$/i.test(href) ? (
          <span className="file">{'\u00a0(PDF)'}</span>
        ) : (
          <>
            <span aria-hidden="true">{'\u00a0'}↗</span>
            <span className="sr-only"> (pe alt site)</span>
          </>
        ))}
    </a>
  )
}

/** Keeps dates, ranges and hyphenated words such as „într-o” on one line. */
export const keep = (t: string) =>
  t
    .replace(/(\d) (?=(de ani|ani|ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)\b)/g, '$1\u00a0')
    .replace(/(ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie) (?=\d{4}(?!\d))/g, '$1\u00a0')
    .replace(/ – /g, '\u00a0– ')
    .replace(/nr\. (?=\d)/g, 'nr.\u00a0')
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
    .replace(/(\p{L}{1,6})-(?=\p{L}{1,4}(?!\p{L}))/gu, '$1\u2060-\u2060')

/** Inline marks allowed in content strings: **bold**, *italic*, [text](address). */
export const Inline: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{keep(part.slice(2, -2))}</strong>
      if (part.startsWith('*') && part.length > 2) return <em key={i}>{keep(part.slice(1, -1))}</em>
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link)
        return (
          <A key={i} href={link[2]!}>
            {keep(link[1]!)}
          </A>
        )
      return keep(part)
    })}
  </>
)

/** A paragraph, or a small heading when the string starts with "## ". */
export const Paragraphs: React.FC<{ body: string[] }> = ({ body }) => (
  <>
    {body.map((p, i) =>
      p.startsWith('## ') ? (
        <h3 key={i}>{keep(p.slice(3))}</h3>
      ) : (
        <p key={i}>
          <Inline text={p} />
        </p>
      ),
    )}
  </>
)

export const Actions: React.FC<{ links?: LinkItem[] }> = ({ links }) =>
  links?.length ? (
    <ul className="actions">
      {links.map((l) => (
        <li key={l.href + l.label}>
          <A href={l.href} className="button">
            {l.label}
          </A>
        </li>
      ))}
    </ul>
  ) : null

/** The one motif: the red and black squares of the centre's logo, repeated like a woven band. */
export const Band: React.FC<{ cells: number }> = ({ cells }) => (
  <svg className="band" viewBox={`0 0 ${cells * 14 - 3} 39`} width={cells * 14 - 3} height={39} aria-hidden="true">
    {[0, 1].map((odd) => (
      <path
        key={odd}
        fill={odd ? 'var(--band-2, #000)' : '#dd2213'}
        d={Array.from({ length: cells * 3 }, (_, i) => i)
          .filter((i) => ((i % cells) + Math.floor(i / cells)) % 2 === odd)
          .map((i) => `M${(i % cells) * 14} ${Math.floor(i / cells) * 14}h11v11h-11z`)
          .join('')}
      />
    ))}
  </svg>
)
