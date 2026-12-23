import Link from 'next/link'
import React from 'react'
import { projectHref } from '@/data/site'
import type { Project } from '@/types'
import { joined } from './Md'
import { Picture } from './Picture'

export const ProjectCards: React.FC<{ projects: Project[] }> = ({ projects }) => (
  <ul className="cards">
    {projects.map((p) => (
      <li className="card" key={p.slug}>
        <Picture media={p.cover!} ratio="4 / 3" />
        <h3>
          <Link href={projectHref(p)}>{joined(p.title)}</Link>
        </h3>
        <p>{p.place}</p>
        <p className="card-kind">{p.kind}</p>
      </li>
    ))}
  </ul>
)
