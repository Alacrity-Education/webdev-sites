import Link from 'next/link'
import React from 'react'

/** Next's Link for this site's pages, a plain link for everything else. */
export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, ...rest }) =>
  href.startsWith('/') ? <Link href={href} {...rest} /> : <a href={href} {...rest} />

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
        part
      )
    })}
  </>
)

/** A gap only the institution can fill. Always visible as such. */
export const Lipsa: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="lipsa">
    <strong>De completat:</strong> {children}
  </span>
)
