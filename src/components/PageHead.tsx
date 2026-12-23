import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'
import { Md } from './Md'

export const PageHead: React.FC<{ title: string; lead?: string; parents?: Action[] }> = ({
  title,
  lead,
  parents,
}) => (
  <div className="page-head wrap">
    {!!parents?.length && (
      <nav aria-label="Vă aflați aici" className="crumbs">
        <ol>
          {parents.map((p) => (
            <li key={p.href}>
              <Link href={p.href}>{p.label}</Link>
            </li>
          ))}
        </ol>
      </nav>
    )}
    <h1>{title}</h1>
    {lead && (
      <p className="lead">
        <Md>{lead}</Md>
      </p>
    )}
  </div>
)
