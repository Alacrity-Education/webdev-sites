import Link from 'next/link'
import React from 'react'
import type { Action, Doc } from '@/types'
import { A, Buttons, joined, Md } from './Md'

/** Title of an inner page, with the way back up to its group. */
export const PageHead: React.FC<{ title: string; lead?: string; trail?: Action[]; actions?: Action[] }> = ({ title, lead, trail, actions }) => (
  <div className="page-head wrap">
    {trail && (
      <nav aria-label="Sunteți aici" className="trail">
        {trail.map((t) => (
          <Link href={t.href} key={t.href}>
            {t.label}
          </Link>
        ))}
      </nav>
    )}
    <h1>{joined(title)}</h1>
    {lead && (
      <p className="lead">
        <Md>{lead}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </div>
)

export const Docs: React.FC<{ docs: Doc[]; title?: string }> = ({ docs, title }) => (
  <div className="docs">
    <h3>{title ?? (docs.length > 1 ? 'Fișe și manuale' : 'Fișă tehnică')}</h3>
    <ul>
      {docs.map((d) => (
        <li key={d.href}>
          <A href={d.href}>{d.label}</A>
          <span className="note">{d.note}</span>
        </li>
      ))}
    </ul>
  </div>
)

/** The way to an offer, at the end of every product page. */
export const Ask: React.FC = () => (
  <aside className="ask">
    <div className="wrap ask-row">
      <div>
        <h2>Cereți o ofertă</h2>
        <p>Trimiteți modelul dorit prin formular. Confirmați disponibilitatea modelului înainte de comandă.</p>
      </div>
      <Link className="btn" href="/contact">
        Contact
      </Link>
    </div>
  </aside>
)
