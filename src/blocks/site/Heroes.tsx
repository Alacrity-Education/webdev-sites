import React from 'react'

import type { LinkItem } from '@/components/site/content'
import { A, nb } from '@/components/site/ui'

export const PageHero: React.FC<{ title: string; lead?: string; parent?: LinkItem }> = ({
  title,
  lead,
  parent,
}) => (
  <section className="page-hero">
    <div className="wrap">
      {parent && (
        <p className="page-hero__parent">
          <A href={parent.href}>{parent.label}</A>
        </p>
      )}
      <h1 className={title.length > 60 ? 'h1--long' : undefined}>{nb(title)}</h1>
      {lead && <p className="lead">{nb(lead)}</p>}
    </div>
  </section>
)
