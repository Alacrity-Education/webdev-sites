import Link from 'next/link'
import React from 'react'
import type { LinkItem } from './types'

const file = (href: string) => href.match(/\.(pdf|docx?|jpe?g|png)$/i)?.[1]?.toUpperCase().replace(/JPE?G|PNG/, 'imagine')

export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, className, children }) => {
  if (!/^(https?:|tel:|mailto:|#)/.test(href))
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  const kind = file(href)
  return (
    <a href={href} className={className}>
      {children}
      {/^https?:/.test(href) && (
        <>
          {kind && <span className="file">{`\u00a0(${kind})`}</span>}
          <span aria-hidden="true">{'\u00a0'}↗</span>
          <span className="sr-only"> (pe alt site)</span>
        </>
      )}
    </a>
  )
}

const MONTHS = 'ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie'
/** Keeps phone numbers, amounts, dates, „nr. 1” and hyphenated words such as „într-o” on one line. */
export const keep = (t: string) =>
  t
    .replace(/\+40 (\d{3}) (\d{6})\b/g, '+40\u00a0$1\u00a0$2')
    .replace(/\b(nr\.|km|ora|art\.) (?=\d)/g, '$1\u00a0')
    .replace(new RegExp(`(\\d) (?=(?:lei|ha|km|ani|${MONTHS})(?!\\p{L}))`, 'gu'), '$1\u00a0')
    .replace(/A\.V\.P\.S\. (?=Ialomița)/g, 'A.V.P.S.\u00a0')
    .replace(/(?<!\p{L})(\p{L}{1,6})-(?=\p{L}{1,4}(?!\p{L}))/gu, '$1\u2060-\u2060')

/** Inline marks allowed in content strings: **bold**, [text](address). */
export const Inline: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{keep(part.slice(2, -2))}</strong>
      const link = part.match(/^\[([^\]]+)\]\((.+)\)$/)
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

/** The one motif: the numbered board that marks a hunting ground. */
export const Board: React.FC<{ n: number; large?: boolean }> = ({ n, large }) => (
  <span className={`board${large ? ' is-large' : ''}`}>
    <span className="sr-only">nr. </span>
    {n}
  </span>
)
