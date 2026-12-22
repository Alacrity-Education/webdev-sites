import React from 'react'

import { getGlobal, type HeaderData } from '@/components/flag/content'
import { Fish } from '@/components/flag/Logo'
import { A, Rich } from '@/components/flag/ui'

/** Title band, the page itself, and beside it the other pages of the same menu group. */
export const InnerPage: React.FC<{
  path: string
  title: string
  lead?: string
  children: React.ReactNode
}> = async ({ path, title, lead, children }) => {
  const { items } = await getGlobal<HeaderData>('header')
  const group = items.find((i) =>
    i.children?.some((c) => ('children' in c ? c.children : [c]).some((l) => l.href === path)),
  )
  const link = (l: { label: string; href: string }) => (
    <li key={l.href}>
      <A href={l.href} aria-current={l.href === path ? 'page' : undefined}>
        {l.label}
      </A>
    </li>
  )
  return (
    <main id="continut">
      <div className="page-head">
        <div className="wrap">
          {group && <p className="page-head__group">{group.label}</p>}
          <h1>
            <Rich text={title} />
          </h1>
          {lead && (
            <p className="lead">
              <Rich text={lead} />
            </p>
          )}
          <Fish />
        </div>
      </div>
      <div className="wrap page-body">
        <div className="page-body__main">{children}</div>
        {group && (
          <nav className="aside" aria-label={`În secțiunea ${group.label}`}>
            <h2>{group.label}</h2>
            <ul>
              {group.children!.map((c) =>
                'children' in c ? (
                  <li key={c.label}>
                    <h3>{c.label}</h3>
                    <ul>{c.children.map(link)}</ul>
                  </li>
                ) : (
                  link(c)
                ),
              )}
            </ul>
          </nav>
        )}
      </div>
    </main>
  )
}
