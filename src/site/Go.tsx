import Link from 'next/link'
import React from 'react'

type Props = Omit<React.ComponentProps<'a'>, 'href' | 'children'> & { href: string; label: string }

/** Un link din conținut. Cele spre alte site-uri primesc semnul ↗. */
export const Go: React.FC<Props> = ({ href, label, ...rest }) =>
  href.startsWith('/') ? (
    <Link href={href} {...rest}>
      {label}
    </Link>
  ) : (
    <a href={href} rel="noopener" {...rest}>
      {label}
      <span aria-hidden="true">&nbsp;↗</span>
      <span className="sr-only"> (site extern)</span>
    </a>
  )
