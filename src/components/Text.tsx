import Link from 'next/link'
import React from 'react'

import { checkHref } from '@/data'
import type { BodyPart, LinkItem } from '@/lib/types'
import { External } from './External'

export const SmartLink = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) =>
  href.startsWith('/') ? (
    <Link href={checkHref(href)} className={className}>{children}</Link>
  ) : (
    <a href={href} className={className}>{href.startsWith('http') ? <External>{children}</External> : children}</a>
  )

/** Text with [label](href), **bold** and _italic_. */
export const Inline = ({ text }: { text: string }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|(?<![\w/])_[^_]+_(?!\w))/g).map((part, i) => {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
      if (link) return <SmartLink key={i} href={link[2]!}>{link[1]}</SmartLink>
      if (/^\*\*.+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>
      if (/^_.+_$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>
      return part
    })}
  </>
)

export const Body = ({ parts }: { parts: BodyPart[] }) => (
  <>
    {parts.map((p, i) => {
      if (typeof p === 'string') return <p key={i}><Inline text={p} /></p>
      if ('h' in p) return <h3 key={i}>{p.h}</h3>
      if ('quote' in p) return <blockquote key={i}><Inline text={p.quote} /></blockquote>
      return <ul key={i}>{p.list.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ul>
    })}
  </>
)

export const Links = ({ links }: { links?: LinkItem[] }) =>
  links?.length ? (
    <p className="links">{links.map((l) => <SmartLink key={l.href + l.label} href={l.href} className="button">{l.label}</SmartLink>)}</p>
  ) : null
