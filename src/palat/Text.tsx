import Link from 'next/link'
import React from 'react'

/** Next's Link for this site's pages, a plain link for everything else (globals.css marks those with an arrow). */
export const A: React.FC<React.ComponentProps<'a'> & { href: string }> = ({ href, children, ...rest }) =>
  href.startsWith('/') ? (
    <Link href={href} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={href} {...rest}>
      {children}
      {href.startsWith('https://www.palatulcopiilorbacau.ro') && <span className="ascuns"> (site-ul oficial)</span>}
    </a>
  )

/** Romanian line breaking: no line starts with a dash, and "site-ul", "1 iulie", "2026–2027" stay whole. */
export const tipo = (s: string) =>
  s
    .replace(/ – /g, '\u00a0– ')
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
    .replace(/(\p{L})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(\d) (?=(ian|feb|mar|apr|mai|iun|iul|aug|sep|oct|noi|dec)\p{L}*)/gu, '$1\u00a0')

/** One line of content text. Understands **bold** and [label](url), nothing else. */
export const T: React.FC<{ children: string }> = ({ children }) => (
  <>
    {children.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
      return link ? (
        <A key={i} href={link[2]}>
          {link[1]}
        </A>
      ) : (
        tipo(part)
      )
    })}
  </>
)

/** A gap only the institution can fill. Always visible as such. */
export const Lipsa: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="lipsa">
    <strong>De completat:</strong> {typeof children === 'string' ? tipo(children) : children}
  </span>
)
