import React from 'react'

import { getHeader, type Block } from '@/lib/content'

import type { MenuLink } from './SiteMenu'
import { A, DocList, Missing, Prose, Section, Table, tie } from './ui'
import { VIEWS } from './views'

const clean = (h: string) => h.replace(/#.*/, '')

/** Page title, content, and beside it the other pages of the same menu group. */
export const InnerPage = async ({ path, title, lead, children }: { path: string; title: string; lead?: string; children: React.ReactNode }) => {
  const { items } = await getHeader()
  const has = (i: (typeof items)[number], exact: boolean) =>
    (i.children as MenuLink[] | undefined)?.some((l) => (exact ? l.href : clean(l.href)) === path)
  const group = items.find((i) => has(i, true)) ?? items.find((i) => has(i, false))
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          {group && <p className="page-head__group">{group.label}</p>}
          <h1>{tie(title)}</h1>
          {lead && <p className="lead">{tie(lead)}</p>}
        </div>
      </div>
      <div className={`wrap page ${group ? 'page--aside' : ''}`}>
        <div className="page__main">{children}</div>
        {group && (
          <nav className="aside" aria-label={`Pagini din ${group.label}`}>
            <h2>{group.label}</h2>
            <ul>
              {(group.children as MenuLink[]).map((l) => (
                <li key={l.label}>
                  <a href={l.href} aria-current={l.href === path ? 'page' : undefined}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </>
  )
}

export const Blocks = ({ blocks }: { blocks: Block[] }) => (
  <>
    {blocks.map((b, i) => {
      if (b.type === 'view') {
        const View = VIEWS[b.view]
        if (!View) throw new Error(`Unknown view "${b.view}" in content/pages`)
        return <View key={i} />
      }
      if (b.type === 'missing') return <Missing key={i} text={b.text} />
      if (b.type === 'note')
        return (
          <p key={i} className="note">
            {tie(b.text)}
          </p>
        )
      if (b.type === 'source')
        return (
          <p key={i} className="source">
            <A href={b.href}>{tie(b.text)}</A>
          </p>
        )
      if (b.type === 'link')
        return (
          <p key={i}>
            <A className="button" href={b.href}>
              {b.label}
            </A>
          </p>
        )
      return (
        <Section key={i} id={b.id} heading={b.heading}>
          {b.type === 'text' && <Prose body={b.body} />}
          {b.type === 'docs' && (
            <>
              {b.intro && <p>{b.intro}</p>}
              <DocList docs={b.docs} />
            </>
          )}
          {b.type === 'table' && (
            <>
              <Table caption={b.heading} head={b.head} rows={b.rows} numeric={b.numeric} />
              {b.note && <p className="source">{tie(b.note)}</p>}
            </>
          )}
        </Section>
      )
    })}
  </>
)
