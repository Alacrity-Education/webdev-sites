import type React from 'react'

import { checkHref } from '@/data'
import type { Link } from '@/lib/types'

export const SmartLink = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
  <a href={checkHref(href)} className={className}>
    {children}
    {href.startsWith('http') && (
      <>
        <span aria-hidden="true">{'\u00a0↗'}</span>
        <span className="sr"> (pe alt site)</span>
      </>
    )}
  </a>
)

/** Sizes, "nr. 10" and words with a hyphen stay on one line. */
export const joined = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
    .replace(/(\d) × (?=\d)/g, '$1\u00a0×\u00a0')
    .replace(/(\d) (?=mm|metri)/g, '$1\u00a0')
    .replace(/nr\. (?=\d)/g, 'nr.\u00a0')
    .replace(/([\p{L}\d])([-–])(?=[\p{L}\d])/gu, '$1\u2060$2\u2060')

/** Text with [label](href). */
export const Inline = ({ text }: { text: string }) =>
  text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
    return link ? <SmartLink key={i} href={link[2]!}>{link[1]}</SmartLink> : joined(part)
  })

export const Actions = ({ links }: { links: Link[] }) => (
  <p className="actions">
    {links.map((l, i) => <SmartLink key={l.href} href={l.href} className={i ? 'button second' : 'button'}>{joined(l.label)}</SmartLink>)}
  </p>
)
