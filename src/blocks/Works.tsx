import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Group = { title: string; href: string; list: string[] }
type Photo = { image: Media; caption: string }

/** Everything that can be ordered, in short lists, over a row of photos. */
export const Works: React.FC<SectionProps & { groups: Group[]; photos: Photo[] }> = ({ groups, photos, ...section }) => (
  <Section {...section}>
    <div className="works">
      {groups.map((g) => (
        <div key={g.href}>
          <h3>
            <Link href={g.href}>{g.title}</Link>
          </h3>
          <ul className="bullets">
            {g.list.map((l) => (
              <li key={l}>{joined(l)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="photo-row">
      {photos.map((p) => (
        <figure key={p.image.id}>
          <Picture media={p.image} />
          <figcaption>{joined(p.caption)}</figcaption>
        </figure>
      ))}
    </div>
  </Section>
)
