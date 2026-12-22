import React from 'react'

import { getGlobal, type HeaderData } from '@/components/gal/content'
import { A, Rich } from '@/components/gal/ui'
import type { MenuLink } from '@/components/SiteMenu/SiteMenu'

/** Title, the page itself, and beside it the other pages of the same menu group (or part of a group). */
export const InnerPage: React.FC<{
  path: string
  title: string
  lead?: string
  children: React.ReactNode
}> = async ({ path, title, lead, children }) => {
  const { items } = await getGlobal<HeaderData>('header')
  const groups = items.flatMap((i) => {
    const direct = (i.children ?? []).filter((c): c is MenuLink => !('children' in c))
    const nested = (i.children ?? []).flatMap((c) => ('children' in c ? [c] : []))
    return [
      ...nested.map((g) => ({ parent: i.label, label: g.label, links: g.children })),
      ...(direct.length ? [{ parent: '', label: i.label, links: direct }] : []),
    ]
  })
  const group = groups.find((g) => g.links.some((l) => l.href === path))
  return (
    <main id="continut" className="page">
      <div className="wrap page-body">
        <header className="page-head">
          {group && (
            <p className="page-head__group">
              {[group.parent, group.label].filter(Boolean).join(' / ')}
            </p>
          )}
          <h1>
            <Rich text={title} />
          </h1>
          {lead && (
            <p className="lead">
              <Rich text={lead} />
            </p>
          )}
        </header>
        <div className="page-main">{children}</div>
        {group && (
          <nav className="aside" aria-label={`În secțiunea ${group.label}`}>
            <h2>{group.label}</h2>
            <ul>
              {group.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href} aria-current={l.href === path ? 'page' : undefined}>
                    {l.label}
                  </A>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </main>
  )
}
