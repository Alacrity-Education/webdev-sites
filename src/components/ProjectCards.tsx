import Link from 'next/link'
import React from 'react'
import { projectHref } from '@/data/site'
import type { Project } from '@/types'
import { joined } from './Md'
import { Picture } from './Picture'

const RATIO = 4 / 3

/** One card for each project. A project that stands alone in its group gets a wide card. */
export const ProjectCards: React.FC<{ projects: Project[]; heading?: 'h2' | 'h3' }> = ({ projects, heading: H = 'h2' }) => (
  <ul className="cards" data-single={projects.length === 1 || undefined}>
    {projects.map((p) => (
      <li className="card" key={p.slug}>
        <Picture crop={p.coverCrop} media={p.cover} ratio={RATIO} />
        <div>
          <H>
            <Link href={projectHref(p)}>{joined(p.title)}</Link>
          </H>
          <p>
            {p.town}, {p.year}
          </p>
          <p>
            <span className="nowrap">{p.area}</span>, {p.status}
          </p>
        </div>
      </li>
    ))}
  </ul>
)
