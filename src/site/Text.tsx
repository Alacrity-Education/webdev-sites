import Link from 'next/link'
import React from 'react'

const OFICIAL = 'https://palatulcopiilorsatumare.ro'

/** Next's Link for this site's pages, a plain link marked with an arrow for every other address. */
export const A: React.FC<React.ComponentProps<'a'> & { href: string }> = ({ href, children, ...rest }) => {
  if (href.startsWith('/'))
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    )
  return (
    <a href={href} {...rest}>
      {children}
      {href.startsWith('http') && (
        <>
          <span aria-hidden="true">{'\u00a0↗'}</span>
          <span className="ascuns"> ({href.startsWith(OFICIAL) ? 'pe site-ul oficial' : 'pe alt site'})</span>
        </>
      )}
    </a>
  )
}

/** Romanian line breaking: "site-ul", "1 iunie", "5–19", "nr. 2" stay whole, no line starts with a dash. */
export const tipo = (s: string) =>
  s
    .replace(/ – /g, '\u00a0– ')
    .replace(/(\d)–(?=\d)/g, '$1\u2060–\u2060')
    .replace(/(\p{L})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1-\u2060')
    .replace(/(^|\P{L})(\p{L}{1,2})-(?=\p{L})/gu, '$1$2-\u2060')
    .replace(/(\d{3,4}) (?=\d{3})/g, '$1\u00a0')
    .replace(/nr\. (?=\d)/g, 'nr.\u00a0')
    .replace(/(\d) (?=(ian|feb|mar|apr|mai|iun|iul|aug|sep|oct|noi|dec|ani|cercuri|norme|sesiuni|cadre|corpuri|ore|zile|persoane)\p{L}*)/gu, '$1\u00a0')

/** One line of content text. Understands **bold** and [label](url), nothing else. */
export const T: React.FC<{ children: string }> = ({ children }) => (
  <>
    {children.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
      return link ? (
        <A key={i} href={link[2]!}>
          {tipo(link[1]!)}
        </A>
      ) : (
        tipo(part)
      )
    })}
  </>
)

/** A gap only the institution can fill. Always visible as such. */
export const Lipsa: React.FC<{ children: string }> = ({ children }) => (
  <p className="lipsa">
    <strong>De completat:</strong> {tipo(children)}
  </p>
)
