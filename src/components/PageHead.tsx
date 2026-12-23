import Link from 'next/link'
import React from 'react'
import type { Action, Media } from '@/types'
import { Md } from './Md'
import { Photo } from './Photo'

/** Title on the sky blue of the logo, with a work photo beside it where there is one. */
export const PageHead: React.FC<{
  title: string
  lead?: string
  parents?: Action[]
  image?: Media
}> = ({ title, lead, parents, image }) => (
  <div className="page-head">
    <div className={image ? 'wrap page-head-photo' : 'wrap'}>
      <div className="page-head-text">
        {!!parents?.length && (
          <nav aria-label="Ești aici" className="crumbs">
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
      {image && <Photo eager media={image} />}
    </div>
  </div>
)
