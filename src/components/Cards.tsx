import Link from 'next/link'
import React from 'react'
import { projectHref } from '@/data/site'
import type { Project } from '@/types'

/** Projects as pictures of one size, two in a row. */
export const Cards: React.FC<{ projects: Project[]; level?: 'h3' | 'h4' }> = ({
  projects,
  level: H = 'h3',
}) => (
  <ul className="cards">
    {projects.map((p) => {
      const m = p.images[0]!
      return (
        <li key={p.id}>
          <Link href={projectHref(p)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={m.alt} height={m.height} loading="lazy" src={m.url} width={m.width} />
            <H>{p.title}</H>
          </Link>
          <p>{p.note}</p>
        </li>
      )
    })}
  </ul>
)
