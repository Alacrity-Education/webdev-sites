import Link from 'next/link'
import React from 'react'
import type { NavLink } from '@/Header/tree'
import { External } from './External'

/** A menu or footer link: external and Romanian-only targets are marked. Links between the two languages load a full page. */
export const NavA: React.FC<{ link: NavLink; path?: string | null; onClick?: () => void }> = ({ link, path, onClick }) => {
  const { href, label, ro } = link
  if (/^https?:/.test(href))
    return (
      <a href={href} onClick={onClick}>
        {label}
        <External />
      </a>
    )
  if (ro)
    return (
      <a href={href} hrefLang="ro" onClick={onClick}>
        {label} <span className="in-ro" aria-hidden="true">RO</span>
        <span className="sr"> (in Romanian)</span>
      </a>
    )
  return (
    <Link href={href} onClick={onClick} aria-current={path === href ? 'page' : undefined}>
      {label}
    </Link>
  )
}
