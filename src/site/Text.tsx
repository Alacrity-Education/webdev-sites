import Link from 'next/link'
import React from 'react'

export const SITE_OFICIAL = 'http://www.palatulcopiilordeva.ro'

/** Next's Link for this site's pages; links that leave it get an arrow. */
export const A: React.FC<React.ComponentProps<'a'> & { href: string }> = ({ href, children, ...rest }) => {
  if (href.startsWith('/')) return <Link href={href} {...rest}>{children}</Link>
  if (!href.startsWith('http')) return <a href={href} {...rest}>{children}</a>
  return (
    <a href={href} {...rest}>
      {children}
      <span aria-hidden="true" className="sageata">{'\u00a0'}↗</span>
      <span className="ascuns">{href.startsWith(SITE_OFICIAL) ? ' (site-ul oficial)' : ' (pe alt site)'}</span>
    </a>
  )
}

/** Romanian line breaking: no line starts with a dash, "într-o", "1 iunie" and "2026–2027" stay whole. */
export const tipo = (s: string) =>
  s
    .replace(/ – /g, '\u00a0– ')
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
    .replace(/(\p{L})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1\u2060-\u2060')
    .replace(/(\d) (?=(ian|feb|mar|apr|mai|iun|iul|aug|sep|oct|noi|dec)\p{L}*)/gu, '$1\u00a0')
    .replace(/(nr\.|prof\.|dr\.) /g, '$1\u00a0')

/** One line of content text. Understands **bold** and [label](url), nothing else. */
export const T: React.FC<{ children: string }> = ({ children }) => (
  <>
    {children.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{tipo(part.slice(2, -2))}</strong>
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
      return link ? <A key={i} href={link[2]!}>{tipo(link[1]!)}</A> : tipo(part)
    })}
  </>
)

/** A gap only the institution can fill. Always visible as such. */
export const Lipsa: React.FC<{ children: string }> = ({ children }) => (
  <span className="lipsa">
    <strong>De completat:</strong> <T>{children}</T>
  </span>
)

export type Legatura = { label: string; url: string }
export const Actiuni: React.FC<{ linkuri: Legatura[]; principal?: boolean }> = ({ linkuri, principal }) => (
  <p className="actiuni">
    {linkuri.map((l, i) => (
      <A key={l.url} href={l.url} className={principal && i === 0 ? 'buton' : 'buton buton-simplu'}>
        {tipo(l.label)}
      </A>
    ))}
  </p>
)
