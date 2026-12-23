import Link from 'next/link'
import React from 'react'
import type { Action } from '@/types'
import { joined, Md } from './Md'

export const PageHead: React.FC<{ title: string; lead?: string; parents?: Action[] }> = ({ title, lead, parents }) => (
  <div className="page-head wrap">
    {!!parents?.length && (
      <nav aria-label="Sunteți aici" className="crumbs">
        <ol>
          {parents.map((p) => (
            <li key={p.href}>
              <Link href={p.href}>{p.label}</Link>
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
  </div>
)
