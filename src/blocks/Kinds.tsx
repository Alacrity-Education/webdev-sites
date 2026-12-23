import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

type Kind = { title: string; text?: string; links: { label: string; href: string; image: Media }[] }

/** What the workshop does: each kind of work with large pictures that lead to its photos. */
export const Kinds: React.FC<{ items: Kind[] }> = ({ items }) => (
  <section className="band">
    <div className="wrap kinds">
      {items.map((k) => (
        <div key={k.title}>
          <h2>{joined(k.title)}</h2>
          {k.text && <p>{joined(k.text)}</p>}
          <ul>
            {k.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  <Picture media={l.image} />
                  <span className="label">
                    <span className="sr">{k.title}: </span>
                    {l.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
)
