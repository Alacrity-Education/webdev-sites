import Link from 'next/link'
import React from 'react'

/** The site's one card: title and short text. With `href` all of it is the link. */
export const Card: React.FC<{ title: string; href?: string; children?: React.ReactNode }> = ({
  title,
  href,
  children,
}) => (
  <li className={href ? 'card is-link' : 'card'}>
    <div className="card-text">
      <h3 className="card-title">{href ? <Link href={href}>{title}</Link> : title}</h3>
      {children}
    </div>
  </li>
)
