import Link from 'next/link'
import React from 'react'
import { getGlobal } from '@/data/site'
import type { Action, Contact } from '@/types'

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; className?: string; children: React.ReactNode }> = ({ href, className, children }) =>
  href.startsWith('/') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {children}
      {/^https?:/.test(href) && (
        <>
          <span aria-hidden="true">{'\u2060\u00a0↗'}</span>
          <span className="sr"> (pe alt site)</span>
        </>
      )}
    </a>
  )

/** The title of an inner page. */
export const PageHead: React.FC<{ title: string; lead?: string; crumbs?: Action[]; children?: React.ReactNode }> = ({ title, lead, crumbs, children }) => (
  <div className="page-head">
    <div className="wrap">
      <div>
        {crumbs && (
          <nav aria-label="Unde vă aflați" className="crumbs">
            {crumbs.map((c) => (
              <span key={c.href}>
                <A href={c.href}>{c.label}</A> /{' '}
              </span>
            ))}
          </nav>
        )}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {children}
    </div>
  </div>
)

/** Phone and e-mail before the footer of the pages that do not already show them. */
export const CallBand = async () => {
  const c = await getGlobal<Contact>('contact')
  return (
    <aside className="call-band">
      <div className="wrap">
        <h2>Detalii tehnice și comerciale</h2>
        <p>
          <a href={c.phones[0]!.href}>{c.phones[0]!.label}</a>
          <a href={`mailto:${c.emails[0]}`}>{c.emails[0]}</a>
        </p>
      </div>
    </aside>
  )
}
