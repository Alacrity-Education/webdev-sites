import React from 'react'
import type { Action } from '@/types'
import { Buttons, joined, Md } from './Md'

/** The title of an inner page, with the way back to it when it stands under another page. */
export const PageHead: React.FC<{ title: string; lead?: string; actions?: Action[]; trail?: Action[]; children?: React.ReactNode }> = ({
  title,
  lead,
  actions,
  trail,
  children,
}) => (
  <div className="page-head wrap">
    {trail && (
      <nav aria-label="Calea paginii" className="trail">
        <ol>
          {trail.map((t) => (
            <li key={t.href}>
              <a href={t.href}>{t.label}</a>
            </li>
          ))}
        </ol>
      </nav>
    )}
    <h1>{joined(title)}</h1>
    {lead && (
      <p className="lead">
        <Md>{lead}</Md>
      </p>
    )}
    <Buttons actions={actions} />
    {children}
  </div>
)
